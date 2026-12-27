import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FetchProgramData } from "../redux/action/action";
import PageLoader from "../Components/PageLoader";
import ErrorState from "../Components/ErrorState";

const ProgramDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const ProgramData = useSelector((state) => state.ProgramData);
  const isLoading = useSelector((state) => state.loading?.ProgramData);
  const error = useSelector((state) => state.errors?.ProgramData);

  useEffect(() => {
    if (ProgramData.length === 0) {
      dispatch(FetchProgramData());
    }
  }, [dispatch, ProgramData.length]);

  const program = ProgramData.find((data) => String(data.id) === String(id));

  if (isLoading && !program) {
    return <PageLoader />;
  }

  if (error && !program) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(FetchProgramData({ force: true }))}
      />
    );
  }

  if (!program) {
    return (
      <div className="w-full my-16 px-4 text-center">
        <p className="font-heading text-3xl font-bold text-red-600">
          Program Not Found
        </p>
        <p className="mt-2 font-body text-gray-600">
          We couldn&apos;t find the program you were looking for.
        </p>
        <Link
          to="/programs"
          className="mt-6 inline-block rounded-full bg-[#44A194] px-6 py-2 font-body font-semibold text-white hover:bg-[#358277]"
        >
          Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen mx-3 md:mx-10">
      <Link
        to="/programs"
        className="inline-flex justify-center items-center gap-2 cursor-pointer"
      >
        <FontAwesomeIcon
          icon="fa-solid fa-hand-point-left"
          className="text-2xl text-[#44A194]"
        />
        <span className="font-heading font-semibold text-2xl text-[#44A194]">
          Back
        </span>
      </Link>

      {/* Header section */}
      <section aria-label="Program header">
        <div className="space-y-3 pt-10 pb-5">
          <h1 className="font-heading text-black text-3xl font-bold text-center md:text-5xl">
            {program.programName}
          </h1>
          <p className="font-heading text-black text-xl font-semibold pt-5 md:text-center">
            Launched by:{" "}
            <span className="font-body text-black ps-2 tracking-wider text-lg">
              {program.govermentAgency}
            </span>
          </p>
          <p className="font-heading text-black tracking-wider text-xl font-semibold md:text-center">
            Country:{" "}
            <span className="font-body text-black ps-2 text-lg">
              {program.country}
            </span>
          </p>
        </div>
      </section>

      <div className="border-b-2 border-gray-400 my-5 lg:hidden" />

      <div className="lg:mx-3 lg:my-10 lg:flex gap-16">
        {/* Image and key facts */}
        <section aria-label="Program facts" className="lg:w-1/2">
          <div className="w-full h-72 md:h-96 shadow-xl overflow-hidden rounded-lg">
            <img
              src={program.imageUrl}
              alt={program.programName}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="space-y-2 mt-7">
            <p className="font-body text-lg font-semibold">
              Launched year: <span className="font-medium ps-2">{program.yearLaunched}</span>
            </p>
            <p className="font-body text-lg font-semibold">
              Duration: <span className="font-medium ps-2">{program.duration}</span>
            </p>
            <p className="font-body text-lg font-semibold">
              Funding (USD): <span className="font-medium ps-2">{program.funding}</span>
            </p>
            <p className="font-body text-lg font-semibold">
              Target species: <span className="font-medium ps-2">({program.targetSpecies})</span>
            </p>
            <p className="font-body text-lg font-semibold">
              Current status: <span className="font-medium ps-2">{program.currentStatus}</span>
            </p>
          </div>
        </section>

        <div className="hidden lg:block border-r-2 border-gray-400" />

        {/* Description */}
        <section aria-label="Program description" className="lg:w-1/2">
          <div className="my-5">
            <p className="font-body text-lg font-semibold">
              Description:{" "}
              <span className="font-body font-medium ps-2 leading-relaxed">
                {program.description}
              </span>
            </p>
          </div>
        </section>
      </div>

      {/* Objectives */}
      <section aria-label="Objectives and goals">
        <div className="mt-10 mb-12">
          <h2 className="font-heading text-2xl pb-5 font-bold text-center">
            Objective and Goals
          </h2>
          <p className="font-body text-lg font-bold text-center text-gray-600 max-w-4xl mx-auto">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ps-3 pb-1 rotate-y-180"
            />
            {program.objectivesAndGoals}
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ps-3 pb-1"
            />
          </p>
        </div>
      </section>
    </div>
  );
};

export default ProgramDetails;
