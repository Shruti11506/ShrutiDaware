import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[90rem] px-4 py-24 sm:px-8 lg:px-12 lg:py-36">
      <p className="text-sm font-semibold text-graphite">Error 404</p>
      <h1 className="scan wide mt-4 text-display font-black tracking-[-0.045em]">Off course.</h1>
      <p className="mt-8 max-w-[44ch] text-xl leading-relaxed text-graphite">
        This page doesn’t exist. It may have moved, or the link may have a typo.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-3 bg-ink px-6 py-4 font-semibold text-paper hover:bg-accent-soft hover:text-ink"
      >
        <Icon name="arrow-left" size={18} />
        Go to the home page
      </Link>
    </section>
  );
}
