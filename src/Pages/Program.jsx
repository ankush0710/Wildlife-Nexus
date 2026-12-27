import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProgramCard from "../Components/ProgramCard";
import { FetchProgramData } from "../redux/action/action";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../Components/Pagination";
import SkeletonGrid from "../Components/SkeletonGrid";
import ErrorState from "../Components/ErrorState";
import { useResponsivePageSize } from "../hooks/useResponsivePageSize";
import ProgramBgImage from "../assets/program-bg-image.jpg";

const Program = () => {
  const dispatch = useDispatch();
  const ProgramData = useSelector((state) => state.ProgramData);
  const isLoading = useSelector((state) => state.loading?.ProgramData);
  const error = useSelector((state) => state.errors?.ProgramData);
  const cardPerPage = useResponsivePageSize({ base: 3, md: 2, lg: 3 });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(FetchProgramData());
  }, [dispatch]);

  const TotalPage = Math.ceil(ProgramData.length / cardPerPage);
  const safePage = TotalPage > 0 ? Math.min(currentPage, TotalPage) : 1;

  const currentCard = useMemo(() => {
    const lastIndex = safePage * cardPerPage;
    const startIndex = lastIndex - cardPerPage;
    return ProgramData.slice(startIndex, lastIndex);
  }, [safePage, cardPerPage, ProgramData]);

  if (isLoading && ProgramData.length === 0) {
    return <SkeletonGrid count={cardPerPage} />;
  }

  if (error && ProgramData.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(FetchProgramData({ force: true }))}
      />
    );
  }

  return (
    <>
      {/* Hero section */}
      <section aria-label="Programs banner">
        <div className="w-full min-h-[100vh]">
          <div
            style={{ backgroundImage: `url('${ProgramBgImage}')` }}
            className="absolute top-0 w-full min-h-screen z-0 overflow-hidden bg-no-repeat bg-cover bg-center flex items-center justify-center"
          >
            <div className="bg-black absolute inset-0 opacity-50" />
            <div className="absolute z-10 inset-0 top-1/2 space-y-4">
              <h1 className="text-4xl text-center text-[#44A194] font-heading font-bold md:text-7xl">
                Programs
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section aria-label="Quote">
        <div className="mb-10 border-t border-b border-gray-500 py-3 mx-10">
          <p className="text-[#406093] text-lg font-semibold leading-relaxed text-center md:text-2xl">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-left"
              className="me-2 mb-2 text-blue-500 text-lg"
            />
            No water, no life, no green.
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ms-2 mb-2 text-blue-500 text-lg"
            />
          </p>
        </div>
      </section>

      {/* Program cards */}
      <section aria-label="Conservation programs">
        <div className="w-full mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
            {currentCard.map((data) => (
              <ProgramCard key={data.id}>
                <div className="relative w-full h-72 flex-shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={data.imageUrl}
                    alt={data.programName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 rounded-lg bg-black/40 transition-opacity hover:opacity-0" />
                </div>

                <div className="flex flex-col gap-4 pt-4 flex-grow">
                  <h2 className="font-heading text-center font-bold text-xl">
                    {data.programName}
                  </h2>
                  <p className="font-body text-md line-clamp-3">
                    <span className="font-bold text-lg pe-2 text-black">
                      Description:
                    </span>
                    {data.description}
                  </p>
                </div>

                <div className="flex justify-center mt-8 md:justify-end">
                  <Link
                    to={`/programs/${data.id}`}
                    className="text-[#8A7650] font-semibold font-body bg-transparent border-2 border-[#8A7650] px-6 py-2 rounded-full cursor-pointer group hover:text-[#562F00] hover:bg-[#8A7650] hover:border-[#562F00] transition duration-300 whitespace-nowrap"
                  >
                    View Details
                    <FontAwesomeIcon
                      icon="fa-solid fa-arrow-down"
                      className="ps-3 group-hover:translate-y-1 transition duration-300"
                    />
                  </Link>
                </div>
              </ProgramCard>
            ))}
          </div>
        </div>
      </section>

      <Pagination
        TotalPage={TotalPage}
        currentPage={safePage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default Program;
