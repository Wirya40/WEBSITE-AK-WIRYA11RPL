'use client';

const ProductSkeleton = ({
  count = 20,
  show = true,
}: {
  count?: number;
  show?: boolean;
}) => {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 transition-opacity duration-5000 ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <article
          key={i}
          className="bg-white rounded-2xl shadow-sm p-4 flex flex-col h-full"
          style={{ transitionDelay: `${i * 500}ms` }}
        >
          {/* Image */}
          <div className="w-full h-64 rounded-xl mb-3 skeleton-very-slow" />

          {/* Title */}
          <div className="h-4 rounded w-3/4 mb-6 skeleton-very-slow" />

          {/* Button */}
          <div className="h-9 rounded-md mt-auto skeleton-very-slow" />
        </article>
      ))}
    </div>
  );
};

export default ProductSkeleton;
