import { getSupabase } from "./supabase";
import type { Sponsor, Context } from "./sponsor-matching";

export async function getSponsors(
  context: Context
): Promise<Sponsor[]> {
  if (!/^[0-9]{5}$/.test(context.zip)) return [];

  const supabase = getSupabase();

  const { data, error } = await supabase
    .from("sponsors")
    .select("id,name,approved,active,placement,zip,nearby_zips,start_date,end_date,priority,url")
    .eq("approved", true)
    .eq("active", true)
    .eq("placement", context.placement)
    .lte("start_date", context.date)
    .gte("end_date", context.date)
    .or(`zip.eq.${context.zip},nearby_zips.cs.{${context.zip}}`);

  if (error) {
    throw new Error("Unable to retrieve sponsors");
  }

  return (data ?? []).map(s => ({
    id: s.id,
    name: s.name,
    approved: s.approved,
    active: s.active,
    placement: s.placement,
    zip: s.zip,
    nearbyZips: s.nearby_zips ?? [],
    startDate: s.start_date,
    endDate: s.end_date,
    priority: s.priority,
    url: s.url
  }));
}
