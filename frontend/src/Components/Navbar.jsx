import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMiniBars2 } from "react-icons/hi2";
import { FaXmark } from "react-icons/fa6";

const navLinkClass = ({ isActive }) =>
  isActive
    ? "font-body text-white underline underline-offset-4 text-sm whitespace-nowrap hover:text-[#ECE7D1]"
    : "font-body text-white text-sm whitespace-nowrap hover:text-[#ECE7D1]";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={
          isOpen
            ? "hidden"
            : "relative z-20 opacity-85 bg-[#111F35] w-80 py-3 px-6 rounded-full mx-auto my-10 transition-opacity hover:opacity-100 md:w-3xl md:px-10"
        }
      >
        <div data-testid="navbar" className="flex justify-between items-center gap-4">
          {/* left side nav links */}
          <div
            data-testid="nav-links-left"
            className="hidden lg:flex items-center gap-4"
          >
            <NavLink data-testid="home" to="/" className={navLinkClass}>
              HOME
            </NavLink>
            <NavLink data-testid="wildlife" to="/wildlife" className={navLinkClass}>
              WILDLIFE
            </NavLink>
            <NavLink data-testid="program" to="/programs" className={navLinkClass}>
              PROGRAMS
            </NavLink>
          </div>

          {/* Website name appears in the middle */}
          <NavLink to="/" className="shrink-0">
            <div className="flex flex-col justify-center">
              <span className="font-heading font-semibold text-white text-xl text-center">
                Wildlife Nexus
              </span>
              <span className="font-body font-medium text-white text-xs text-center">
                Protect Wildlife, Preserve Life
              </span>
            </div>
          </NavLink>

          {/* right side nav links */}
          <div
            data-testid="navlinks-right"
            className="hidden lg:flex items-center gap-4"
          >
            <NavLink data-testid="blogs" to="/blogs" className={navLinkClass}>
              BLOGS
            </NavLink>
            <NavLink data-testid="join-our-team" to="/join-our-team" className={navLinkClass}>
              JOIN OUR TEAM
            </NavLink>
            <NavLink data-testid="contact-us" to="/contact-us" className={navLinkClass}>
              CONTACT US
            </NavLink>
          </div>

          {/* For mobile view hamburger button will display */}
          <button
            type="button"
            data-testid="bars-button"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(true)}
            className={
              isOpen ? "hidden" : "block lg:hidden text-white cursor-pointer"
            }
          >
            <HiMiniBars2 size={30} />
          </button>
        </div>
      </nav>

      {/* links for mobile view */}
      {isOpen && (
        <div
          data-testid="mobile-nav"
          className="relative z-20 w-full h-[100vh] bg-[#111F35] py-10 transition duration-300 ease-in-out lg:hidden"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 cursor-pointer text-white hover:text-[#FFC300] transition duration-300 lg:hidden"
          >
            <FaXmark size={30} />
          </button>

          <div className="flex flex-col gap-8 items-center mt-10">
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/"
              onClick={() => setIsOpen(false)}
            >
              HOME
            </Link>
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/wildlife"
              onClick={() => setIsOpen(false)}
            >
              WILDLIFE
            </Link>
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/programs"
              onClick={() => setIsOpen(false)}
            >
              PROGRAMS
            </Link>
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/join-our-team"
              onClick={() => setIsOpen(false)}
            >
              JOIN OUR TEAM
            </Link>
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/blogs"
              onClick={() => setIsOpen(false)}
            >
              BLOGS
            </Link>
            <Link
              className="font-body text-white text-2xl font-medium hover:text-[#ECE7D1]"
              to="/contact-us"
              onClick={() => setIsOpen(false)}
            >
              CONTACT US
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
