import PageHeader from "@/components/ui/PageHeader";

const values = [
  ["Worship", "Honoring God together in song, prayer, and the Word."],
  ["Grow", "Learning and maturing in faith through study and fellowship."],
  ["Serve", "Caring for our neighbors with practical love."],
];

export default function MissionPage() {
  return (
    <>
      <PageHeader title="Our mission" text="To love God, love people, and serve our community." />
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-3">
        {values.map(([title, text]) => (
          <section key={title} className="rounded-t-full border-2 border-gold bg-white px-6 pb-10 pt-20 text-center">
            <h2 className="font-display text-3xl font-bold text-royal">{title}</h2>
            <p className="mt-3">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
