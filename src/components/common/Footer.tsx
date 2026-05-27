import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-600 rounded-md flex items-center justify-center">
            <span className="text-white font-bold text-xs">S</span>
          </div>
          <span className="font-bold text-gray-900 dark:text-white">ShopVault</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
          <Link to="/" className="hover:text-gray-900 dark:hover:text-white transition-colors">Home</Link>
          <Link to="/products" className="hover:text-gray-900 dark:hover:text-white transition-colors">Products</Link>
          <Link to="/cart" className="hover:text-gray-900 dark:hover:text-white transition-colors">Cart</Link>
          <Link to="/wishlist" className="hover:text-gray-900 dark:hover:text-white transition-colors">Wishlist</Link>
        </div>
        <p className="text-sm text-gray-400 dark:text-gray-600">
          © {new Date().getFullYear()} ShopVault. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
