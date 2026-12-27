import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toast } from "react-toastify";

const footerLinkClass = ({ isActive }) =>
  isActive
    ? "font-body text-white underline underline-offset-4 text-md hover:text-[#ECE7D1]"
    : "font-body text-white text-md hover:text-[#ECE7D1]";

const Footer = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!accepted) {
      toast.error("Please accept the privacy policy to continue.");
      return;
    }
    toast.success("Message received! Our team will get back to you soon.");
    setName("");
    setEmail("");
    setMessage("");
    setAccepted(false);
  };

  return (
    <footer className="bg-[#111F35] max-w-screen flex flex-col justify-center gap-10 py-16">
      {/* Website name */}
      <section aria-label="Brand">
        <div className="flex flex-col justify-center">
          <h2 className="font-heading font-semibold text-white text-2xl text-center">
            Wildlife Nexus
          </h2>
          <p className="font-body font-medium text-white text-sm text-center">
            Protect Wildlife, Preserve Life
          </p>
        </div>
      </section>

      {/* Vision */}
      <div className="flex flex-col justify-center items-center gap-4">
        <h2 className="font-heading text-2xl text-white font-semibold">
          Our Vision
        </h2>
        <p className="font-body text-lg text-white font-medium px-10 text-center">
          We&apos;re in the process of bringing about the extinction of all of the
          species we most care about — including our own.
        </p>
      </div>

      {/* Social media links */}
      <section aria-label="Social media">
        <div className="flex flex-col justify-center items-center gap-4">
          <h2 className="font-heading text-2xl text-white font-semibold">
            Social Media
          </h2>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wildlife Nexus on Facebook"
            >
              <FontAwesomeIcon
                icon="fa-brands fa-facebook"
                className="text-white text-lg border rounded-full p-2 hover:text-[#44A194] transition"
              />
            </a>
            <a
              href="https://x.com/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wildlife Nexus on X (Twitter)"
            >
              <FontAwesomeIcon
                icon="fa-brands fa-twitter"
                className="text-white text-lg border rounded-full p-2 hover:text-[#44A194] transition"
              />
            </a>
            <a
              href="https://www.instagram.com/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wildlife Nexus on Instagram"
            >
              <FontAwesomeIcon
                icon="fa-brands fa-instagram"
                className="text-white text-lg border rounded-full p-2 hover:text-[#44A194] transition"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/ankushkurvey/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wildlife Nexus on LinkedIn"
            >
              <FontAwesomeIcon
                icon="fa-brands fa-linkedin"
                className="text-white text-lg border rounded-full p-2 hover:text-[#44A194] transition"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Pages links and quick message form */}
      <section aria-label="Footer navigation and message form">
        <div className="md:flex md:justify-around md:px-10 md:overflow-x-hidden md:items-center">
          <div className="flex justify-around gap-10 flex-1">
            <div className="flex flex-col gap-4 text-start">
              <h2 className="font-heading text-2xl text-white font-semibold">
                Pages
              </h2>
              <ul className="flex flex-col gap-3">
                <li>
                  <NavLink to="/" className={footerLinkClass}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/wildlife" className={footerLinkClass}>
                    Wildlife
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/programs" className={footerLinkClass}>
                    Programs
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/blogs" className={footerLinkClass}>
                    Blogs
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/join-our-team" className={footerLinkClass}>
                    Join Our Team
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/contact-us" className={footerLinkClass}>
                    Contact Us
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Queries contact details */}
            <div className="text-start">
              <h2 className="font-heading text-2xl text-white font-semibold">
                Queries
              </h2>
              <p className="font-body text-white text-sm pt-3">Mail us at:</p>
              <a
                href="mailto:example@wildlifenexus.org"
                className="font-body text-white text-xs hover:underline"
              >
                example@wildlifenexus.org
              </a>
              <p className="font-body text-white text-sm pt-4">Call us at:</p>
              <span className="font-body text-white text-xs">
                +91 1234567890, +01 2736535177
              </span>
              <p className="font-body text-white text-sm pt-4">For Media:</p>
              <a
                href="mailto:media@wildlifenexus.org"
                className="font-body text-white text-xs hover:underline"
              >
                media@wildlifenexus.org
              </a>
            </div>
          </div>

          {/* Quick message form */}
          <div className="bg-[#213C51] rounded-xl flex flex-col pt-10 pb-8 px-10 mx-6 mt-10 md:w-auto lg:w-2xl">
            <form onSubmit={handleFooterSubmit} noValidate>
              <div className="relative z-0 w-full mb-5 group">
                <input
                  type="text"
                  name="footer_name"
                  id="footer-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-[#6594B1] appearance-none focus:outline-none focus:ring-0 focus:border-white peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="footer-name"
                  className="absolute font-body text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                >
                  Name
                </label>
              </div>

              <div className="relative z-0 w-full mb-5 mt-3 group">
                <input
                  type="email"
                  name="footer_email"
                  id="footer-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-[#6594B1] appearance-none focus:outline-none focus:ring-0 focus:border-white peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="footer-email"
                  className="absolute font-body text-sm text-white duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                >
                  Email
                </label>
              </div>

              <div className="relative z-0 w-full mb-5 mt-3 group">
                <label htmlFor="footer-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="footer-message"
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-2 border-[#6594B1] text-sm text-white bg-transparent rounded-md focus:outline-none focus:border-white block w-full p-3.5 shadow-xs placeholder:text-gray-300"
                  placeholder="Your Message for us..."
                  required
                />
              </div>

              <div className="flex items-start mb-4 mt-3">
                <input
                  id="footer-terms"
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="w-5 h-5 shrink-0 mt-0.5 border-2 border-[#6594B1] rounded-xs"
                />
                <label
                  htmlFor="footer-terms"
                  className="font-body select-none ms-2 text-sm font-medium text-white"
                >
                  By submitting this form, I agree to the collection and use of my
                  personal data per the Privacy Policy to process my inquiry.
                </label>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="cursor-pointer text-white font-body bg-transparent border-2 border-[#6594B1] px-8 py-2 rounded-full hover:bg-[#111F35] transition duration-300"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Terms and copyright */}
      <section aria-label="Legal">
        <p className="font-body text-white text-sm text-center py-4 md:mt-6">
          &copy; {new Date().getFullYear()} Wildlife Nexus. All rights reserved.
        </p>
        <div className="flex gap-4 justify-center font-body text-white text-sm">
          <a href="#terms" className="hover:underline">
            Terms &amp; Conditions
          </a>
          <a href="#privacy" className="hover:underline">
            Privacy Policy
          </a>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
