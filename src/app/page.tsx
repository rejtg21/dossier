import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { projectAnchor } from "@/components/project-card";
import { Pill } from "@/components/pill";
import {
  bioParagraphs,
  countries,
  industries,
  name,
  roleLine,
  teamPitch,
} from "@/data/profile";
import { projects } from "@/data/projects";
import { siteDescription, siteTitle } from "@/data/site";
import { pageMetadata, personJsonLd } from "@/lib/seo";

// The home page's title is the site's own, so it opts out of the "%s" prefix.
// It still goes through the helper: the root layout deliberately declares no
// canonical, and Open Graph does not merge down from it either.
export const metadata = pageMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
});

// The first few case studies stand in for the whole list on the home page.
const featuredProjects = projects.slice(0, 6);

export default function HomePage() {
  return (
    <section className="mx-auto max-w-[1100px] px-6 pt-16 pb-20 sm:px-8 sm:pt-20 lg:px-12 lg:pt-[100px] lg:pb-[120px]">
      {/* Person markup belongs on the page that is about the person. It is
          prerendered into the HTML, so crawlers read it without running JS. */}
      <script
        type="application/ld+json"
        // Static, build-time JSON from our own data — no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <div className="mb-5 font-mono text-[14px] text-accent">{roleLine}</div>
      <h1 className="mb-6 font-display text-[40px] leading-[1.1] font-semibold sm:text-[56px] lg:text-[72px]">
        {name}
      </h1>
      <div className="flex flex-col gap-[18px]">
        {bioParagraphs.map((paragraph, paragraphIndex) => (
          <p
            key={paragraphIndex}
            className="max-w-[820px] text-[17px] leading-[1.7] text-body lg:text-[19px]"
          >
            {paragraph.map((segment, segmentIndex) =>
              segment.strong ? (
                <strong key={segmentIndex} className="text-fg">
                  {segment.text}
                </strong>
              ) : (
                <span key={segmentIndex}>{segment.text}</span>
              ),
            )}
          </p>
        ))}
      </div>

      <div className="mt-16 lg:mt-[72px]">
        <Eyebrow size="md" className="mb-4">
          Industries Experience
        </Eyebrow>
        <div className="flex flex-wrap gap-[10px]">
          {industries.map((industry) => (
            <Pill key={industry}>{industry}</Pill>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <Eyebrow size="md" className="mb-4">
          Helped Founders &amp; Businesses In
        </Eyebrow>
        <div className="flex flex-wrap gap-[10px]">
          {countries.map((country) => (
            <Pill key={country}>{country}</Pill>
          ))}
        </div>
      </div>

      <div className="mt-16 lg:mt-[72px]">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <Eyebrow size="md">Featured Projects</Eyebrow>
          <Link
            href="/projects"
            className="font-mono text-[13px] text-accent hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View all projects →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.name}
              href={`/projects#${projectAnchor(project)}`}
              className="group flex flex-col rounded-[4px] border border-line p-6 transition-colors hover:border-accent/60 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="mb-2 flex items-baseline justify-between gap-3 font-mono text-[12px]">
                <span className="text-accent">{project.tagline}</span>
                <span className="shrink-0 text-faint">{project.country}</span>
              </div>
              <h2 className="mb-3 font-display text-[22px] font-semibold text-fg">
                {project.name}
              </h2>
              <p className="mb-5 line-clamp-3 text-[15px] leading-[1.6] text-body">
                {project.description}
              </p>
              <span className="mt-auto font-mono text-[13px] text-muted group-hover:text-accent">
                View case study →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-[4px] border border-accent/40 bg-surface p-6 sm:p-8 lg:mt-[72px] lg:flex lg:items-center lg:justify-between lg:gap-12 lg:p-10">
        <div className="max-w-[640px]">
          <div className="mb-3 font-mono text-[13px] tracking-[0.08em] text-accent uppercase">
            {teamPitch.eyebrow}
          </div>
          <h2 className="mb-4 font-display text-[26px] leading-[1.2] font-semibold sm:text-[30px]">
            {teamPitch.heading}
          </h2>
          <p className="text-[17px] leading-[1.7] text-body">{teamPitch.body}</p>
        </div>
        <Link
          href={teamPitch.ctaHref}
          className="mt-8 inline-block shrink-0 rounded-[4px] bg-accent px-6 py-3 font-mono text-[15px] font-medium text-canvas hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:mt-0"
        >
          {teamPitch.ctaLabel} →
        </Link>
      </div>
    </section>
  );
}
