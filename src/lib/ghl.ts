import { site } from "@/config/site";

const GHL_API_BASE = "https://services.leadconnectorhq.com";
const GHL_API_VERSION = "2021-07-28";
const GHL_USER_AGENT = "CapitolGenerators/1.0 (+https://capitolgenerators.com)";

export type GhlLead = {
  source: string;
  mode: string;
  leadType: string;
  page: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  postalCode: string;
  squareFootage: string;
  fuel: string;
  timeline: string;
  comments: string;
  tags: string[];
  attribution: Record<string, string>;
};

type GhlLocation = {
  id?: string;
  name?: string;
  website?: string;
};

class GhlRequestError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "GhlRequestError";
    this.status = status;
  }
}

let cachedLocationId = "";

export function hasGhlPrivateIntegration() {
  return Boolean(readToken());
}

function readToken() {
  return (process.env.GHL_PRIVATE_INTEGRATION_TOKEN ?? "").trim();
}

function readConfiguredLocationId() {
  return (process.env.GHL_LOCATION_ID ?? "").trim();
}

function toE164(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  if (phone.trim().startsWith("+") && digits.length >= 10) return `+${digits}`;
  return phone.trim();
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function errorMessageFromBody(body: unknown) {
  const record = asRecord(body);
  if (!record) return "HighLevel request failed.";
  const message = record.message;
  if (typeof message === "string" && message.trim()) return message.trim();
  if (Array.isArray(message) && message.every((item) => typeof item === "string")) {
    return message.join("; ");
  }
  if (typeof record.error === "string" && record.error.trim()) return record.error.trim();
  return "HighLevel request failed.";
}

async function ghlFetch(method: string, path: string, body?: unknown) {
  const token = readToken();
  if (!token) {
    throw new GhlRequestError(500, "GoHighLevel Private Integration is not configured.");
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    Version: GHL_API_VERSION,
    Accept: "application/json",
    "User-Agent": GHL_USER_AGENT,
  };
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(`${GHL_API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  const text = await response.text();
  let parsed: unknown;
  if (text) {
    try {
      parsed = JSON.parse(text) as unknown;
    } catch {
      parsed = undefined;
    }
  }

  if (!response.ok) {
    throw new GhlRequestError(response.status, errorMessageFromBody(parsed));
  }

  return parsed;
}

function pickLocationId(locations: GhlLocation[]) {
  const usable = locations.filter((location) => typeof location.id === "string" && location.id.trim());
  if (usable.length === 1) return usable[0].id as string;

  const byName = usable.filter((location) => {
    const name = (location.name ?? "").toLowerCase();
    return name.includes("capitol generator") || name.includes("capital generator");
  });
  if (byName.length === 1) return byName[0].id as string;

  const byWebsite = usable.filter((location) =>
    (location.website ?? "").toLowerCase().includes("capitolgenerators.com"),
  );
  if (byWebsite.length === 1) return byWebsite[0].id as string;

  return "";
}

async function searchLocationId() {
  const found: GhlLocation[] = [];
  const limit = 20;
  for (let skip = 0; skip < 200; skip += limit) {
    const payload = await ghlFetch("GET", `/locations/search?limit=${limit}&skip=${skip}`);
    const record = asRecord(payload);
    const page = Array.isArray(record?.locations) ? (record.locations as GhlLocation[]) : [];
    found.push(...page);
    if (page.length < limit) break;
  }

  const locationId = pickLocationId(found);
  if (!locationId) {
    throw new GhlRequestError(
      502,
      found.length === 0
        ? "HighLevel returned no locations for this Private Integration."
        : "Multiple HighLevel locations were found. Set GHL_LOCATION_ID to the sub-account that should receive website leads.",
    );
  }
  return locationId;
}

export async function resolveGhlLocationId() {
  const configured = readConfiguredLocationId();
  if (configured) return configured;
  if (cachedLocationId) return cachedLocationId;

  try {
    cachedLocationId = await searchLocationId();
    return cachedLocationId;
  } catch (error) {
    if (error instanceof GhlRequestError && error.status === 401) {
      throw new GhlRequestError(
        502,
        "HighLevel location search is not authorized. Set GHL_LOCATION_ID or grant locations.readonly on the Private Integration.",
      );
    }
    throw error;
  }
}

function contactIdFromUpsert(payload: unknown) {
  const record = asRecord(payload);
  const contact = asRecord(record?.contact) ?? record;
  const id = contact?.id ?? contact?.contactId;
  return typeof id === "string" ? id : "";
}

function noteBody(lead: GhlLead) {
  const attribution = Object.entries(lead.attribution)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  return [
    "Website consultation request",
    `Company: ${site.name}`,
    `Lead type: ${lead.leadType || "interest"}`,
    `Page: ${lead.page || "(not provided)"}`,
    `Name: ${lead.firstName} ${lead.lastName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `ZIP: ${lead.postalCode}`,
    lead.squareFootage ? `Square footage: ${lead.squareFootage}` : "",
    lead.fuel ? `Fuel: ${lead.fuel}` : "",
    lead.timeline ? `Timeline: ${lead.timeline}` : "",
    lead.comments ? `Notes: ${lead.comments}` : "",
    attribution ? `Attribution:\n${attribution}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function addContactTags(contactId: string, tags: string[]) {
  const unique = [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))];
  if (!unique.length) return;
  try {
    await ghlFetch("POST", `/contacts/${encodeURIComponent(contactId)}/tags`, { tags: unique });
  } catch {
    // Contact already exists in HighLevel; tags are optional.
  }
}

async function createContactNote(contactId: string, lead: GhlLead) {
  try {
    await ghlFetch("POST", `/contacts/${encodeURIComponent(contactId)}/notes`, {
      title: "Website consultation request",
      body: noteBody(lead),
    });
  } catch {
    // Contact already exists in HighLevel; the note is a follow-up convenience.
  }
}

async function createFollowUpOpportunity(locationId: string, contactId: string, lead: GhlLead) {
  try {
    const payload = await ghlFetch(
      "GET",
      `/opportunities/pipelines?locationId=${encodeURIComponent(locationId)}`,
    );
    const record = asRecord(payload);
    const pipelines = Array.isArray(record?.pipelines) ? record.pipelines : [];
    const pipeline = asRecord(pipelines[0]);
    const pipelineId = typeof pipeline?.id === "string" ? pipeline.id : "";
    if (!pipeline || !pipelineId) return;

    const stages = Array.isArray(pipeline.stages) ? pipeline.stages : [];
    const firstStage = asRecord(stages[0]);
    const pipelineStageId = typeof firstStage?.id === "string" ? firstStage.id : "";

    await ghlFetch("POST", "/opportunities/", {
      pipelineId,
      locationId,
      contactId,
      status: "open",
      name: `${lead.firstName} ${lead.lastName} — generator quote`.slice(0, 255),
      ...(pipelineStageId ? { pipelineStageId } : {}),
    });
  } catch {
    // Opportunity scopes or pipelines may be missing; the contact + note still capture the lead.
  }
}

export async function upsertLeadToGhl(lead: GhlLead) {
  const locationId = await resolveGhlLocationId();
  const upserted = await ghlFetch("POST", "/contacts/upsert", {
    locationId,
    firstName: lead.firstName,
    lastName: lead.lastName,
    name: `${lead.firstName} ${lead.lastName}`.trim(),
    email: lead.email,
    phone: toE164(lead.phone),
    postalCode: lead.postalCode,
    country: "US",
    source: lead.source,
  });

  const contactId = contactIdFromUpsert(upserted);
  if (!contactId) {
    throw new GhlRequestError(502, "HighLevel upsert did not return a contact id.");
  }

  await addContactTags(contactId, lead.tags);
  await createFollowUpOpportunity(locationId, contactId, lead);
  await createContactNote(contactId, lead);
}
