import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Watches",
    image: "/watches-card.jpg",
    alt: "Luxury wristwatch",
    href: "/watches",
  },
  {
    title: "Jewellery",
    image: "/jewellery-card.jpg",
    alt: "Fine jewellery",
    href: "/jewellery",
  },
  {
    title: "Certified Pre-Owned",
    image: "/pre-owned-card.jpg",
    alt: "Certified pre-owned watch",
    href: "/certified-pre-owned",
  },
];

export function CategorySection() {
  return (
    <section className="bg-white px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {categories.map((category) => (
          <Link
            key={category.title}
            href={category.href}
            className="group relative block h-[420px] overflow-hidden bg-[#dfe4ea] transition-transform duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02] sm:h-[500px] lg:h-[560px]"
          >
            <Image
              src={category.image}
              alt={category.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,28,0.02)_35%,rgba(8,16,28,0.78)_100%)]" />

            <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
              <h2
                className="max-w-[220px] text-3xl font-semibold leading-none sm:text-[38px]"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {category.title}
              </h2>
              <span className="shrink-0 border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.18em]">
                Discover now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
