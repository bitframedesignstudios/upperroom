import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { photos } from "@/lib/site";

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" text="Moments from our life together." />
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p) => (
          <figure key={p.caption}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border-4 border-gold bg-gradient-to-b from-royal to-plum">
              {p.image && <Image src={p.image} alt={p.caption} fill sizes="(min-width: 1024px) 320px, 100vw" className="object-cover" />}
            </div>
            <figcaption className="mt-3 text-center font-display text-2xl">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
