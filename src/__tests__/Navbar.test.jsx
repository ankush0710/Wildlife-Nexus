import React from "react";
import Navbar from "../Components/Navbar";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter as Router } from "react-router-dom";

const renderWithRouter = (component) => render(<Router>{component}</Router>);

describe("Navbar routes", () => {
  it("renders all desktop navigation links", () => {
    renderWithRouter(<Navbar />);
    const navbar = screen.getByTestId("navbar");

    expect(navbar).toContainElement(screen.getByTestId("home"));
    expect(navbar).toContainElement(screen.getByTestId("wildlife"));
    expect(navbar).toContainElement(screen.getByTestId("program"));
    expect(navbar).toContainElement(screen.getByTestId("blogs"));
    expect(navbar).toContainElement(screen.getByTestId("join-our-team"));
    expect(navbar).toContainElement(screen.getByTestId("contact-us"));
  });

  it("opens mobile nav when hamburger button is clicked", () => {
    renderWithRouter(<Navbar />);
    fireEvent.click(screen.getByTestId("bars-button"));
    expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();
  });
});
