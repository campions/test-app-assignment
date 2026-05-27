import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Product } from '../../types';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice';

interface ProductCardProps {
  product: Product;
}

const StarRating = ({ rate }: { rate: number }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm leading-none ${
          i < Math.round(rate) ? 'text-amber-400' : 'text-gray-200 dark:text-gray-700'
        }`}
      >
        ★
      </span>
    ))}
  </div>
);

const ProductCard = memo(({ product }: ProductCardProps) => {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart(product));
    toast.success(`Added to cart!`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    toast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: isWishlisted ? '💔' : '❤️',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/products/${product.id}`} className="block">
        <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="relative h-56 bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center p-4">
            <img
              src={product.image}
              alt={product.title}
              className="h-44 w-full object-contain group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <button
              onClick={handleToggleWishlist}
              className="absolute top-3 right-3 p-2 rounded-full bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-all"
              aria-label="Toggle wishlist"
            >
              <FiHeart
                className={`w-4 h-4 transition-colors ${isWishlisted ? 'text-red-500' : 'text-gray-400'}`}
                fill={isWishlisted ? 'currentColor' : 'none'}
              />
            </button>
            <span className="absolute top-3 left-3 text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 capitalize">
              {product.category}
            </span>
          </div>

          <div className="p-4">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-2 min-h-[2.5rem]">
              {product.title}
            </h3>

            <div className="flex items-center gap-1.5 mb-3">
              <StarRating rate={product.rating.rate} />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {product.rating.rate} ({product.rating.count})
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                ${product.price.toFixed(2)}
              </span>
              <button
                onClick={handleAddToCart}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-xl transition-colors"
              >
                <FiShoppingCart className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
