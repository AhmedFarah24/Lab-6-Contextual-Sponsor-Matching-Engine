export type Sponsor = {
  id: string;
  name: string;
  approved: boolean;
  active: boolean;
  placement: string;
  zip: string;
  nearbyZips: string[];
  startDate: string;
  endDate: string;
  priority: number;
  url: string;
};

export type Context = {
  zip: string;
  placement: string;
  date: string;
};

export function selectSponsor(
  context: Context,
  candidates: Sponsor[]
): Sponsor | null {
  const eligible = candidates.filter(sponsor =>
    sponsor.approved &&
    sponsor.active &&
    sponsor.placement === context.placement &&
    context.date >= sponsor.startDate &&
    context.date <= sponsor.endDate &&
    (
      sponsor.zip === context.zip ||
      sponsor.nearbyZips.includes(context.zip)
    )
  );

  eligible.sort((a, b) =>
    Number(b.zip === context.zip) -
    Number(a.zip === context.zip) ||
    b.priority - a.priority ||
    a.id.localeCompare(b.id)
  );

  return eligible[0] ?? null;
}
