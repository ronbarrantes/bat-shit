// Human-readable names for the field values in content.config.ts.
export const LABELS: Record<string, Record<string, string>> = {
  kind: {
    "brand-new": "Brand new",
    "proven-new-angle": "Proven, new angle",
    "boring-but-proven": "Boring but proven",
    emerging: "Emerging",
    "bat-shit-crazy": "Bat-shit crazy",
  },
  form: {
    software: "Software",
    service: "Service",
    physical: "Physical / operations",
    marketplace: "Marketplace",
    content: "Content",
    hybrid: "Hybrid",
  },
  whoPays: {
    consumers: "Consumers",
    "small-businesses": "Small businesses",
    enterprise: "Enterprise",
    "wealthy-individuals": "Wealthy individuals",
    "government-nonprofit": "Government / nonprofits",
  },
  teamSize: { solo: "Solo", "small-team": "Small team", "big-team": "Big team" },
  coding: { none: "No coding", some: "Some coding", "a-lot": "Lots of coding" },
  startupCost: {
    "under-1k": "Under $1k",
    "1k-10k": "$1k–$10k",
    "10k-100k": "$10k–$100k",
    "over-100k": "Over $100k",
  },
  timeCommitment: {
    "nights-weekends": "Nights & weekends",
    "part-time": "Part time",
    "full-time": "Full time",
  },
  timeToFirstDollar: { weeks: "Weeks", months: "Months", "year-plus": "A year or more" },
};

export const label = (field: string, value: string) => LABELS[field]?.[value] ?? value;
