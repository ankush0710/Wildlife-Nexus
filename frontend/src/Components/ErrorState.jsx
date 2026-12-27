import React from "react";

const ErrorState = ({ message = "Something went wrong while loading data.", onRetry }) => (
  <div
    className="mx-auto my-16 max-w-lg rounded-xl border border-red-300 bg-red-50 p-8 text-center shadow-sm"
    role="alert"
  >
    <p className="font-heading text-2xl font-bold text-red-700">Unable to load data</p>
    <p className="mt-2 font-body text-base text-red-600">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 cursor-pointer rounded-full border-2 border-[#44A194] bg-[#44A194] px-6 py-2 font-body font-semibold text-white transition hover:bg-[#358277]"
      >
        Try Again
      </button>
    )}
  </div>
);

export default ErrorState;
