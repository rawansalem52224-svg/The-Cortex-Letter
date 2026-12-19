import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About — The Cortex Letter" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <p className="eyebrow">About</p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-ink sm:text-5xl">
        Neuroscience, examined carefully.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        The Cortex Letter is an independent publication that translates peer-reviewed
        neuroscience into writing anyone curious about the brain can follow, without
        flattening the nuance that makes the research worth reading in the first place.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        We started this because most brain science coverage lands in one of two places: dense
        journal language written for other specialists, or headlines that oversell a single small
        study. We wanted the middle: real findings, explained well.
      </p>

      <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-ink">Know the field well?</p>
          <p className="mt-2 text-muted">We&rsquo;re always reading new writer pitches.</p>
        </div>
        <Link
          href="/write-for-us"
          className="inline-block flex-none self-start rounded-full bg-ink px-6 py-3 font-data text-sm font-medium text-bg sm:self-center"
        >
          Apply to write
        </Link>
      </div>
    </div>
  );
}
