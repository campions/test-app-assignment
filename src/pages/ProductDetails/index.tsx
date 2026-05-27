import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiShoppingCart, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice';
import { productsApi } from '../../api/productsApi';
import { Product } from '../../types';
import ProductSkeleton from '../../components/product/ProductSkeleton';
import ProductCard from '../../components/product/ProductCard';

const StarRating = ({ rate, count }: { rate: number; count: number }) => (
  <div className="flex items-center gap-2">
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`text-lg leading-none ${
            i < Math.round(rate) ? 'text-amber-400' : 'text-gray-200 dark:text-gray-700'
          }`}
        >
          ★
        </span>
      ))}
    </div>
    <span className="text-sm text-gray-500 dark:text-gray-400">
      {rate} ({count} reviews)
    </span>
  </div>
);

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const storeProducts = useAppSelector((state) => state.products.items);
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === Number(id))
  );

  const [product, setProduct] = useState<Product | null>(
    storeProducts.find((p) => p.id === Number(id)) ?? null
  );
  const [loading, setLoading] = useState(!product);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) {
      setLoading(true);
      productsApi
        .getById(Number(id))
        .then((res) => setProduct(res.data))
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [id, product]);

  const related = storeProducts
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) dispatch(addToCart(product));
    toast.success(`${quantity}× added to cart`);
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    dispatch(toggleWishlist(product));
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isWishlisted ? '💔' : '❤️',
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-10 animate-pulse">
          <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-2xl" />
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/2" />
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Product not found.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-gray-900 dark:hover:text-white transition-colors">Products</Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white capitalize">{product.category}</span>
      </nav>

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Product layout */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-8 flex items-center justify-center"
          style={{ minHeight: '400px' }}
        >
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 max-w-full object-contain"
          />
          <button
            onClick={handleToggleWishlist}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white dark:bg-gray-700 shadow-md hover:shadow-lg transition-all"
          >
            <FiHeart
              className={`w-5 h-5 ${isWishlisted ? 'text-red-500' : 'text-gray-400'}`}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <span className="inline-block px-3 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-full capitalize w-fit mb-3">
            {product.category}
          </span>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {product.title}
          </h1>

          <StarRating rate={product.rating.rate} count={product.rating.count} />

          <div className="mt-4 mb-6">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Quantity + CTA */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-2 w-fit">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white disabled:opacity-40"
                disabled={quantity <= 1}
              >
                <FiMinus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold text-gray-900 dark:text-white text-sm">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                <FiPlus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
            >
              <FiShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              onClick={handleToggleWishlist}
              className={`px-4 py-3 rounded-xl border-2 transition-colors ${
                isWishlisted
                  ? 'border-red-300 bg-red-50 dark:bg-red-900/20 text-red-500'
                  : 'border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-red-300 hover:text-red-500'
              }`}
            >
              <FiHeart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
            More in {product.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailsPage;
