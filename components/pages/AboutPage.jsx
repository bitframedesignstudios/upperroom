import PageHeader from "@/components/ui/PageHeader";

const sections = [
  ["Our story", "Share when and how your church began, and the people who helped it grow."],
  ["What we believe", "Summarize your statement of faith in clear, welcoming language."],
  ["Leadership", "Introduce your pastor and ministry leaders, and how to reach them."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us" text="Get to know our church family." />
      <div className="mx-auto max-w-3xl space-y-12 px-6 py-16">
        {sections.map(([title, text]) => (
          <section key={title} className="border-l-4 border-gold pl-6">
            <h2 className="font-display text-3xl font-bold text-royal">{title}</h2>
            <p className="mt-2">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
