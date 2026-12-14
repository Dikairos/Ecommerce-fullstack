import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate h-[calc(100svh-112px)] min-h-[560px] overflow-hidden bg-[#dfe4ea]">
      <Image
        src="/hero-watch.jpg"
        alt="Silver luxury chronograph watch"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[58%_50%]"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,16,28,0.78)_0%,rgba(8,16,28,0.48)_34%,rgba(8,16,28,0.04)_68%,rgba(8,16,28,0.12)_100%)]" />

      <div className="relative z-10 flex h-full max-w-[1600px] items-center px-6 sm:px-10 lg:px-20">
        <div className="max-w-xl -translate-y-4 text-white">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-white/75 sm:text-sm">
            The RODEX Collection
          </p>
          <h1
            className="max-w-[620px] text-5xl font-semibold leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[78px]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Precision in
            <br />
            every second.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/80 sm:text-lg">
            Exceptional timepieces selected for enduring style and remarkable
            performance.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex h-14 items-center justify-center bg-white px-8 text-sm font-semibold uppercase tracking-[0.16em] text-[#111827] transition-colors hover:bg-[#e6ebf1]"
            >
              Shop watches
            </Link>
            <Link
              href="/collections"
              className="inline-flex h-14 items-center justify-center border border-white/55 px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#111827]"
            >
              View collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
