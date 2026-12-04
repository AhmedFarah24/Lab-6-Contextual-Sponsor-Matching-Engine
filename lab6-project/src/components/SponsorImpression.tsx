"use client";

import { useEffect } from "react";

export default function SponsorImpression({
  sponsorId,
  zip
}: {
  sponsorId: string;
  zip: string;
}) {
  useEffect(() => {
    console.log("Sponsor Impression", {
      sponsorId,
      placement: "listing",
      timestamp: new Date().toISOString(),
      pageContext: { zip }
    });
  }, [sponsorId, zip]);

  return null;
}
