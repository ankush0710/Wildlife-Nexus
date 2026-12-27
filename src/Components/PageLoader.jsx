import React from "react";

const PageLoader = () => (
  <div
    className="flex min-h-[60vh] w-full items-center justify-center"
    role="status"
    aria-live="polite"
  >
    <div className="flex flex-col items-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#44A194]/30 border-t-[#44A194]" />
      <p className="font-body text-lg text-gray-700">Loading...</p>
    </div>
  </div>
);

export default PageLoader;
