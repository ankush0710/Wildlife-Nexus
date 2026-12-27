import React, { useEffect, useState, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FetchWildlifeData } from "../redux/action/action";
import Cards from "../Components/Cards";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import WildlifeBgImage from "../assets/wildlife-bg-image.avif";
import Pagination from "../Components/Pagination";
import SkeletonGrid from "../Components/SkeletonGrid";
import ErrorState from "../Components/ErrorState";
import { useResponsivePageSize } from "../hooks/useResponsivePageSize";

const STATUS_OPTIONS = ["", "Endangered", "Vulnerable", "Least Concern", "Near Threatened"];

const Wildlife = () => {
  const dispatch = useDispatch();
  const WildlifeData = useSelector((state) => state.WildlifeData);
  const isLoading = useSelector((state) => state.loading?.WildlifeData);
  const error = useSelector((state) => state.errors?.WildlifeData);
  const cardPerPage = useResponsivePageSize({ base: 4, md: 8, lg: 9 });

  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [category, setCategory] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    dispatch(FetchWildlifeData());
  }, [dispatch]);

  // Debounced live search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!isDropdownOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDropdownOpen]);

  const filteredData = useMemo(() => {
    const query = search.toLowerCase();
    return WildlifeData.filter((wd) => {
      const matchSearch = (wd.name || "").toLowerCase().includes(query);
      const matchCategory = category
        ? (wd.status || "").toLowerCase() === category.toLowerCase()
        : true;
      return matchSearch && matchCategory;
    });
  }, [WildlifeData, search, category]);

  const TotalPage = Math.ceil(filteredData.length / cardPerPage);
  const safePage = TotalPage > 0 ? Math.min(currentPage, TotalPage) : 1;

  const currentCard = useMemo(() => {
    const lastIndex = safePage * cardPerPage;
    const startIndex = lastIndex - cardPerPage;
    return filteredData.slice(startIndex, lastIndex);
  }, [safePage, cardPerPage, filteredData]);

  const handleBack = () => {
    setSearch("");
    setSearchInput("");
    setCategory("");
    setCurrentPage(1);
  };

  if (isLoading && WildlifeData.length === 0) {
    return <SkeletonGrid count={cardPerPage} />;
  }

  if (error && WildlifeData.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(FetchWildlifeData({ force: true }))}
      />
    );
  }

  return (
    <>
      {/* Hero section */}
      <section data-testid="bg-image">
        <div className="w-full min-h-[100vh]">
          <div
            style={{ backgroundImage: `url('${WildlifeBgImage}')` }}
            className="absolute top-0 w-full min-h-screen z-0 overflow-hidden bg-no-repeat bg-cover bg-center flex items-center justify-center"
          >
            <div className="bg-black absolute inset-0 opacity-50" />
            <div className="absolute z-10 inset-0 top-1/2 space-y-4">
              <h1 className="text-4xl text-center text-[#44A194] font-heading font-bold md:text-7xl">
                Wildlife
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section data-testid="quote-section">
        <div className="mb-10 border-t border-b border-gray-500 py-3 mx-10">
          <p className="text-[#44A194] text-lg font-semibold leading-relaxed text-center md:text-2xl">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-left"
              className="me-2 mb-2 text-blue-500 text-lg"
            />
            Making a difference to the welfare of animals doesn&apos;t require a
            massive effort; it requires small actions that can make a
            significant impact.
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ms-2 mb-2 text-blue-500 text-lg"
            />
          </p>
        </div>
      </section>

      {/* Search & Filter section */}
      <section data-testid="searchBar-section">
        <div className="mx-3 mb-5 flex flex-wrap justify-between items-center gap-4 md:mx-15">
          {(search || category) && (
            <button
              type="button"
              onClick={handleBack}
              className="flex justify-center items-center gap-2 cursor-pointer"
            >
              <FontAwesomeIcon
                icon="fa-solid fa-hand-point-left"
                className="text-2xl text-[#44A194]"
              />
              <span className="font-heading font-semibold text-2xl text-[#44A194]">
                Back
              </span>
            </button>
          )}

          <div
            className={
              search || category
                ? "flex flex-col gap-5 items-center justify-between md:flex-1 md:flex-row"
                : "flex flex-col gap-5 items-center justify-center md:flex-1 md:flex-row"
            }
          >
            <form
              className="relative mx-auto"
              onSubmit={(e) => {
                e.preventDefault();
                setSearch(searchInput.trim());
                setCurrentPage(1);
              }}
            >
              <label htmlFor="wildlife-search" className="sr-only">
                Search wildlife by name
              </label>
              <input
                id="wildlife-search"
                data-testid="searchInput"
                type="text"
                value={searchInput}
                placeholder="Search by name"
                className="py-2 pl-5 pr-24 border border-gray-500 rounded-full bg-gray-300 focus:border-gray-600 focus:outline-none md:pl-8"
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button
                type="submit"
                data-testid="button"
                className="absolute inset-y-0 right-0 px-4 rounded-e-full border border-gray-500 bg-blue-500 text-white font-body font-semibold hover:bg-[#111F35] cursor-pointer transition"
              >
                Search
              </button>
            </form>

            {/* Filter dropdown */}
            <div ref={dropdownRef} className="relative flex flex-col justify-center items-center">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={isDropdownOpen}
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="bg-gray-300 flex items-center gap-8 px-5 py-2 border border-gray-500 rounded cursor-pointer"
              >
                <span className="text-xl font-body font-bold text-gray-700">
                  {category || "Status"}
                </span>
                <FontAwesomeIcon
                  icon="fa-solid fa-angle-down"
                  className={`text-xl text-gray-700 transition-transform ease-in-out duration-300 ${
                    isDropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {isDropdownOpen && (
                <ul
                  role="listbox"
                  className="border-2 border-gray-300 top-12 shadow-xl absolute z-30 bg-white min-w-full"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <li key={option || "all"}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={category === option}
                        onClick={() => {
                          setCategory(option);
                          setIsDropdownOpen(false);
                          setCurrentPage(1);
                        }}
                        className="w-full text-lg font-body font-semibold bg-white border-b border-gray-200 text-center whitespace-nowrap text-gray-800 cursor-pointer py-2 px-8 hover:bg-gray-200"
                      >
                        {option || "All"}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section id="main-section">
        {currentCard.length === 0 ? (
          <div className="mx-auto my-16 max-w-md rounded-xl border border-gray-300 bg-white/70 p-8 text-center">
            <p className="font-heading text-2xl font-bold text-gray-700">
              No species found
            </p>
            <p className="mt-2 font-body text-gray-600">
              Try a different search term or status filter.
            </p>
            <button
              type="button"
              onClick={handleBack}
              className="mt-4 cursor-pointer rounded-full bg-[#44A194] px-6 py-2 font-body font-semibold text-white hover:bg-[#358277]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="px-5 w-full h-auto my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:px-10">
            {currentCard.map((Wdata) => (
              <Cards
                key={Wdata.id}
                className="overflow-hidden transform transition-all duration-300 ease-in-out hover:scale-[1.03] hover:shadow-2xl hover:z-10"
              >
                <div
                  style={{ backgroundImage: `url('${Wdata.imageUrl}')` }}
                  className="absolute inset-0 w-full h-full bg-cover bg-center rounded-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/25 rounded-lg" />
                </div>
                <div className="relative z-10 p-6 space-y-1">
                  <p className="text-white font-heading text-xl">
                    Name: <span className="font-body text-lg ps-2">{Wdata.name}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Species: <span className="font-body text-lg ps-2">{Wdata.species}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Habitat: <span className="font-body text-lg ps-2">{Wdata.habitat}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Diet: <span className="font-body text-lg ps-2">{Wdata.diet}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Status: <span className="font-body text-lg ps-2">{Wdata.status}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    LifeSpan (years): <span className="font-body text-lg ps-2">{Wdata.lifespan}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Weight (in kgs): <span className="font-body text-lg ps-2">{Wdata.weight}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Height (in meters): <span className="font-body text-lg ps-2">{Wdata.height}</span>
                  </p>
                  <p className="text-white font-heading text-xl">
                    Speed (in km/hr): <span className="font-body text-lg ps-2">{Wdata.speed}</span>
                  </p>
                </div>
              </Cards>
            ))}
          </div>
        )}
      </section>

      <Pagination
        TotalPage={TotalPage}
        currentPage={safePage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default Wildlife;
