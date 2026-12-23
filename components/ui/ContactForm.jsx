"use client";
import { church } from "@/lib/site";

const field = "mt-1 w-full border-2 border-royal/30 bg-white p-3 focus:border-royal";

export default function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${church.email}?subject=Website message&body=${encodeURIComponent(body)}`;
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">Your name<input name="name" required className={field} /></label>
      <label className="block">Message<textarea name="message" rows={5} required className={field} /></label>
      <button className="bg-royal px-7 py-3 font-semibold text-white hover:bg-plum">Open in email app</button>
    </form>
  );
}
