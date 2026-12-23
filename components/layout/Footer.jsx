import Image from "next/image";
import Link from "next/link";
import { church, links } from "@/lib/site";

const heading = "font-display text-2xl font-bold text-halo";

export default function Footer() {
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`;

  return (
    <footer className="border-t-4 border-gold bg-plum text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 text-center sm:grid-cols-2 md:text-left lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/assets/mainlogo.PNG"
              alt={church.name}
              width={1206}
              height={1129}
              className="mx-auto h-52 w-auto"
            />
          </Link>
          <p className="mt-2 text-base">{church.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Explore</h2>
          <ul className="mt-4 space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-halo">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Join us</h2>
          <ul className="mt-4 space-y-2">
            {church.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <h2 className={heading}>Contact</h2>
          <p className="mt-4">{church.address}</p>
          <a href={directions} target="_blank" rel="noopener noreferrer" className="underline hover:text-halo">
            Get directions
          </a>
          <p className="mt-3">
            <a href={`tel:${church.phone}`} className="hover:text-halo">{church.phone}</a>
          </p>
          <p className="break-words">
            <a href={`mailto:${church.email}`} className="hover:text-halo">{church.email}</a>
          </p>
        </address>
      </div>

      <p className="border-t border-gold/40 px-6 py-5 text-center text-sm">
        © {new Date().getFullYear()} {church.name}
      </p>
    </footer>
  );
}