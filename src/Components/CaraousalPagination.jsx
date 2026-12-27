import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const CaraousalPagination = ({ totalCards, current, setCurrent, label = "carousel" }) => {
  if (!totalCards || totalCards <= 1) return null;

  const prevSlide = () => {
    setCurrent(current === 0 ? totalCards - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === totalCards - 1 ? 0 : current + 1);
  };

  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full flex justify-between items-center px-5">
      <button
        type="button"
        onClick={prevSlide}
        aria-label={`Previous ${label} slide`}
        className="pointer-events-auto cursor-pointer absolute left-4 top-1/2 -translate-y-10 rounded-full bg-white/70 p-2 text-xl text-black shadow hover:bg-white md:text-3xl"
      >
        <FontAwesomeIcon icon="fa-solid fa-angle-left" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label={`Next ${label} slide`}
        className="pointer-events-auto cursor-pointer absolute right-4 top-1/2 -translate-y-10 rounded-full bg-white/70 p-2 text-xl text-black shadow hover:bg-white md:text-3xl"
      >
        <FontAwesomeIcon icon="fa-solid fa-angle-right" />
      </button>
    </div>
  );
};

export default CaraousalPagination;
