import PageHeader from "@/components/ui/PageHeader";
import ContactForm from "@/components/ui/ContactForm";
import { church, recurringEvents } from "@/lib/site";

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us" text="Ask a question, request prayer, or plan your visit." />
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="font-display text-3xl font-bold text-royal">Visit us</h2>
          <p>{church.address}</p>
          <p><a className="underline" href={`tel:${church.phone}`}>{church.phone}</a></p>
          <p><a className="underline" href={`mailto:${church.email}`}>{church.email}</a></p>
          {recurringEvents.map((event) => (
            <p key={`${event.day}-${event.name}`}>{event.day}: {event.name}, {event.time}</p>
          ))}
        </div>
        <ContactForm />
      </div>
    </>
  );
}
