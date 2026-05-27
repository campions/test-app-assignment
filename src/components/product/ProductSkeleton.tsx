const ProductSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 animate-pulse">
    <div className="h-56 bg-gray-200 dark:bg-gray-700" />
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4" />
      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/3" />
      <div className="flex justify-between items-center pt-1">
        <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded-lg" />
        <div className="h-7 w-20 bg-gray-200 dark:bg-gray-700 rounded-xl" />
      </div>
    </div>
  </div>
);

export default ProductSkeleton;
