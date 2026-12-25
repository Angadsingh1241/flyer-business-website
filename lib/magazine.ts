export const magazine = {
  name: "Hamilton Local",
  circulation: 5000,
  samplePdf: "/magazine/sample-issue.pdf",
  rateCardPdf: "/magazine/advertiser-rate-card.pdf",
  packages: [
    { id: "business-card", label: "Business card", single: 99, four: 349, fraction: "business", description: "A compact introduction for your local business." },
    { id: "quarter-page", label: "Quarter page", single: 179, four: 599, fraction: "quarter", description: "Room for a clear offer and contact details." },
    { id: "half-page", label: "Half page", single: 299, four: 999, fraction: "half", description: "Stand out with a larger promotion or seasonal offer." },
    { id: "full-page", label: "Full page", single: 499, four: 1699, fraction: "full", description: "An entire magazine page dedicated to your brand." },
  ],
  premium: [
    { id: "front-cover", label: "Front cover sponsor", single: 699 },
    { id: "back-cover", label: "Back cover", single: 599 },
    { id: "inside-front", label: "Inside front cover", single: 549 },
    { id: "inside-back", label: "Inside back cover", single: 549 },
  ],
  pages: [
    "Front cover", "Dining sponsor", "Food and drink", "Home services",
    "Automotive", "Local shopping and wellness", "Home and community", "Back cover",
  ],
} as const;

export function cad(value: number) {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(value);
}
