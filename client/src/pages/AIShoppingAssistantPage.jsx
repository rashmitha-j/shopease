
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../api/client.js';
import { CartContext } from '../context/cart-context.js';

export default function AIShoppingAssistantPage() {
  const { addItem } = useContext(CartContext);
  const navigate = useNavigate();

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I am your ShopEase AI shopping assistant. Tell me what you are looking for, and I will help you find the right products.',
    },
  ]);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [addedIds, setAddedIds] = useState([]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    
  const previousMessages = messages.slice(-6).map((item) => ({
  role: item.role,
  content: item.content.slice(0, 1000),
}));
    setMessages((current) => [
      ...current,
      { role: 'user', content: userMessage },
    ]);

    setMessage('');
    setLoading(true);
    setError('');

    try {
      const response = await api('/ai/recommend', {
        method: 'POST',
        body: {
  message: userMessage,
  history: previousMessages,
  previousProducts: products.map((product) => product._id),
},
      });

      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: response.data.reply
  .replace(/\\?\*\*/g, '')
  .replace(/\\([.*_#>-])/g, '$1')
  .replace(/&#x20;/gi, ' ')
  .trim(),
        },
      ]);

      if (response.data.products?.length > 0) {
        setProducts(response.data.products);
      }
    } catch (err) {
      setError(
        err.message || 'Unable to get recommendations. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addItem(product, 1);
    setAddedIds((current) => [...current, product._id]);
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10">
      <div className="mb-8 text-center">
        <span className="mb-3 inline-flex rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
          ✨ AI POWERED SHOPPING
        </span>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Meet Your AI Shopping Assistant
        </h1>

        <p className="mt-3 text-gray-600">
          Tell us what you need. Let AI find the right products for you.
        </p>
      </div>

      <section className="mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">
        <div className="mb-5 space-y-4 rounded-xl bg-violet-50 p-5">
          {messages.map((chat, index) => (
            <div
              key={index}
              className={
                chat.role === 'user'
                  ? 'ml-8 rounded-xl bg-white p-3'
                  : 'mr-4 rounded-xl bg-violet-100 p-3'
              }
            >
              <p className="mb-1 text-sm font-semibold text-violet-800">
                {chat.role === 'user' ? 'You' : '🤖 ShopEase AI'}
              </p>

              <p className="whitespace-pre-wrap leading-relaxed text-gray-700">
                {chat.content}
              </p>
            </div>
          ))}

          {loading && (
            <p className="text-sm text-gray-500">
              🤖 Searching the ShopEase catalogue...
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <label
            htmlFor="shopping-message"
            className="mb-2 block font-medium text-gray-800"
          >
            Continue your conversation
          </label>

          <textarea
            id="shopping-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={500}
            rows={3}
            placeholder="Example: Show me something cheaper"
            className="w-full resize-y rounded-xl border border-gray-300 p-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="mt-4 w-full rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Thinking...' : '✨ Send Message'}
          </button>
        </form>

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}
      </section>

      {products.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-gray-900">
            Recommended for you
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              >
                <img
                  src={product.images?.[0]?.url || '/placeholder.png'}
                  alt={product.name}
                  className="h-52 w-full bg-gray-50 object-contain p-4"
                />

                <div className="p-5">
                  <p className="text-sm text-gray-500">{product.brand}</p>

                  <h3 className="mt-1 text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xl font-bold text-violet-700">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {product.stock > 0 ? 'In stock' : 'Out of stock'}
                  </p>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/products/${product.slug}`)}
                      className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      disabled={
                        product.stock < 1 || addedIds.includes(product._id)
                      }
                      className="flex-1 rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {addedIds.includes(product._id)
                        ? 'Added ✓'
                        : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
