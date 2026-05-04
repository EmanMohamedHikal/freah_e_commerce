export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50/50 animate-pulse">
      {/* HEADER */}
      <div className="bg-gray-300 h-40 w-full" />

      <div className="container mx-auto px-4 py-10">
        {/* Back button */}
        <div className="h-6 w-40 bg-gray-300 rounded mb-6" />

        {/* Title */}
        <div className="h-6 w-64 bg-gray-300 rounded mb-8" />

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="w-14 h-14 bg-gray-300 rounded mb-4" />
              <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}