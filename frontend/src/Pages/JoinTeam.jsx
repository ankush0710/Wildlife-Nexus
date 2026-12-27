import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { FetchGovProgramData, FetchTeamData } from "../redux/action/action";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import JoinTeamCard from "../Components/JoinTeamCard";
import CaraousalPagination from "../Components/CaraousalPagination";
import ProgramCard from "../Components/ProgramCard";
import Chart from "../Components/Chart";
import ErrorState from "../Components/ErrorState";
import { useResponsivePageSize } from "../hooks/useResponsivePageSize";
import joinTeamBgImage from "../assets/Giant-panda.webp";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  contactNumber: ["", ""],
  country: "",
  document: null,
  message: "",
  terms: false,
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("* First name is required"),
  lastName: Yup.string().required("* Last name is required"),
  email: Yup.string()
    .email("* Please enter a valid email")
    .required("* Email is required"),
  contactNumber: Yup.array().of(
    Yup.string().test(
      "valid-phone",
      "Must be exactly 10 digits",
      (value, ctx) => {
        // Primary number (index 0) is required; alternate (index 1) is optional
        const isPrimary = ctx.path === "contactNumber[0]";
        if (!value) return !isPrimary;
        return /^\d{10}$/.test(value);
      },
    ),
  ),
  country: Yup.string().required("* Please select a country"),
  document: Yup.mixed().required("* Please upload a document for verification"),
  message: Yup.string().required("* Please enter a message"),
  terms: Yup.boolean().oneOf([true], "* Accept terms and conditions"),
});

const JoinTeam = () => {
  const dispatch = useDispatch();
  const govProgram = useSelector((state) => state.GovProgram);
  const teamData = useSelector((state) => state.TeamData);
  const govError = useSelector((state) => state.errors?.GovProgram);
  const teamError = useSelector((state) => state.errors?.TeamData);
  const rescueData = useSelector((state) => state.RescueData);
  const celebrityData = useSelector((state) => state.CelebrityData);
  const volunteerData = useSelector((state) => state.VolunteerData);
  const countryDocumentMap = useSelector((state) => state.countryDocumentMap);
  const cardsPerView = useResponsivePageSize({ base: 1, md: 2, lg: 3 });

  const [current, setCurrent] = useState(0);
  const [currentTeamCard, setCurrentTeamCard] = useState(0);

  const onSubmit = (values, { resetForm, setSubmitting }) => {
    setTimeout(() => {
      toast.success("Application submitted successfully!");
      resetForm();
      setSubmitting(false);
    }, 600);
  };

  useEffect(() => {
    dispatch(FetchGovProgramData());
    dispatch(FetchTeamData());
  }, [dispatch]);

  const totalCards = Math.ceil(govProgram.length / cardsPerView);
  const teamCards = Math.ceil(teamData.length / cardsPerView);
  const safeGovIndex = totalCards > 0 ? Math.min(current, totalCards - 1) : 0;
  const safeTeamIndex = teamCards > 0 ? Math.min(currentTeamCard, teamCards - 1) : 0;

  return (
    <div className="overflow-x-hidden">
      {/* Hero section */}
      <section aria-label="Join our team banner">
        <div className="w-full min-h-[100vh]">
          <div
            style={{ backgroundImage: `url('${joinTeamBgImage}')` }}
            className="absolute top-0 w-full min-h-screen z-0 overflow-hidden bg-no-repeat bg-cover bg-center flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="absolute z-10 inset-0 top-1/2 space-y-4">
              <h1 className="text-4xl text-center text-[#44A194] font-heading font-bold md:text-7xl">
                Join Our Team
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section aria-label="Quote">
        <div className="mb-10 border-t border-b border-gray-500 py-3 mx-10">
          <p className="text-[#8C5A3C] text-lg font-semibold leading-relaxed text-center md:text-2xl">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-left"
              className="me-2 mb-2 text-blue-500 text-lg"
            />
            Our planet&apos;s alarm is going off, and it is time to wake up and take
            action!
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ms-2 mb-2 text-blue-500 text-lg"
            />
          </p>
        </div>
      </section>

      {/* Government initiatives carousel */}
      <section id="government-initiative">
        <h2 className="my-5 text-3xl font-heading text-center font-bold text-[#C44A3A] md:text-5xl">
          Government Initiatives
        </h2>
        {govError && govProgram.length === 0 ? (
          <ErrorState
            message={govError}
            onRetry={() => dispatch(FetchGovProgramData({ force: true }))}
          />
        ) : (
          <JoinTeamCard>
            <div
              className="flex gap-4 transition-transform ease-in-out duration-400"
              style={{
                transform: `translateX(-${safeGovIndex * 100}%)`,
              }}
            >
              {govProgram.map((gp) => (
                <div
                  key={gp.id}
                  className="relative w-full md:w-1/2 lg:w-1/3 flex-shrink-0 min-w-0 h-auto mb-10 border border-gray-400 rounded-xl"
                >
                  <div className="relative w-full h-72 rounded-t-xl overflow-hidden">
                    <img
                      src={gp.imageUrl}
                      alt={gp.programName}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center rounded-t-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  </div>
                  <div className="border border-gray-400 mx-10 my-5" />
                  <div className="p-5 space-y-3">
                    <div className="flex justify-between gap-2">
                      <p className="font-heading font-semibold text-md text-black">
                        Project Name:{" "}
                        <span className="font-body text-md text-gray-600">
                          {gp.programName}
                        </span>
                      </p>
                      <p className="font-heading font-semibold text-md text-black">
                        Country:{" "}
                        <span className="font-body text-md text-gray-600">
                          {gp.country}
                        </span>
                      </p>
                    </div>
                    <p className="font-heading font-semibold text-md text-black">
                      Launched Year:{" "}
                      <span className="font-body text-md text-gray-600">
                        {gp.year}
                      </span>
                    </p>
                    <p className="font-heading font-semibold text-md text-black">
                      About:{" "}
                      <span className="font-body text-md text-gray-600">
                        {gp.description}
                      </span>
                      <Link
                        to="/programs"
                        className="ps-2 text-blue-500 text-md font-light hover:text-blue-800"
                      >
                        Read More...
                      </Link>
                    </p>
                    <p className="font-heading font-semibold text-md text-black">
                      Department:{" "}
                      <span className="font-body text-md text-gray-600">
                        {gp.goverment}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <CaraousalPagination
              setCurrent={setCurrent}
              current={safeGovIndex}
              totalCards={totalCards}
              label="government initiatives"
            />
          </JoinTeamCard>
        )}
      </section>

      <div className="border border-gray-400 mb-5 mx-3" />

      {/* Team leaders carousel */}
      <section id="leaders-section">
        <h2 className="my-5 mx-3 text-3xl font-heading text-center font-bold text-[#406093] md:text-5xl">
          Meet Our Team Leaders
        </h2>
        {teamError && teamData.length === 0 ? (
          <ErrorState
            message={teamError}
            onRetry={() => dispatch(FetchTeamData({ force: true }))}
          />
        ) : (
          <JoinTeamCard>
            <div
              className="flex gap-4 transition-transform ease-in-out duration-400"
              style={{
                transform: `translateX(-${safeTeamIndex * 100}%)`,
              }}
            >
              {teamData.map((td) => (
                <div
                  key={td.id}
                  className="relative w-full md:w-1/2 lg:w-1/3 flex-shrink-0 min-w-0 h-auto mb-10 border border-gray-400 rounded-xl"
                >
                  <div className="relative w-full h-80 rounded-t-xl overflow-hidden">
                    <img
                      src={td.imageUrl}
                      alt={td.Name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center rounded-t-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  </div>
                  <div className="border border-gray-400 mx-10 my-5" />
                  <div className="p-5 space-y-3">
                    <p className="font-heading font-semibold text-md text-black">
                      Name:{" "}
                      <span className="font-body text-md text-gray-600">
                        {td.Name}
                      </span>
                    </p>
                    <p className="font-heading font-semibold text-md text-black">
                      Years of experience:{" "}
                      <span className="font-body text-md text-gray-600">
                        {td.experience}+ years
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <CaraousalPagination
              setCurrent={setCurrentTeamCard}
              current={safeTeamIndex}
              totalCards={teamCards}
              label="team leaders"
            />
          </JoinTeamCard>
        )}
      </section>

      <div className="border border-gray-400 mb-5 mx-3" />

      {/* Impact chart */}
      <section id="chart-section">
        <h2 className="mb-5 mx-3 text-3xl font-heading text-center font-bold text-[#44A194] md:text-5xl">
          Our Work
        </h2>
        <p className="font-body text-xl text-center font-semibold px-3">
          How we have contributed to wildlife conservation by rescuing species over the past 6 years.
        </p>
        <div className="w-full h-[500px] my-10">
          <Chart data={rescueData} />
        </div>
      </section>

      <div className="border border-gray-400 mb-5 mx-3" />

      {/* Celebrities section */}
      <section id="celebrity-section">
        <h2 className="my-5 mx-3 text-3xl font-heading text-center font-bold text-[#406093] md:text-5xl">
          Famous Personalities Working With Us
        </h2>
        <div className="mb-10 mx-5 grid gap-4 grid-cols-1 md:grid-cols-2">
          {celebrityData.map((cd) => (
            <ProgramCard key={cd.id}>
              <div className="relative w-full h-72 flex-shrink-0 overflow-hidden rounded-lg">
                <img
                  src={cd.imageUrl}
                  alt={cd.Name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 rounded-lg bg-black/40 transition-opacity hover:opacity-0" />
              </div>

              <div className="my-5 px-3 lg:px-5">
                <p className="font-heading text-xl font-bold text-center pb-6 underline text-gray-700">
                  How {cd.Name} Supports Wildlife Conservation
                </p>
                <p className="font-body text-md text-gray-700 py-2 md:text-center">
                  <FontAwesomeIcon
                    icon="fa-solid fa-quote-right"
                    className="ps-3 pb-1 rotate-y-180 text-blue-500"
                  />
                  {cd.Work}
                  <FontAwesomeIcon
                    icon="fa-solid fa-quote-right"
                    className="ps-3 pb-1 text-blue-500"
                  />
                </p>
                <p className="text-gray-500 font-body font-semibold text-lg text-right pt-6">
                  ~ {cd.Name}
                </p>
                <p className="text-gray-500 font-body font-semibold text-sm text-end pt-1">
                  - {cd.Position}
                </p>
              </div>
            </ProgramCard>
          ))}
        </div>
      </section>

      <div className="border border-gray-400 mb-5 mx-3" />

      {/* Join team form section */}
      <section id="join-our-team-form">
        <div className="mx-3">
          <h2 className="my-5 mx-3 text-2xl font-heading text-center font-bold text-[#406093] md:text-5xl">
            Now It&apos;s Your Turn to Contribute to Wildlife Conservation
          </h2>
          <p className="font-body text-lg text-gray-600 py-2 text-center">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ps-3 pb-1 rotate-y-180"
            />
            If you have an idea, innovation, or want to contribute to our ecosystem,
            this is a great opportunity to join our team and work with us.
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ps-3 pb-1"
            />
          </p>
        </div>

        <div className="w-full h-auto flex flex-col justify-center items-center lg:flex-row gap-5">
          {/* Volunteer stats */}
          <div className="w-full lg:w-1/2 px-3 mt-10">
            <h3 className="font-heading text-gray-600 text-3xl font-bold text-center">
              Volunteers
            </h3>
            <div className="flex flex-col gap-5 py-10 px-3">
              {volunteerData.map((vd) => (
                <div
                  key={vd.id}
                  style={{ backgroundImage: `url('${vd.bgImage}')` }}
                  className="relative w-full h-48 rounded-lg shadow-lg bg-cover bg-center"
                >
                  <div className="absolute inset-0 bg-black opacity-50 rounded-lg" />
                  <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center font-body text-lg text-white font-semibold">
                    <span className="text-2xl">{vd.volunteer}+ </span>
                    {vd.country}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Application form */}
          <div className="w-full lg:w-1/2 px-3">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={onSubmit}
            >
              {({ values, setFieldValue, isValid, dirty, isSubmitting }) => (
                <div className="relative mt-10">
                  <h3 className="font-heading text-gray-600 text-3xl font-bold text-center">
                    Connect with Us
                  </h3>
                  <div className="bg-[#BED4CB] rounded-xl flex flex-col py-12 px-8 mx-3 my-10 relative md:w-auto lg:w-2xl md:shadow-lg">
                    <Form>
                      <div className="md:flex md:gap-4">
                        <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                          <Field
                            type="text"
                            name="firstName"
                            id="join-firstName"
                            className="block py-2.5 px-0 w-full text-md border-0 border-b-2 bg-transparent border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                            placeholder=" "
                          />
                          <ErrorMessage
                            name="firstName"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                          <label
                            htmlFor="join-firstName"
                            className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                          >
                            First Name
                          </label>
                        </div>

                        <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                          <Field
                            type="text"
                            name="lastName"
                            id="join-lastName"
                            placeholder=" "
                            className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                          />
                          <ErrorMessage
                            name="lastName"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                          <label
                            htmlFor="join-lastName"
                            className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                          >
                            Last Name
                          </label>
                        </div>
                      </div>

                      <div className="md:flex md:gap-4">
                        <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                          <Field
                            type="text"
                            name="contactNumber[0]"
                            id="primaryPhoneNumber"
                            placeholder=" "
                            onInput={(e) => {
                              e.target.value = e.target.value.replace(/[^0-9]/g, "");
                            }}
                            className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                          />
                          <ErrorMessage
                            name="contactNumber[0]"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                          <label
                            htmlFor="primaryPhoneNumber"
                            className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                          >
                            Contact Number
                          </label>
                        </div>

                        <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                          <Field
                            type="text"
                            name="contactNumber[1]"
                            id="secondaryPhoneNumber"
                            placeholder=" "
                            onInput={(e) => {
                              e.target.value = e.target.value.replace(/[^0-9]/g, "");
                            }}
                            className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                          />
                          <ErrorMessage
                            name="contactNumber[1]"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                          <label
                            htmlFor="secondaryPhoneNumber"
                            className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                          >
                            Alternate Contact Number (Optional)
                          </label>
                        </div>
                      </div>

                      <div className="relative z-0 w-full mb-5 mt-3 group">
                        <Field
                          type="email"
                          name="email"
                          id="join-email"
                          className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                          placeholder=" "
                        />
                        <ErrorMessage
                          name="email"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                        <label
                          htmlFor="join-email"
                          className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                        >
                          Email
                        </label>
                      </div>

                      <div className="relative z-0 w-full mb-5 mt-3 group">
                        <label htmlFor="country" className="sr-only">
                          Country
                        </label>
                        <Field
                          as="select"
                          name="country"
                          id="country"
                          className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00]"
                        >
                          <option value="">Select Country</option>
                          {Object.keys(countryDocumentMap).map((country) => (
                            <option
                              key={country}
                              value={country}
                              className="font-body text-md text-[#8A7650]"
                            >
                              {country}
                            </option>
                          ))}
                        </Field>
                        <ErrorMessage
                          name="country"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      {values.country && (
                        <div className="mb-5">
                          <label
                            htmlFor="join-document"
                            className="block text-[#8A7650] font-semibold mb-2"
                          >
                            Upload {countryDocumentMap?.[values.country]}
                          </label>
                          <input
                            id="join-document"
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.webp"
                            onChange={(e) => {
                              setFieldValue(
                                "document",
                                e.currentTarget.files[0] || null,
                              );
                            }}
                            className="w-full border-2 border-[#8A7650] p-2 rounded"
                          />
                          <ErrorMessage
                            name="document"
                            component="div"
                            className="text-red-500 text-sm mt-1"
                          />
                        </div>
                      )}

                      <div className="relative z-0 w-full mb-5 mt-3 group">
                        <label htmlFor="join-message" className="sr-only">
                          Your message
                        </label>
                        <Field
                          as="textarea"
                          id="join-message"
                          name="message"
                          rows="4"
                          className="border-2 border-[#8A7650] text-md text-[#562F00] font-semibold rounded-md focus:outline-none focus:border-[#562F00] block w-full p-3.5 shadow-xs"
                          placeholder="Your message for us..."
                        />
                        <ErrorMessage
                          name="message"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div className="mb-4 mt-3">
                        <div className="flex items-start">
                          <Field
                            name="terms"
                            id="join-terms"
                            type="checkbox"
                            className="w-5 h-5 shrink-0 mt-0.5 border-2 border-[#562F00] rounded-xs"
                          />
                          <label
                            htmlFor="join-terms"
                            className="font-body select-none ms-2 text-sm font-medium text-[#562F00]"
                          >
                            By submitting this form, I agree to the collection and
                            use of my personal data per the Privacy Policy to
                            process my volunteer application.
                          </label>
                        </div>
                        <ErrorMessage
                          name="terms"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={!(isValid && dirty) || isSubmitting}
                          className={`px-8 py-2 rounded-full font-semibold border-2 transition duration-300 ${
                            !(isValid && dirty) || isSubmitting
                              ? "text-gray-500 font-body bg-gray-300 border-gray-500 cursor-not-allowed"
                              : "cursor-pointer text-[#8A7650] font-body bg-transparent border-[#8A7650] hover:text-[#562F00] hover:bg-[#8A7650] hover:border-[#562F00]"
                          }`}
                        >
                          {isSubmitting ? "Submitting..." : "Submit"}
                        </button>
                      </div>
                    </Form>
                  </div>
                </div>
              )}
            </Formik>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinTeam;
