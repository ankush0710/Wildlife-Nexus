import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Pagination = ({ TotalPage, currentPage, setCurrentPage }) => {
  const selectPageHandle = (selected) => {
    if (selected >= 1 && selected !== currentPage && selected <= TotalPage) {
      setCurrentPage(selected);
    }
  };

  if (TotalPage <= 0) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex justify-center items-center flex-nowrap text-xl mt-5 space-x-5 font-heading font-semibold mb-10"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage <= 1}
        onClick={() => selectPageHandle(currentPage - 1)}
        className={
          currentPage > 1
            ? "font-medium text-2xl text-blue-500 hover:text-blue-600 hover:-translate-x-1 transition duration-200 cursor-pointer"
            : "opacity-0 pointer-events-none"
        }
      >
        <FontAwesomeIcon icon="fa-solid fa-arrow-left" />
      </button>

      <span className="text-gray-600 text-2xl" aria-current="page">
        {currentPage} / {TotalPage}
      </span>

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage >= TotalPage}
        onClick={() => selectPageHandle(currentPage + 1)}
        className={
          currentPage < TotalPage
            ? "font-medium text-2xl text-blue-500 hover:text-blue-600 hover:translate-x-1 transition duration-200 cursor-pointer"
            : "opacity-0 pointer-events-none"
        }
      >
        <FontAwesomeIcon icon="fa-solid fa-arrow-right" />
      </button>
    </nav>
  );
};

export default Pagination;
