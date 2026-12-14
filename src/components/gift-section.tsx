import Image from "next/image";
import Link from "next/link";

const gifts = [
  {
    title: "Shop gifts for her",
    subtitle: "For Everything She Is",
    image: "/jewellery-card.jpg",
    alt: "Elegant jewellery gift for her",
    href: "/gifts/her",
  },
  {
    title: "Shop gifts for him",
    subtitle: "Defined by Distinction",
    image: "/watches-card.jpg",
    alt: "Luxury watch gift for him",
    href: "/gifts/him",
  },
  {
    title: "Anniversary gifts",
    subtitle: "Celebrate Every Year",
    image: "/pre-owned-card.jpg",
    alt: "Watch anniversary gift",
    href: "/gifts/anniversary",
  },
  {
    title: "Birthday gifts",
    subtitle: "Make Their Moment",
    image: "/hero-watch.jpg",
    alt: "Statement watch birthday gift",
    href: "/gifts/birthday",
  },
];

export function GiftSection() {
  return (
    <section className="bg-[#f7f7f5] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-[1600px]">
        <header className="mb-10 text-center sm:mb-14">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-[#5c6e98]">
            Inspired by Love
          </p>
          <h2
            className="mt-3 text-4xl font-bold leading-tight text-[#111827] sm:text-5xl"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Gifts That Speak from the Heart
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {gifts.map((gift) => (
            <article key={gift.title}>
              <Link
                href={gift.href}
                className="group block overflow-hidden bg-[#dfe4ea]"
              >
                <div className="relative h-[320px] overflow-hidden sm:h-[400px] lg:h-[460px]">
                  <Image
                    src={gift.image}
                    alt={gift.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </Link>

              <div className="pt-5">
                <h3
                  className="text-2xl font-semibold text-[#111827] sm:text-3xl"
                  style={{ fontFamily: "var(--font-geist-sans)" }}
                >
                  {gift.title}
                </h3>
                <Link
                  href={gift.href}
                  className="group mt-5 inline-flex items-center gap-4 text-base text-[#111827] sm:text-lg"
                >
                  <span className="border-b border-transparent transition-colors hover:border-[#111827]">
                    {gift.subtitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
