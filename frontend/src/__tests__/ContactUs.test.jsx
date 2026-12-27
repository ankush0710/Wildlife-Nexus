import React from "react";
import ContactUs from "../Pages/ContactUs";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ToastContainer } from "react-toastify";

describe("ContactUs form", () => {
  it("renders all required input fields", () => {
    render(<ContactUs />);
    expect(screen.getByTestId("firstName")).toBeInTheDocument();
    expect(screen.getByTestId("lastName")).toBeInTheDocument();
    expect(screen.getByTestId("email")).toBeInTheDocument();
    expect(screen.getByTestId("contactNumber")).toBeInTheDocument();
    expect(screen.getByTestId("message")).toBeInTheDocument();
  });

  it("keeps submit button disabled initially", () => {
    render(<ContactUs />);
    expect(screen.getByTestId("button")).toBeDisabled();
  });

  it("submits valid form without crashing and shows toast", async () => {
    render(
      <>
        <ToastContainer />
        <ContactUs />
      </>,
    );

    fireEvent.change(screen.getByTestId("firstName"), {
      target: { value: "Asha" },
    });
    fireEvent.change(screen.getByTestId("lastName"), {
      target: { value: "Rao" },
    });
    fireEvent.change(screen.getByTestId("email"), {
      target: { value: "asha@example.com" },
    });
    fireEvent.change(screen.getByTestId("contactNumber"), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByTestId("message"), {
      target: { value: "Interested in volunteering." },
    });
    fireEvent.click(screen.getByTestId("default-checkbox"));

    const btn = screen.getByTestId("button");
    await waitFor(() => expect(btn).not.toBeDisabled());
    fireEvent.click(btn);

    const successMsg = await screen.findByText(/Form submitted successfully/i);
    expect(successMsg).toBeInTheDocument();
  });
});
