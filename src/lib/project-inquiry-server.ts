import type { ProjectInquiryInput } from "./project-inquiry-schema";

type InquiryRow = {
  submission_id: string;
  notification_status: "pending" | "sending" | "sent" | "failed";
  name: string;
  email: string;
  project_type: string;
  message: string;
};

export type ProjectInquiryResult =
  { saved: true; notificationSent: boolean } | { saved: false; failure: "storage-not-configured" };

type ServerConfig = {
  supabaseUrl: string;
  supabaseKey: string;
  resendApiKey: string | undefined;
  resendFromEmail: string | undefined;
};

const inquiryTable = "project_inquiries";
const notificationStatuses = new Set(["pending", "sending", "sent", "failed"]);

function getServerConfig(): ServerConfig | undefined {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, RESEND_FROM_EMAIL } =
    process.env;

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return undefined;
  }

  let supabaseUrl: URL;
  try {
    supabaseUrl = new URL(SUPABASE_URL);
  } catch {
    return undefined;
  }
  if (supabaseUrl.protocol !== "https:" && supabaseUrl.hostname !== "localhost") {
    return undefined;
  }

  return {
    supabaseUrl: supabaseUrl.origin,
    supabaseKey: SUPABASE_SERVICE_ROLE_KEY,
    resendApiKey: RESEND_API_KEY,
    resendFromEmail: RESEND_FROM_EMAIL,
  };
}

function supabaseHeaders(key: string) {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

function isInquiryRow(value: unknown, expectedSubmissionId?: string): value is InquiryRow {
  if (value === null || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row["submission_id"] === "string" &&
    typeof row["notification_status"] === "string" &&
    notificationStatuses.has(row["notification_status"]) &&
    typeof row["name"] === "string" &&
    typeof row["email"] === "string" &&
    typeof row["project_type"] === "string" &&
    typeof row["message"] === "string" &&
    (expectedSubmissionId === undefined || row["submission_id"] === expectedSubmissionId)
  );
}

async function findInquiry(
  supabaseUrl: string,
  key: string,
  submissionId: string,
): Promise<InquiryRow> {
  const url = new URL(`/rest/v1/${inquiryTable}`, supabaseUrl);
  url.searchParams.set("submission_id", `eq.${submissionId}`);
  url.searchParams.set(
    "select",
    "submission_id,notification_status,name,email,project_type,message",
  );
  url.searchParams.set("limit", "1");

  const response = await fetch(url, { headers: supabaseHeaders(key) });
  if (!response.ok) throw new Error("Inquiry storage could not confirm the submission.");

  const rows: unknown = await response.json();
  if (!Array.isArray(rows) || !isInquiryRow(rows[0], submissionId)) {
    throw new Error("Inquiry storage could not confirm the submission.");
  }
  return rows[0];
}

async function updateNotificationStatus(
  supabaseUrl: string,
  key: string,
  submissionId: string,
  status: InquiryRow["notification_status"],
): Promise<void> {
  const url = new URL(`/rest/v1/${inquiryTable}`, supabaseUrl);
  url.searchParams.set("submission_id", `eq.${submissionId}`);
  const response = await fetch(url, {
    method: "PATCH",
    headers: { ...supabaseHeaders(key), Prefer: "return=minimal" },
    body: JSON.stringify({
      notification_status: status,
      notification_updated_at: new Date().toISOString(),
    }),
  });
  if (!response.ok) throw new Error("Inquiry notification status could not be updated.");
}

async function sendInquiryNotification(
  apiKey: string,
  fromEmail: string,
  inquiry: InquiryRow,
): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: ["mizvantatech@gmail.com"],
      subject: "New project inquiry - Mizvanta Tech",
      text: [
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Project type: ${inquiry.project_type}`,
        "",
        inquiry.message,
      ].join("\n"),
      reply_to: inquiry.email,
    }),
  });
  if (!response.ok) throw new Error("Inquiry notification could not be delivered.");
}

export async function submitProjectInquiry(
  inquiry: ProjectInquiryInput,
): Promise<ProjectInquiryResult> {
  const config = getServerConfig();
  if (!config) return { saved: false, failure: "storage-not-configured" };
  const { supabaseUrl, supabaseKey, resendApiKey, resendFromEmail } = config;
  const tableUrl = new URL(`/rest/v1/${inquiryTable}`, supabaseUrl);
  tableUrl.searchParams.set("on_conflict", "submission_id");

  const insertResponse = await fetch(tableUrl, {
    method: "POST",
    headers: {
      ...supabaseHeaders(supabaseKey),
      Prefer: "resolution=ignore-duplicates,return=representation",
    },
    body: JSON.stringify({
      submission_id: inquiry.submissionId,
      name: inquiry.name,
      email: inquiry.email,
      project_type: inquiry.projectType,
      message: inquiry.message,
      notification_status: "pending",
      notification_updated_at: new Date().toISOString(),
    }),
  });
  if (!insertResponse.ok) throw new Error("We couldn't save your inquiry. Please try again.");

  const inserted: unknown = await insertResponse.json();
  let row: InquiryRow;
  if (Array.isArray(inserted) && isInquiryRow(inserted[0], inquiry.submissionId)) {
    row = inserted[0];
  } else {
    row = await findInquiry(supabaseUrl, supabaseKey, inquiry.submissionId);
  }

  if (row.notification_status === "sent" || row.notification_status === "sending") {
    return { saved: true, notificationSent: row.notification_status === "sent" };
  }

  const claimUrl = new URL(`/rest/v1/${inquiryTable}`, supabaseUrl);
  claimUrl.searchParams.set("submission_id", `eq.${inquiry.submissionId}`);
  claimUrl.searchParams.set("notification_status", "in.(pending,failed)");
  const claimResponse = await fetch(claimUrl, {
    method: "PATCH",
    headers: {
      ...supabaseHeaders(supabaseKey),
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      notification_status: "sending",
      notification_updated_at: new Date().toISOString(),
    }),
  });
  if (!claimResponse.ok) {
    console.error("Inquiry saved, but notification could not be claimed.");
    return { saved: true, notificationSent: false };
  }

  const claimed: unknown = await claimResponse.json();
  if (!Array.isArray(claimed) || !isInquiryRow(claimed[0])) {
    return { saved: true, notificationSent: false };
  }

  let notificationSent = false;
  try {
    if (!resendApiKey || !resendFromEmail) {
      throw new Error("Inquiry notification is not configured.");
    }
    await sendInquiryNotification(resendApiKey, resendFromEmail, row);
    notificationSent = true;
  } catch (error) {
    console.error("Inquiry saved, but email notification failed.", error);
  }

  try {
    await updateNotificationStatus(
      supabaseUrl,
      supabaseKey,
      inquiry.submissionId,
      notificationSent ? "sent" : "failed",
    );
  } catch (error) {
    console.error("Inquiry saved, but notification status could not be updated.", error);
  }

  return { saved: true, notificationSent };
}
