import SponsorImpression from "../components/SponsorImpression";
import { selectSponsor } from "../lib/sponsor-matching";
import { getSponsors } from "../lib/get-sponsors";

export const dynamic = "force-dynamic";

export default async function Home() {
  const properties = [
    { name: "Modern Torrance Home", zip: "90501", price: "$750,000" },
    { name: "South Bay Apartment", zip: "90505", price: "$450,000" },
    { name: "Downtown Luxury Condo", zip: "90012", price: "$620,000" }
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <h1 className="text-4xl font-bold mb-2">
        Neighborhood Listings
      </h1>

      <p className="text-gray-600 mb-8">
        Lab 6 - Contextual Sponsor Matching Engine
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {await Promise.all(properties.map(async property => {
          const sponsor = selectSponsor(
            {
              zip: property.zip,
              placement: "listing",
              date: new Date().toISOString().slice(0, 10)
            },
            await getSponsors({
              zip: property.zip,
              placement: "listing",
              date: new Date().toISOString().slice(0, 10)
            })
          );

          return (
            <article key={property.zip}
              className="bg-white rounded-xl shadow p-6">

              <h2 className="text-xl font-bold">
                {property.name}
              </h2>

              <p>ZIP Code: {property.zip}</p>
              <p className="text-2xl font-bold my-4">
                {property.price}
              </p>

              <aside className="bg-blue-50 rounded-lg p-4">
                {sponsor ? (
                  <>
                    <p className="text-xs font-bold text-blue-700">
                      Sponsored
                    </p>
                    <h3 className="font-bold">{sponsor.name}</h3>
                    <p>Your local neighborhood partner.</p>
    <SponsorImpression sponsorId={sponsor.id} zip={property.zip} />
    <a href={`/api/sponsor-click?id=${sponsor.id}`}
       className="text-blue-700 underline">
      Visit Sponsor
    </a>
                  </>
                ) : (
                  <>
                    <h3 className="font-bold">Community Message</h3>
                    <p>Support your local neighborhood.</p>
                  </>
                )}
              </aside>
            </article>
          );
        }))}
      </div>
    </main>
  );
}
