import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Accordian = ({ data }) => {
  const [showAnswer, setShowAnswer] = useState(null);

  const handleToggle = (id) => {
    setShowAnswer((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {data.map((items) => {
        const isOpen = showAnswer === items.id;
        return (
          <div
            key={items.id}
            className="h-fit mt-5 py-6 px-4 border-b-2 border-[#8C5A3C] rounded-lg hover:shadow-xl transition"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => handleToggle(items.id)}
              className="flex w-full cursor-pointer justify-between items-center text-left gap-4"
            >
              <span className="font-heading text-lg font-semibold text-gray-600">
                {items.question}
              </span>
              <FontAwesomeIcon
                icon="fa-solid fa-angle-down"
                className={`text-xl shrink-0 text-gray-600 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="mt-4 overflow-hidden transition-all duration-300">
                <p className="font-body text-gray-500">{items.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordian;
