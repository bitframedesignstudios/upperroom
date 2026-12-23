export default function PageHeader({ title, text }) {
  return (
    <div className="bg-royal px-6 py-20 text-center text-white">
      <h1 className="font-display text-5xl font-bold text-halo md:text-6xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-xl">{text}</p>
    </div>
  );
}
