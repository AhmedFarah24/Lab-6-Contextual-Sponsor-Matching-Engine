import { describe, it, expect } from "vitest";
import { selectSponsor } from "../src/lib/sponsor-matching";
import { sponsors } from "../src/lib/sponsors";

const context = {
  zip: "90501",
  placement: "listing",
  date: "2026-12-03"
};

describe("Sponsor Matching Engine", () => {
  it("Exact ZIP match", () => {
    expect(selectSponsor(context, sponsors)?.id).toBe("1");
  });

  it("Nearby ZIP match", () => {
    expect(selectSponsor(
      { ...context, zip: "90505" }, sponsors
    )?.id).toBe("2");
  });

  it("Rejects inactive sponsor", () => {
    expect(selectSponsor(context, [sponsors[2]])).toBeNull();
  });

  it("Rejects expired campaign", () => {
    expect(selectSponsor(
      { ...context, date: "2028-01-01" }, sponsors
    )).toBeNull();
  });

  it("Handles ties consistently", () => {
    const tie = { ...sponsors[0], id: "9" };
    expect(selectSponsor(
      context, [tie, sponsors[0]]
    )?.id).toBe("1");
  });

  it("No matching sponsor", () => {
    expect(selectSponsor(
      { ...context, zip: "90012" }, sponsors
    )).toBeNull();
  });

  it("Rejects unapproved sponsor", () => {
    expect(selectSponsor(context, [
      { ...sponsors[0], approved: false }
    ])).toBeNull();
  });

  it("Handles empty data", () => {
    expect(selectSponsor(context, [])).toBeNull();
  });
});

describe("AI Recommended Edge Cases", () => {
  it("Accepts campaign start date", () => {
    expect(selectSponsor(
      { ...context, date: "2026-01-01" }, sponsors
    )?.id).toBe("1");
  });

  it("Accepts campaign end date", () => {
    expect(selectSponsor(
      { ...context, date: "2027-12-31" }, sponsors
    )?.id).toBe("1");
  });

  it("Rejects incorrect placement", () => {
    expect(selectSponsor(
      { ...context, placement: "sidebar" }, sponsors
    )).toBeNull();
  });

  it("Exact ZIP beats higher priority nearby sponsor", () => {
    const nearby = {
      ...sponsors[0],
      id: "10",
      zip: "90502",
      nearbyZips: ["90501"],
      priority: 100
    };

    expect(selectSponsor(
      context, [nearby, sponsors[0]]
    )?.id).toBe("1");
  });
});
