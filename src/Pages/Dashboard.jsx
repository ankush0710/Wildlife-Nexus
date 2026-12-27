import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Carausal from "../Components/Carausal";
import natureImage from "../assets/nature-pengiune.webp";
import climateImage from "../assets/climate-and-wildlife.webp";
import initiativeImage from "../assets/initiative-bg-image.jpg";
import CaraousalPagination from "../Components/CaraousalPagination";
import bannerVideo from "../assets/bannerVideo.mp4";

const Dashboard = () => {
  const dasboardData = useSelector((state) => state.DashboardData);
  const carousalData = useSelector((state) => state.CarousalData);
  const informationData = useSelector((state) => state.InformationData);
  const climateWildlifeData = useSelector((state) => state.ClimateWildlifeData);
  const initiativesData = useSelector((state) => state.Initiatives);
  const recognitionData = useSelector((state) => state.recognitionData);
  const fundingData = useSelector((state) => state.FundingData);
  const [founderIndex, setFounderIndex] = useState(0);
  const [leaderIndex, setLeaderIndex] = useState(0);
  const [isShown, setIsShown] = useState(null);

  return (
    <>
      <div className="w-full h-[85vh]">
        <div
          id="video-container"
          className="absolute top-0 left-0 w-full h-[100vh] z-0 overflow-hidden"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={initiativeImage}
            className="w-full h-full object-cover"
          >
            <source src={bannerVideo} type="video/mp4" />
          </video>
          <div className="bg-black absolute inset-0 opacity-50" />
          <div className="absolute z-10 inset-0 top-1/2 space-y-4">
            <h1 className="text-4xl text-center text-[#FFF8F0] font-body font-bold md:text-7xl">
              Welcome To
            </h1>
            <p className="text-xl text-center text-[#44A194] font-heading font-bold md:text-3xl">
              Wildlife Nexus
            </p>
          </div>
        </div>
      </div>

      {/* Introduction section */}
      <section id="whoWeAre">
        <h2 className="text-2xl font-heading text-center font-bold text-[#44A194] md:text-4xl md:my-5">
          {dasboardData[0].title}
        </h2>
        <div className="my-5 md:flex md:justify-between">
          <div className="mx-10">
            <p className="text-gray-500 mt-4 text-lg text-justify">
              {dasboardData[0].description}
            </p>
          </div>
          <div className="my-4 mx-5 min-w-64 h-auto md:w-xl lg:w-5xl border border-gray-400 rounded-lg md:shadow-xl">
            <img
              src={dasboardData[0].image}
              alt="Deer in a natural forest habitat"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      <div className="border border-gray-400 m-5" />

      {/* What we serve section */}
      <section id="WhatWeServe">
        <h2 className="mt-7 text-2xl font-heading text-center font-bold text-[#44A194] md:text-4xl md:mt-10">
          {dasboardData[1].title}
        </h2>
        <div className="my-5 md:flex md:justify-between md:flex-row-reverse">
          <div className="mx-10">
            <p className="text-gray-500 mt-4 text-lg text-justify">
              {dasboardData[1].description}
            </p>
          </div>
          <div className="my-4 mx-5 min-w-64 h-auto md:w-xl lg:w-full border border-gray-400 rounded-lg md:shadow-xl">
            <img
              src={dasboardData[1].image}
              alt="Eagle flying above the wilderness"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      <div className="border border-gray-400 m-5" />

      {/* Founders carousel */}
      <section id="founders-carousel">
        <h2 className="mt-10 text-3xl font-heading text-center font-bold text-[#44A194] md:text-5xl">
          Meet Our Founders
        </h2>
        <div className="relative w-full mt-10">
          <Carausal current={founderIndex} carousalData={carousalData} />
          <CaraousalPagination
            current={founderIndex}
            setCurrent={setFounderIndex}
            totalCards={carousalData.length}
            label="founders"
          />
        </div>
      </section>

      {/* Importance of Nature and Wildlife conservation */}
      <section id="NatureAndWildlife">
        <div className="w-full md:flex md:justify-center">
          <div
            style={{ backgroundImage: `url('${natureImage}')` }}
            className="relative flex-1 w-full md:w-[50%] h-[350px] md:h-auto bg-cover bg-center"
          >
            <div className="absolute inset-0 bg-black opacity-50" />
          </div>
          <div className="my-10 mx-5 md:w-[50%]">
            <h2 className="font-heading text-[#406093] text-2xl text-center font-bold md:text-4xl">
              Why Nature and Wildlife Conservation is Important?
            </h2>
            {informationData.map((q) => (
              <p key={q.id} className="px-5 py-5">
                <FontAwesomeIcon
                  icon="fa-solid fa-check"
                  className="text-[#C08552] text-2xl font-bold"
                />
                <span className="text-gray-600 text-lg font-body px-3 leading-10">
                  {q.message}
                </span>
              </p>
            ))}
            <p className="font-body text-lg text-gray-600 pt-10 text-center md:text-xl">
              <FontAwesomeIcon
                icon="fa-solid fa-quote-right"
                className="ps-3 pb-1 rotate-y-180"
              />
              Protect nature today, so life can thrive tomorrow.
              <FontAwesomeIcon
                icon="fa-solid fa-quote-right"
                className="ps-3 pb-1"
              />
            </p>
          </div>
        </div>
      </section>

      {/* Climate change section */}
      <section id="ClimateAndWildlife">
        <div className="w-full mb-10 md:mt-5 md:flex md:justify-center md:flex-row-reverse">
          <div
            style={{ backgroundImage: `url('${climateImage}')` }}
            className="relative flex-1 w-full md:w-[50%] h-[350px] md:h-auto bg-cover bg-center"
          >
            <div className="absolute inset-0 bg-black opacity-50" />
          </div>
          <div className="my-10 mx-5 md:w-[50%]">
            <h2 className="font-heading text-[#44A194] pb-10 text-2xl text-center font-bold lg:text-4xl">
              How Climate Change Affects Wildlife?
            </h2>
            {climateWildlifeData.map((s) => (
              <div key={s.id}>
                <p className="p-3">
                  <FontAwesomeIcon
                    icon="fa-solid fa-check"
                    className="text-[#2FA4D7] text-2xl font-bold"
                  />
                  <span className="text-[#408A71] text-lg font-heading font-semibold px-3 md:text-xl">
                    {s.subHeading}
                  </span>
                </p>
                <p className="pl-12 pb-5 text-gray-600 text-lg font-heading px-3 md:text-xl">
                  {s.message}
                </p>
                <p className="pl-12 text-gray-600 text-lg font-semibold font-heading md:text-xl">
                  Example:
                </p>
                <div className="py-4">
                  {s.example.map((example, idx) => (
                    <p key={idx} className="pl-12 md:pl-20 py-1 md:text-[17px]">
                      <FontAwesomeIcon
                        icon="fa-solid fa-arrow-right"
                        className="px-3 text-[#408A71]"
                      />
                      {example}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core initiatives section */}
      <section id="CoreInitiative">
        <div className="w-full mb-10 md:mt-5 md:flex md:justify-center">
          <div
            style={{ backgroundImage: `url('${initiativeImage}')` }}
            className="relative flex-1 w-full md:w-[50%] h-[350px] md:h-auto bg-cover bg-center"
          >
            <div className="absolute inset-0 bg-black opacity-50" />
          </div>
          <div className="my-10 mx-5 md:w-[50%]">
            <h2 className="font-heading text-[#44A194] pb-10 text-2xl text-center font-bold md:text-4xl">
              Core Initiatives
            </h2>
            {initiativesData.map((i) => (
              <div key={i.id}>
                <button
                  type="button"
                  aria-expanded={isShown === i.id}
                  onClick={() => setIsShown((prev) => (prev === i.id ? null : i.id))}
                  onMouseEnter={() => setIsShown(i.id)}
                  onMouseLeave={() => setIsShown(null)}
                  className="flex w-full items-center p-3 text-left cursor-pointer"
                >
                  <FontAwesomeIcon
                    icon="fa-solid fa-check-double"
                    className="text-[#111FA2] text-xl font-bold shrink-0"
                  />
                  <span className="text-gray-600 text-xl font-heading font-semibold px-3 transition-colors hover:text-[#44A194]">
                    {i.initiative}
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all ease-in-out duration-500 ${
                    isShown === i.id ? "max-h-48 py-3 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {i.description.map((description, idx) => (
                    <p key={idx} className="pl-10 pt-2 font-semibold text-[#406093]">
                      <FontAwesomeIcon
                        icon="fa-solid fa-arrow-right"
                        className="px-3 text-[#406093]"
                      />
                      {description}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global leaders recognition carousel */}
      <section id="recognition-carousel">
        <h2 className="mt-10 text-3xl font-heading text-center font-bold text-[#C44A3A] md:text-5xl">
          Global Leaders Recognizing Conservation Work
        </h2>
        <div className="relative w-full mt-10">
          <Carausal current={leaderIndex} carousalData={recognitionData} />
          <CaraousalPagination
            current={leaderIndex}
            setCurrent={setLeaderIndex}
            totalCards={recognitionData.length}
            label="global leaders"
          />
        </div>
      </section>

      <div className="border border-gray-400 mx-6 my-8" />

      {/* Funded organizations section */}
      <section id="FundedInfo">
        <div className="w-full overflow-hidden mb-10">
          <div className="w-full mt-5 px-5">
            <h2 className="font-heading text-[#44A194] pb-10 text-2xl text-center font-bold md:text-4xl">
              Funded Organizations
            </h2>
          </div>
          <div className="w-full px-5 grid grid-cols-3 gap-4 justify-items-center md:grid-cols-5 md:gap-6">
            {fundingData.map((fd) => (
              <div key={fd.id} className="w-24 h-24 md:w-32 md:h-32">
                <img
                  src={fd.logoUrl}
                  alt={`Partner organization ${fd.id}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Dashboard;
