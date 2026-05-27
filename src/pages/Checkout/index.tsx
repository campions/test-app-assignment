import { useState, FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiCreditCard, FiMapPin, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { clearCart } from '../../features/cart/cartSlice';

const inputClass =
  'w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent';

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { items } = useAppSelector((state) => state.cart);

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

  const [form, setForm] = useState({
    fullName: '', email: '', address: '', city: '', zip: '', country: '',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });

  if (items.length === 0 && !orderPlaced) return <Navigate to="/cart" replace />;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const required = ['fullName', 'email', 'address', 'city', 'zip', 'country'] as const;
    const missing = required.some((k) => !form[k].trim());
    if (missing) { toast.error('Please fill in all required fields'); return; }
    if (paymentMethod === 'card' && (!form.cardNumber || !form.cardName || !form.expiry || !form.cvv)) {
      toast.error('Please fill in payment details'); return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setOrderPlaced(true);
  };

  const handleContinue = () => {
    dispatch(clearCart());
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" /> Back to Cart
      </button>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left — forms */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-1.5 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg">
                  <FiMapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Full Name *</label>
                  <input className={inputClass} placeholder="John Doe" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Email *</label>
                  <input className={inputClass} type="email" placeholder="you@example.com" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Address *</label>
                  <input className={inputClass} placeholder="123 Main Street" value={form.address} onChange={(e) => handleChange('address', e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">City *</label>
                  <input className={inputClass} placeholder="New York" value={form.city} onChange={(e) => handleChange('city', e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">ZIP Code *</label>
                  <input className={inputClass} placeholder="10001" value={form.zip} onChange={(e) => handleChange('zip', e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Country *</label>
                  <select className={inputClass} value={form.country} onChange={(e) => handleChange('country', e.target.value)}>
                    <option value="">Select country</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Germany</option>
                    <option>France</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="p-1.5 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg">
                  <FiCreditCard className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-base font-semibold text-gray-900 dark:text-white">Payment Method</h2>
              </div>

              <div className="flex gap-3 mb-5">
                {(['card', 'paypal'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                      paymentMethod === method
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                        : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {method === 'card' ? '💳 Credit Card' : '🔵 PayPal'}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Card Number</label>
                    <input className={inputClass} placeholder="1234 5678 9012 3456" maxLength={19} value={form.cardNumber} onChange={(e) => handleChange('cardNumber', e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Cardholder Name</label>
                    <input className={inputClass} placeholder="John Doe" value={form.cardName} onChange={(e) => handleChange('cardName', e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Expiry Date</label>
                    <input className={inputClass} placeholder="MM/YY" maxLength={5} value={form.expiry} onChange={(e) => handleChange('expiry', e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">CVV</label>
                    <input className={inputClass} placeholder="123" maxLength={4} type="password" value={form.cvv} onChange={(e) => handleChange('cvv', e.target.value)} />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-sm text-blue-700 dark:text-blue-300 text-center">
                  You will be redirected to PayPal to complete your payment.
                </div>
              )}
            </div>
          </div>

          {/* Right — summary */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sticky top-20">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-xl flex-shrink-0 flex items-center justify-center p-1">
                      <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-700 dark:text-gray-300 line-clamp-2">{item.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">×{item.quantity}</p>
                    </div>
                    <span className="text-xs font-semibold text-gray-900 dark:text-white flex-shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                  <span className="text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'}>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-700">
                  <span>Total</span>
                  <span className="text-lg">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-medium rounded-xl transition-colors"
              >
                {loading ? (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <>Place Order</>
                )}
              </button>

              <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-3">
                🔒 Secure checkout — Your data is protected
              </p>
            </div>
          </div>
        </div>
      </form>

      {/* Success modal */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheck className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Order Placed!</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                Thank you for your purchase. Your order has been confirmed and will be delivered soon.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleContinue}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
                >
                  Continue Shopping
                </button>
                <Link
                  to="/products"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Browse more products
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CheckoutPage;
