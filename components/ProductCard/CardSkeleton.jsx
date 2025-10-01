export const CardSkeleton = () => {
  const skeletonCards = Array.from({ length: 8 });

  return (
    <>
      {skeletonCards.map((_, index) => (
        <div
          key={index}
          className="group relative flex flex-col bg-black/30 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg w-48 sm:w-56 animate-pulse border border-transparent"
        >
          {/* Image placeholder */}
          <div className="relative w-full h-32 sm:h-36 bg-gray-800 overflow-hidden rounded-t-2xl">
            <span className="absolute top-2 left-2 w-12 h-4 bg-orange-500/50 rounded-md z-20 animate-pulse"></span>
          </div>

          {/* Content placeholder */}
          <div className="flex-1 flex flex-col justify-between p-3 space-y-2">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-700 rounded w-full"></div>
            <div className="h-3 bg-gray-700 rounded w-5/6"></div>

            <div className="mt-1 flex items-center justify-between">
              <div className="h-3 bg-gray-700 rounded w-10"></div>
              <div className="h-5 bg-orange-500/60 rounded-md w-16 animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
