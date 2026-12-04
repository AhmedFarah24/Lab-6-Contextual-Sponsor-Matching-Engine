import type { Sponsor } from "./sponsor-matching";

export const sponsors: Sponsor[] = [
  {
    id: "1",
    name: "Torrance Coffee Shop",
    approved: true,
    active: true,
    placement: "listing",
    zip: "90501",
    nearbyZips: ["90502", "90503"],
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    priority: 10,
    url: "https://example.com/coffee"
  },
  {
    id: "2",
    name: "South Bay Fitness",
    approved: true,
    active: true,
    placement: "listing",
    zip: "90504",
    nearbyZips: ["90505"],
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    priority: 8,
    url: "https://example.com/fitness"
  },
  {
    id: "3",
    name: "Local Home Services",
    approved: true,
    active: false,
    placement: "listing",
    zip: "90501",
    nearbyZips: [],
    startDate: "2026-01-01",
    endDate: "2027-12-31",
    priority: 20,
    url: "https://example.com/services"
  }
];
