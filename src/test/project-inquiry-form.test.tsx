import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectInquiryForm } from "@/components/mizvanta/ProjectInquiryForm";
import { submitProjectInquiryAction } from "@/lib/project-inquiry-action";

vi.mock("@/lib/project-inquiry-action", () => ({
  submitProjectInquiryAction: vi.fn(),
}));

const submitMock = vi.mocked(submitProjectInquiryAction);

function fillInquiryForm() {
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Riley Example" } });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "riley@example.com" },
  });
  fireEvent.change(screen.getByLabelText("What are you looking to build?"), {
    target: { value: "Website design & development" },
  });
  fireEvent.change(screen.getByLabelText("A little about your project"), {
    target: { value: "We need a new website for our growing business." },
  });
}

describe("ProjectInquiryForm", () => {
  beforeEach(() => {
    Object.defineProperty(globalThis.crypto, "randomUUID", {
      configurable: true,
      value: () => "60a8c384-c8c1-4a0f-81bb-561cfabf7ca7",
    });
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));
  });

  afterEach(() => {
    submitMock.mockReset();
    vi.restoreAllMocks();
    Reflect.deleteProperty(globalThis.crypto, "randomUUID");
  });

  it("shows success only after the server confirms the inquiry was saved", async () => {
    let resolveSubmission!: (result: { saved: true; notificationSent: boolean }) => void;
    submitMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSubmission = resolve;
        }),
    );

    render(<ProjectInquiryForm />);
    fillInquiryForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));

    expect(screen.getByText("Sending your inquiry…")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Inquiry received" })).not.toBeInTheDocument();
    expect(submitMock).toHaveBeenCalledTimes(1);

    resolveSubmission({ saved: true, notificationSent: true });

    expect(await screen.findByRole("heading", { name: "Inquiry received" })).toBeInTheDocument();
  });

  it("retains form data and reuses its idempotency key when saving fails", async () => {
    submitMock
      .mockRejectedValueOnce(new Error("storage unavailable"))
      .mockResolvedValue({ saved: true, notificationSent: true });
    render(<ProjectInquiryForm />);
    fillInquiryForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "We couldn't confirm that your inquiry was saved.",
    );
    expect(screen.getByLabelText("Your name")).toHaveValue("Riley Example");
    expect(screen.getByLabelText("Email address")).toHaveValue("riley@example.com");
    expect(screen.getByLabelText("A little about your project")).toHaveValue(
      "We need a new website for our growing business.",
    );
    expect(screen.getByRole("button", { name: /Send inquiry/ })).toBeEnabled();
    expect(screen.queryByRole("heading", { name: "Inquiry received" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Send inquiry/ }));
    expect(await screen.findByRole("heading", { name: "Inquiry received" })).toBeInTheDocument();
    expect(submitMock).toHaveBeenCalledTimes(2);
    expect(submitMock.mock.calls[0]?.[0].data.submissionId).toBe(
      submitMock.mock.calls[1]?.[0].data.submissionId,
    );
  });

  it("disables repeat submission while the server request is pending", async () => {
    let resolveSubmission!: (result: { saved: true; notificationSent: boolean }) => void;
    submitMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSubmission = resolve;
        }),
    );

    render(<ProjectInquiryForm />);
    fillInquiryForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));
    fireEvent.click(screen.getByRole("button", { name: "Sending your inquiry…" }));

    expect(submitMock).toHaveBeenCalledTimes(1);
    resolveSubmission({ saved: true, notificationSent: true });
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "Inquiry received" })).toBeInTheDocument(),
    );
  });

  it("prefills service context and reports missing storage without showing success", async () => {
    submitMock.mockResolvedValue({ saved: false, failure: "storage-not-configured" });
    render(<ProjectInquiryForm initialProjectType="Web application" />);

    expect(screen.getByLabelText("What are you looking to build?")).toHaveValue("Web application");
    fillInquiryForm();
    fireEvent.click(screen.getByRole("button", { name: "Send inquiry" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Inquiry storage is not configured yet.",
    );
    expect(screen.queryByRole("heading", { name: "Inquiry received" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveValue("Riley Example");
  });
});
