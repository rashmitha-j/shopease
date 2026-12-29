
import { GoogleGenAI } from '@google/genai';
import Product from '../models/Product.js';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = 'gemini-3.5-flash-lite';

// Gemini tool for searching the real ShopEase catalogue
const searchProductsTool = {
  type: 'function',
  name: 'search_products',
  description:
    'Search the ShopEase product catalogue using customer keywords, category and maximum budget.',
  parameters: {
    type: 'object',
    properties: {
      keywords: {
        type: 'string',
        description: 'Product name, brand or useful search keywords.',
      },
      category: {
        type: 'string',
        enum: [
          'Electronics',
          'Fashion',
          'Home',
          'Books',
          'Sports',
          'Beauty',
        ],
        description: 'Product category, if specified.',
      },
      maxPrice: {
        type: 'number',
        description: 'Maximum budget in INR, if specified.',
      },
    },
    required: ['keywords'],
  },
};

// Escape special characters before using keywords in MongoDB regex
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Search actual products from MongoDB
async function searchProducts(args = {}) {
  const keywords =
    typeof args.keywords === 'string'
      ? args.keywords.trim().slice(0, 100)
      : '';

  const validCategories = [
    'Electronics',
    'Fashion',
    'Home',
    'Books',
    'Sports',
    'Beauty',
  ];

  const query = {
    stock: { $gt: 0 },
  };

  // Category filter
  if (validCategories.includes(args.category)) {
    query.category = args.category;
  }

  // Maximum price filter
  if (
    typeof args.maxPrice === 'number' &&
    Number.isFinite(args.maxPrice) &&
    args.maxPrice >= 0
  ) {
    query.price = {
      $lte: args.maxPrice,
    };
  }

  // Ignore generic shopping and comparison words
  const ignoredWords = [
    'electronics',
    'fashion',
    'home',
    'books',
    'sports',
    'beauty',
    'gadgets',
    'devices',
    'products',
    'items',
    'cheaper',
    'cheapest',
    'cheap',
    'budget',
    'better',
    'best',
    'show',
    'something',
    'similar',
    'more',
    'expensive',
    'find',
    'me',
    'under',
    'below',
    'compare',
    'options',
    'multiple',
  ];

  const usefulWords = keywords
    .split(/\s+/)
    .map((word) => word.trim())
    .filter(
      (word) =>
        word.length > 1 &&
        !ignoredWords.includes(word.toLowerCase()) &&
        !/^\d+$/.test(word)
    )
    .slice(0, 8);

  // Search product name, brand and description
  if (usefulWords.length > 0) {
    query.$or = usefulWords.flatMap((word) => {
      const safeWord = escapeRegex(word);

      return [
        { name: { $regex: safeWord, $options: 'i' } },
        { brand: { $regex: safeWord, $options: 'i' } },
        { description: { $regex: safeWord, $options: 'i' } },
      ];
    });
  }

  console.log('Gemini search arguments:', args);
  console.log('MongoDB query:', JSON.stringify(query));

  const products = await Product.find(query)
    .sort({ price: 1 })
    .limit(10)
    .lean();

  console.log('Products found:', products.length);

  return products;
}

// Main AI shopping recommendation function
export async function getShoppingRecommendations(
  message,
  history = [],
  previousProducts = []
) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('Gemini API key is not configured.');
  }

  // Build previous conversation context
  const conversationContext = history
    .map((item) => {
      const speaker =
        item.role === 'user' ? 'Customer' : 'ShopEase AI';

      return `${speaker}: ${item.content}`;
    })
    .join('\n');

  const prompt = conversationContext
    ? `Previous conversation:\n${conversationContext}\n\nCurrent customer request: ${message}`
    : message;

  // Detect requests for cheaper products
  const isCheaperRequest =
    /\b(cheaper|cheapest|less expensive|lower priced|more affordable)\b/i.test(
      message
    );

  // Ask Gemini to understand the customer's shopping request
  const interaction = await ai.interactions.create({
    model: MODEL,

    system_instruction: `
      You are ShopEase's AI shopping assistant.

      Understand the complete conversation.

      Always use the search_products tool for product searches.
      Never invent product names, prices or availability.
      Never use comparison words as product keywords.
      Respect the customer's requested category and budget.
    `,

    input: prompt,
    tools: [searchProductsTool],
  });

  const functionCall = interaction.steps?.find(
    (step) => step.type === 'function_call'
  );

  if (!functionCall) {
    return {
      reply:
        interaction.output_text ||
        'How can I help you shop today?',
      products: [],
    };
  }

  if (functionCall.name !== 'search_products') {
    throw new Error('Unsupported AI tool requested.');
  }

  let searchArgs = functionCall.arguments || {};

  // Preserve the category and calculate a lower budget
  // using the products from the previous recommendation.
  if (isCheaperRequest && previousProducts.length > 0) {
    const validProducts = previousProducts.filter(
      (product) =>
        typeof product.price === 'number' &&
        Number.isFinite(product.price) &&
        product.price > 0 &&
        product.category
    );

    if (validProducts.length > 0) {
      const highestPreviousPrice = Math.max(
        ...validProducts.map((product) => product.price)
      );

      searchArgs = {
        category: validProducts[0].category,
        keywords: '',
        maxPrice: highestPreviousPrice - 1,
      };

      console.log(
        'Cheaper budget calculated from previous products:',
        searchArgs.maxPrice
      );
    }
  }

  // Search MongoDB using the validated search arguments
  const products = await searchProducts(searchArgs);

  // Ask Gemini to explain the actual MongoDB results
  const finalInteraction = await ai.interactions.create({
    model: MODEL,

    system_instruction: `
      You are ShopEase's friendly AI shopping assistant.

      Recommend only products returned by the MongoDB search.

      Use their actual names, prices, brands and stock.
      Never invent product details.

      Explain briefly why the products match the customer's request.

      If no products are found, explain that honestly.
      Do not recommend products from unrelated categories.

      Keep your response friendly and concise.
    `,

    previous_interaction_id: interaction.id,

    tools: [searchProductsTool],

    input: [
      {
        type: 'function_result',
        name: functionCall.name,
        call_id: functionCall.id,
        result: [
          {
            type: 'text',
            text: JSON.stringify(products),
          },
        ],
      },
    ],
  });

  return {
    reply:
      finalInteraction.output_text ||
      'Here are some products matching your preferences.',
    products,
  };
}
