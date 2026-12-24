import Link from "next/link";

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/upperroommv/" },
  { name: "YouTube", href: "https://www.youtube.com/c/UpperRoomInternationalChurch" },
  { name: "Instagram", href: "https://www.instagram.com/upperroommvc?jplx=eDkyY3c1NzE3anhv&utm_source=qr" },
];

function SocialIcon({ name }) {
  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.6V10H7v3h2.8v8z" />
      </svg>
    );
  }

  if (name === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.8.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.8-.5-5.8ZM9.6 15.6V8.4l6.3 3.6z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".75" className="fill-current stroke-none" />
    </svg>
  );
}

export default function AnnouncementBar() {
  return (
    <div className="bg-gold text-plum">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2 text-sm font-semibold sm:justify-between sm:px-6">
        <p>Sunday service: 10:30am–1pm</p>
        <div className="flex items-center gap-5">
          <Link href="/contact" className="hover:underline">Give</Link>
          <nav aria-label="Social media" className="flex items-center gap-3">
            {socialLinks.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                title={name}
                className="inline-flex size-7 items-center justify-center rounded-full hover:bg-plum/10 focus-visible:outline-plum"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}