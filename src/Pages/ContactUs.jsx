import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Accordian from "../Components/Accordians";

const FAQ_DATA = [
  {
    id: 1,
    question: "What is Wildlife Nexus?",
    answer:
      "Wildlife Nexus is an organization certified by governments across 25+ independent countries. We continuously work to protect endangered species, restore habitats, and preserve biodiversity.",
  },
  {
    id: 2,
    question: "How can we contact the Wildlife Nexus Team?",
    answer:
      "You can contact us via the contact form, by email, or by calling the numbers listed on this page. We are available 24x7 for assistance.",
  },
  {
    id: 3,
    question: "What are the operative hours?",
    answer:
      "We operate 24x7 to help and respond to wildlife queries and emergencies.",
  },
  {
    id: 4,
    question: "Can I visit an office?",
    answer:
      "Yes, we have offices in 15+ countries. Our headquarters is located in Bengaluru, India, and our advanced animal hospital is in Los Angeles, CA.",
  },
  {
    id: 5,
    question: "Can I contact the team on weekends or holidays?",
    answer:
      "Yes, Wildlife Nexus works 365 days a year, 24x7 to support wildlife conservation and rescue.",
  },
  {
    id: 6,
    question: "How long does it take to get a response?",
    answer:
      "We typically respond within 24 hours, though response times may vary slightly during high call volume.",
  },
];

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  contactNumber: "",
  message: "",
  terms: false,
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("* First name is required"),
  lastName: Yup.string().required("* Last name is required"),
  email: Yup.string()
    .email("* Please enter a valid email")
    .required("* Email is required"),
  contactNumber: Yup.string()
    .matches(/^\d{7,15}$/, "* Enter a valid phone number")
    .required("* Please enter a contact number"),
  message: Yup.string().required("* Please enter a message"),
  terms: Yup.boolean().oneOf([true], "* Accept terms and conditions"),
});

const ContactUs = () => {
  const onSubmit = (values, { resetForm, setSubmitting }) => {
    setTimeout(() => {
      toast.success("Form submitted successfully");
      resetForm();
      setSubmitting(false);
    }, 600);
  };

  return (
    <>
      {/* Quote section */}
      <section aria-label="Quote">
        <div className="mb-10 border-t border-b border-gray-500 py-3 mx-10">
          <p className="text-[#406093] text-lg font-semibold leading-relaxed text-center md:text-2xl">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-left"
              className="me-2 mb-2 text-blue-500 text-lg"
            />
            Every drop counts, every action matters. Our oceans, our
            responsibility.
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ms-2 mb-2 text-blue-500 text-lg"
            />
          </p>
        </div>
      </section>

      <div className="relative md:flex md:justify-between">
        {/* Office addresses */}
        <div className="flex flex-col gap-10 mx-3 mt-10 md:flex-1 md:ms-8">
          <h1 className="font-heading text-3xl font-bold text-center">
            Find Us
          </h1>
          <div className="max-w-xl bg-[#BED4CB] rounded-xl shadow-lg p-6">
            <p className="font-body text-lg font-semibold pb-4">
              Bengaluru Office
            </p>
            <p className="font-body text-md leading-8">
              Plot No. 31/2, Phase II, Electronics City, Bengaluru, Karnataka
              560100.
            </p>
            <p className="font-body text-md leading-8">
              Contact -{" "}
              <a href="tel:+911234567890" className="hover:underline">
                +91-1234567890
              </a>
            </p>
            <p className="font-body text-md leading-8">
              Location - 12.9722&deg;N, 77.5946&deg;E
            </p>
          </div>
          <div className="max-w-xl bg-[#BED4CB] rounded-xl shadow-lg p-6">
            <p className="font-body text-lg font-semibold pb-4">
              Los Angeles Office
            </p>
            <p className="font-body text-md leading-8">
              300 South Spring Street, Room 12513, Los Angeles, CA 90013.
            </p>
            <p className="font-body text-md leading-8">
              Contact -{" "}
              <a href="tel:+12736535177" className="hover:underline">
                +01-2736535177
              </a>
            </p>
            <p className="font-body text-md leading-8">
              Location - 34.0522&deg;N, 118.2437&deg;W
            </p>
          </div>
        </div>

        {/* Contact form */}
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ isValid, dirty, isSubmitting }) => (
            <div
              data-testid="contact-form-container"
              className="relative mt-10 md:flex-1"
            >
              <h2 className="font-heading text-3xl font-bold text-center">
                Contact Us
              </h2>
              <div
                data-testid="contact-form"
                className="bg-[#BED4CB] rounded-xl flex flex-col py-12 px-8 mx-3 my-10 relative md:w-auto lg:w-2xl md:shadow-lg"
              >
                <Form>
                  <div className="md:flex md:gap-4">
                    <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                      <Field
                        type="text"
                        name="firstName"
                        id="contact-firstName"
                        data-testid="firstName"
                        className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                        placeholder=" "
                      />
                      <ErrorMessage
                        name="firstName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                      <label
                        htmlFor="contact-firstName"
                        className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                      >
                        First Name
                      </label>
                    </div>

                    <div className="relative z-0 w-full mb-5 mt-3 group md:flex-1">
                      <Field
                        type="text"
                        name="lastName"
                        id="contact-lastName"
                        data-testid="lastName"
                        className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                        placeholder=" "
                      />
                      <ErrorMessage
                        name="lastName"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                      <label
                        htmlFor="contact-lastName"
                        className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                      >
                        Last Name
                      </label>
                    </div>
                  </div>

                  <div className="relative z-0 w-full mb-5 mt-3 group">
                    <Field
                      type="email"
                      name="email"
                      id="contact-email"
                      data-testid="email"
                      className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                      placeholder=" "
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                    <label
                      htmlFor="contact-email"
                      className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                    >
                      Email
                    </label>
                  </div>

                  <div className="relative z-0 w-full mb-5 mt-3 group">
                    <Field
                      type="text"
                      name="contactNumber"
                      id="contact-phone"
                      data-testid="contactNumber"
                      className="block py-2.5 px-0 w-full text-md bg-transparent border-0 border-b-2 border-[#8A7650] appearance-none focus:outline-none focus:ring-0 focus:border-[#562F00] peer"
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      }}
                      placeholder=" "
                    />
                    <ErrorMessage
                      name="contactNumber"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                    <label
                      htmlFor="contact-phone"
                      className="absolute font-body text-md text-[#8A7650] duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                    >
                      Contact Number
                    </label>
                  </div>

                  <div className="relative z-0 w-full mb-5 mt-3 group">
                    <label htmlFor="contact-message" className="sr-only">
                      Your message
                    </label>
                    <Field
                      as="textarea"
                      id="contact-message"
                      data-testid="message"
                      name="message"
                      rows="4"
                      className="border-2 border-[#8A7650] text-md text-[#562F00] font-semibold rounded-md focus:outline-none focus:border-[#562F00] block w-full p-3.5 shadow-xs"
                      placeholder="Your Query for us..."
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
                        id="contact-terms"
                        data-testid="default-checkbox"
                        type="checkbox"
                        name="terms"
                        className="w-5 h-5 shrink-0 mt-0.5 border-2 border-[#562F00] rounded-xs"
                      />
                      <label
                        htmlFor="contact-terms"
                        className="font-body select-none ms-2 text-sm font-medium text-[#562F00]"
                      >
                        By submitting this form, I agree to the collection and use
                        of my personal data per the Privacy Policy to process my
                        inquiry.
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
                      data-testid="button"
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

      <div className="border border-gray-400 my-5 mx-3" />

      {/* FAQ section */}
      <div className="mt-5">
        <h2 className="font-heading text-3xl font-bold text-center">
          Frequently Asked Questions
        </h2>
        <div className="m-10">
          <Accordian data={FAQ_DATA} />
        </div>
      </div>
    </>
  );
};

export default ContactUs;
