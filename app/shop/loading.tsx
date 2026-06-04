export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Skeleton */}
      <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="h-10 bg-gray-200 rounded-lg w-1/3 mb-4 animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded-lg w-2/3 animate-pulse"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Controls Skeleton */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="h-5 bg-gray-200 rounded w-32 animate-pulse"></div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="flex-1 md:flex-initial h-10 bg-gray-200 rounded-lg animate-pulse w-40"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Skeleton - Desktop */}
          <div className="hidden md:block">
            <div className="sticky top-24 bg-white rounded-lg border border-gray-200 p-6 space-y-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="h-6 bg-gray-200 rounded w-24 animate-pulse"></div>
                  <div className="space-y-2">
                    {[...Array(3)].map((_, j) => (
                      <div
                        key={j}
                        className="h-4 bg-gray-200 rounded w-full animate-pulse"
                      ></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Products Grid Skeleton */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  {/* Image Skeleton */}
                  <div className="aspect-square bg-gray-200 animate-pulse relative overflow-hidden"></div>

                  {/* Content Skeleton */}
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                    <div className="space-y-2">
                      <div className="h-5 bg-gray-200 rounded w-full animate-pulse"></div>
                      <div className="h-5 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 rounded w-24 animate-pulse"></div>
                    <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
