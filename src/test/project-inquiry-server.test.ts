import { afterEach, describe, expect, it, vi } from "vitest";
import { projectInquirySchema } from "@/lib/project-inquiry-schema";
import { submitProjectInquiry } from "@/lib/project-inquiry-server";

const inquiry = {
  submissionId: "60a8c384-c8c1-4a0f-81bb-561cfabf7ca7",
  name: "Riley Example",
  email: "riley@example.com",
  projectType: "Website design & development",
  message: "We need a new website for our growing business.",
  website: "",
} as const;

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function inquiryRow(notificationStatus: "pending" | "sending" | "sent" | "failed") {
  return {
    submission_id: inquiry.submissionId,
    notification_status: notificationStatus,
    name: inquiry.name,
    email: inquiry.email,
    project_type: inquiry.projectType,
    message: inquiry.message,
  };
}

describe("project inquiry submission", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("validates the honeypot and inquiry fields", () => {
    expect(projectInquirySchema.safeParse(inquiry).success).toBe(true);
    expect(projectInquirySchema.safeParse({ ...inquiry, website: "spam" }).success).toBe(false);
    expect(projectInquirySchema.safeParse({ ...inquiry, message: "Hi" }).success).toBe(false);
  });

  it("persists before sending and marks the notification delivered", async () => {
    vi.stubEnv("SUPABASE_URL", "https://studio.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "server-db-key");
    vi.stubEnv("RESEND_API_KEY", "server-mail-key");
    vi.stubEnv("RESEND_FROM_EMAIL", "Mizvanta <inquiries@example.com>");

    const calls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        const method = init?.method ?? "GET";
        calls.push(`${method} ${url}`);
        if (method === "POST" && url.includes("/rest/v1/")) {
          expect(JSON.parse(String(init?.body))).toMatchObject({
            submission_id: inquiry.submissionId,
            email: inquiry.email,
          });
          return jsonResponse([inquiryRow("pending")], 201);
        }
        if (method === "PATCH" && url.includes("notification_status=in.")) {
          return jsonResponse([inquiryRow("sending")]);
        }
        if (url === "https://api.resend.com/emails") {
          expect(JSON.parse(String(init?.body))).toMatchObject({
            to: ["mizvantatech@gmail.com"],
            reply_to: inquiry.email,
          });
          return jsonResponse({ id: "email-1" });
        }
        if (method === "PATCH") return new Response(null, { status: 204 });
        throw new Error(`Unexpected request: ${method} ${url}`);
      }),
    );

    await expect(submitProjectInquiry(inquiry)).resolves.toEqual({
      saved: true,
      notificationSent: true,
    });
    expect(calls.map((call) => call.split(" ")[0])).toEqual(["POST", "PATCH", "POST", "PATCH"]);
    expect(calls[0]).toContain("on_conflict=submission_id");
    expect(calls[2]).toBe("POST https://api.resend.com/emails");
  });

  it("retains a saved inquiry and reports delayed notification when Resend fails", async () => {
    vi.stubEnv("SUPABASE_URL", "https://studio.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "server-db-key");
    vi.stubEnv("RESEND_API_KEY", "server-mail-key");
    vi.stubEnv("RESEND_FROM_EMAIL", "Mizvanta <inquiries@example.com>");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        const method = init?.method ?? "GET";
        if (method === "POST" && url.includes("/rest/v1/")) {
          return jsonResponse([inquiryRow("pending")], 201);
        }
        if (method === "PATCH" && url.includes("notification_status=in.")) {
          return jsonResponse([inquiryRow("sending")]);
        }
        if (url === "https://api.resend.com/emails")
          return new Response("unavailable", { status: 503 });
        if (method === "PATCH") {
          expect(JSON.parse(String(init?.body))).toMatchObject({ notification_status: "failed" });
          return new Response(null, { status: 204 });
        }
        throw new Error(`Unexpected request: ${method} ${url}`);
      }),
    );

    await expect(submitProjectInquiry(inquiry)).resolves.toEqual({
      saved: true,
      notificationSent: false,
    });
  });

  it("does not resend an already-notified idempotent submission", async () => {
    vi.stubEnv("SUPABASE_URL", "https://studio.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "server-db-key");
    const fetchMock = vi.fn(async () => jsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);
    fetchMock
      .mockResolvedValueOnce(jsonResponse([]))
      .mockResolvedValueOnce(jsonResponse([inquiryRow("sent")]));

    await expect(submitProjectInquiry(inquiry)).resolves.toEqual({
      saved: true,
      notificationSent: true,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not send email when the database cannot save the inquiry", async () => {
    vi.stubEnv("SUPABASE_URL", "https://studio.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "server-db-key");
    const fetchMock = vi.fn(async () => new Response("database unavailable", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitProjectInquiry(inquiry)).rejects.toThrow("We couldn't save your inquiry.");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns a distinct storage configuration failure without attempting external requests", async () => {
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitProjectInquiry(inquiry)).resolves.toEqual({
      saved: false,
      failure: "storage-not-configured",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
