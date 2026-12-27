import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faInstagram,
  faFacebook,
  faTwitter,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import {
  faCheck,
  faAngleDown,
  faArrowDown,
  faArrowRight,
  faArrowLeft,
  faQuoteLeft,
  faQuoteRight,
  faAngleRight,
  faAngleLeft,
  faHandPointLeft,
  faCheckDouble,
} from "@fortawesome/free-solid-svg-icons";
import Layout from "./Pages/Layout";
import PageLoader from "./Components/PageLoader";

const Dashboard = lazy(() => import("./Pages/Dashboard"));
const Wildlife = lazy(() => import("./Pages/Wildlife"));
const JoinTeam = lazy(() => import("./Pages/JoinTeam"));
const ContactUs = lazy(() => import("./Pages/ContactUs"));
const Program = lazy(() => import("./Pages/Program"));
const ProgramDetails = lazy(() => import("./Pages/ProgramDetails"));
const Blog = lazy(() => import("./Pages/Blog"));
const NotFound = lazy(() => import("./Pages/NotFound"));

library.add(
  faInstagram,
  faFacebook,
  faTwitter,
  faLinkedin,
  faCheck,
  faAngleDown,
  faArrowDown,
  faArrowRight,
  faArrowLeft,
  faQuoteLeft,
  faQuoteRight,
  faAngleRight,
  faAngleLeft,
  faHandPointLeft,
  faCheckDouble,
);

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/Home" element={<Navigate to="/" replace />} />
            <Route path="/wildlife" element={<Wildlife />} />
            <Route path="/Wildlife" element={<Navigate to="/wildlife" replace />} />
            <Route path="/programs" element={<Program />} />
            <Route path="/Program" element={<Navigate to="/programs" replace />} />
            <Route path="/programs/:id" element={<ProgramDetails />} />
            <Route path="/Program/:id" element={<ProgramDetails />} />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/blog" element={<Navigate to="/blogs" replace />} />
            <Route path="/join-our-team" element={<JoinTeam />} />
            <Route path="/contact-us" element={<ContactUs />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
