import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "../../../lib/supabase";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  const today = new Date().toISOString().slice(0, 10);

  const { data: sponsor, error } = await getSupabase()
    .from("sponsors")
    .select("id,url")
    .eq("id", id ?? "")
    .eq("approved", true)
    .eq("active", true)
    .lte("start_date", today)
    .gte("end_date", today)
    .maybeSingle();

  if (error || !sponsor) {
    return new NextResponse("Sponsor not approved", {
      status: 403
    });
  }

  try {
    const url = new URL(sponsor.url);

    if (
      url.protocol !== "https:" ||
      url.hostname !== "example.com" ||
      url.username ||
      url.password ||
      url.port
    ) {
      return new NextResponse("Unsafe destination", {
        status: 400
      });
    }

    return NextResponse.redirect(url);
  } catch {
    return new NextResponse("Invalid URL", {
      status: 400
    });
  }
}
