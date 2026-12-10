import type { Credential, CredentialStatus } from "@/types";

const monthIndex = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

/** Expiry month is treated as valid through the end of that month. */
export function credentialStatus(c: Credential, now = new Date()): CredentialStatus {
  if (!c.expires) return "no-expiry";
  const nowIdx = now.getFullYear() * 12 + now.getMonth();
  const left = monthIndex(c.expires) - nowIdx;
  if (left < 0) return "expired";
  if (left <= 6) return "expiring";
  return "active";
}

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export const statusLabel: Record<CredentialStatus, string> = {
  active: "Active",
  expiring: "Expiring soon",
  expired: "Expired",
  "no-expiry": "Completed",
};
