import HeroSlideshow from "@/components/ui/HeroSlideshow";
import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import Link from "next/link";
import { church, recurringEvents } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Navbar overlay />
      <HeroSlideshow />
      <section className="relative z-20 mx-4 -mt-16 border border-white bg-white shadow-[0_12px_30px_rgba(24,18,28,0.2)] sm:mx-6 sm:-mt-20 lg:mx-auto lg:-mt-24 lg:max-w-6xl">
        <div className="grid gap-8 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[1.2fr_1fr] md:items-center lg:px-14 lg:py-12">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase leading-tight text-royal sm:text-5xl">
              Join us
              <span className="mt-1 block text-2xl font-semibold italic normal-case sm:text-3xl">for worship at {church.name}</span>
            </h2>
            <p className="mt-5 text-xl font-bold text-plum sm:text-2xl">Bible study 10:30am · Sunday service 11am</p>
          </div>
          <div className="grid gap-3">
            <Link href="/contact" className="bg-plum px-5 py-4 text-center font-semibold text-white transition-colors hover:bg-royal">
              In person: Plan your visit
            </Link>
            <Link href="/about" className="bg-royal px-5 py-4 text-center font-semibold text-white transition-colors hover:bg-plum">
              Meet our church
            </Link>
          </div>
        </div>
      </section>
      <section className="relative mt-16 overflow-hidden bg-[linear-gradient(110deg,#2a0e40_0%,#3b1854_55%,#2a0e40_100%)] px-6 pb-16 pt-24 text-white sm:mt-20 sm:pb-20 sm:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-0">
          <div>
            <p className="text-sm font-bold uppercase text-halo">A message from the pastor</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Welcome to Upper Room Int&apos;l Church
            </h2>
            <p className="mt-5 max-w-xl text-white/90">
              Welcome! We&apos;re glad you&apos;re here. Upper Room is a place to worship, grow in faith, and build meaningful connections. Whether you&apos;re visiting for the first time or looking for a church home, there&apos;s a place for you here.
            </p>
            <Link href="/about" className="mt-7 inline-block border-b-2 border-gold pb-1 font-semibold text-halo hover:text-white">
              Learn about our church
            </Link>
          </div>
          <div className="relative aspect-4/3 overflow-hidden">
            <Image
              src="/assets/pastor1.png"
              alt="Two people posing for a church portrait"
              width={1206}
              height={892}
              className="h-full w-full object-cover"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-plum via-plum/35 to-transparent md:bg-gradient-to-r md:from-[#3b1854] md:via-[#3b1854]/45 md:to-transparent" />
          </div>
        </div>
      </section>
      <section id="service-times" className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.5fr_0.8fr] md:gap-16">
          <div>
            <p className="text-sm font-bold uppercase text-royal">Weekly gatherings</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-plum sm:text-5xl">Service times and location</h2>
            <ul className="mt-8 divide-y divide-plum/15 border-y border-plum/15">
              {recurringEvents.map((event) => (
                <li key={`${event.day}-${event.name}`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
                  <div>
                    <p className="font-semibold text-plum">{event.day}</p>
                    <p className="text-base text-plum/75">{event.name}</p>
                  </div>
                  <p className="text-right font-semibold text-plum">{event.time}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start border-l-4 border-gold bg-mist p-6 sm:p-8">
            <h3 className="font-display text-3xl font-bold text-plum">Visit us</h3>
            <address className="mt-4 not-italic text-plum">{church.address}</address>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(church.address)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block bg-gold px-6 py-3 font-semibold text-plum transition-colors hover:bg-halo"
            >
              Get directions
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
