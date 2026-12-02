import "server-only";

const keys = [
  "businessName",
  "representativeName",
  "businessRegistrationNumber",
  "businessAddress",
  "mailOrderRegistration",
  "businessPhone",
  "supportEmail",
] as const;
type BusinessIdentity = Record<(typeof keys)[number], string>;

function readBusinessIdentity(value: string | undefined): BusinessIdentity | null {
  if (!value || value.length > 4096) return null;

  try {
    const raw: unknown = JSON.parse(value);
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const source = raw as Record<string, unknown>;
    const fields = Object.fromEntries(
      keys.map((key) => [key, typeof source[key] === "string" ? source[key].trim().slice(0, 300) : ""]),
    ) as BusinessIdentity;

    if (
      !fields.businessName ||
      !fields.representativeName ||
      !fields.businessAddress ||
      !/^\d{3}-\d{2}-\d{5}$/.test(fields.businessRegistrationNumber) ||
      !/^0(?:2|[3-6][1-5]|70)-\d{3,4}-\d{4}$/.test(fields.businessPhone)
    )
      return null;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.supportEmail)) fields.supportEmail = "";
    return fields;
  } catch {
    return null;
  }
}

// A server-only configuration value, never a NEXT_PUBLIC_ variable.
export const businessIdentity = readBusinessIdentity(process.env.SITE_BUSINESS_IDENTITY);
