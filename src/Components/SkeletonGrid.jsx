import React from "react";

const SkeletonGrid = ({ count = 6 }) => (
  <div
    className="my-10 grid w-full grid-cols-1 gap-6 px-5 md:grid-cols-2 md:px-10 lg:grid-cols-3"
    role="status"
    aria-label="Loading content"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="h-80 animate-pulse rounded-xl border border-gray-300 bg-[#BED4CB]/60 p-5"
      >
        <div className="h-44 w-full rounded-lg bg-gray-300/80" />
        <div className="mt-4 h-5 w-3/4 rounded bg-gray-300/80" />
        <div className="mt-3 h-4 w-full rounded bg-gray-300/70" />
        <div className="mt-2 h-4 w-2/3 rounded bg-gray-300/70" />
      </div>
    ))}
  </div>
);

export default SkeletonGrid;
