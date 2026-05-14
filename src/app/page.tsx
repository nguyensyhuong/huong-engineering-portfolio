import Link from "next/link";
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Sparkles,
  Stars,
  Workflow,
} from "lucide-react";

import { ExperienceItem } from "@/components/ExperienceItem";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { FadeIn } from "@/components/FadeIn";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import {
  contactLinks,
  experienceItems,
  expertiseItems,
  featuredProjects,
  techStackGroups,
} from "@/data/projects";

const trustSignals = [
  { value: "5+ years", label: "Senior mobile delivery" },
  { value: "30k–40k", label: "Ecommerce user scale" },
  { value: "2", label: "Primary mobile stacks" },
];

const capabilityNotes = [
  "Production releases and app store delivery",
  "Payment integrations and ecommerce systems",
  "Team leadership, code reviews, and mentoring",
  "Shopify-related and SaaS delivery experience",
];

function StackCluster({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-6">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/45">{title}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/75"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function MiniStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-5">
      <p className="text-3xl font-semibold tracking-[-0.04em] text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-white/62">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <Navbar />

      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-20 px-6 py-10 sm:px-10 lg:px-12">
        <FadeIn>
          <section className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70">
                <Sparkles className="h-4 w-4" />
                Based in Vietnam · Senior Mobile Engineer
              </div>

              <div className="space-y-6">
                <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-white sm:text-6xl lg:text-[5.25rem] lg:leading-[0.95]">
                  Nguyen Sy Huong builds mobile systems that stay maintainable after launch.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
                  Senior Mobile Engineer with 5+ years of Flutter and React Native experience.
                  Focused on ecommerce, SaaS products, clean architecture, maintainability, and
                  production-grade delivery.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
                >
                  View featured work
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.08]"
                >
                  Contact me
                </Link>
              </div>

              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                {trustSignals.map((signal) => (
                  <MiniStat key={signal.label} value={signal.value} label={signal.label} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-white/8 bg-white/[0.03] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/45">
                      Real-world context
                    </p>
                    <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
                      Built around the work clients actually care about
                    </h2>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300">
                    <Stars className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {capabilityNotes.map((note) => (
                    <div key={note} className="flex items-start gap-3 rounded-[20px] bg-black/20 p-4">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <p className="text-sm leading-6 text-white/72">{note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                  <div className="flex items-center gap-3 text-white/70">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm uppercase tracking-[0.26em]">Remote / Upwork</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.03em] text-white">
                    Available for freelance and contract work
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                  <div className="flex items-center gap-3 text-white/70">
                    <Workflow className="h-4 w-4" />
                    <span className="text-sm uppercase tracking-[0.26em]">Focus</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold tracking-[-0.03em] text-white">
                    Architecture, speed, and clean handoff quality
                  </p>
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.05}>
          <section id="projects" className="space-y-10">
            <SectionTitle
              eyebrow="Featured Projects"
              title="Selected work from real mobile delivery and architecture practice."
              description="These are framed to reflect production constraints, not just screenshots."
            />

            <div className="space-y-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.title} index={index + 1} {...project} />
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.08}>
          <section id="expertise" className="space-y-10">
            <SectionTitle
              eyebrow="Engineering Expertise"
              title="Systems designed to stay maintainable after launch."
              description="The main value is not only shipping features. It is keeping them stable, understandable, and easy to extend."
            />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {expertiseItems.map((item) => (
                <ExpertiseCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.1}>
          <section className="space-y-10">
            <SectionTitle
              eyebrow="Tech Stack"
              title="Practical stack choices for mobile delivery."
              description="Used for ecommerce, SaaS, and production maintenance work."
            />

            <div className="grid gap-4 lg:grid-cols-3">
              {techStackGroups.map((group) => (
                <StackCluster key={group.title} title={group.title} items={group.items} />
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.12}>
          <section className="space-y-10">
            <SectionTitle
              eyebrow="Work Experience"
              title="Experience grounded in delivery, leadership, and maintenance."
              description="This is the part recruiters and clients scan for production maturity and collaboration."
            />

            <div className="rounded-[28px] border border-white/8 bg-white/[0.03] px-6 sm:px-8">
              {experienceItems.map((item) => (
                <ExperienceItem key={`${item.role}-${item.company}`} {...item} />
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn delay={0.14}>
          <section
            id="contact"
            className="overflow-hidden rounded-[32px] border border-white/8 bg-white/[0.04] px-6 py-8 sm:px-8 sm:py-10"
          >
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="space-y-5">
                <p className="text-sm font-medium uppercase tracking-[0.34em] text-white/45">
                  Contact CTA
                </p>
                <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                  Available for freelance, contract, and remote collaboration.
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-white/68">
                  Good fit for architecture consulting, mobile product development, production
                  support, and team collaboration.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                <Link
                  href={contactLinks[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black/35"
                >
                  <ArrowRight className="h-4 w-4" />
                  GitHub
                </Link>
                <Link
                  href={contactLinks[1].href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black/35"
                >
                  <ArrowRight className="h-4 w-4" />
                  Upwork
                </Link>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm font-medium text-white/70">
                  <Mail className="h-4 w-4" />
                  Email available on request
                </div>
              </div>
            </div>
          </section>
        </FadeIn>

        <footer className="flex flex-col gap-3 border-t border-white/8 py-4 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Huong NS. Senior Flutter & React Native Engineer.</p>
          <p>Built with Next.js, TypeScript, TailwindCSS, and Framer Motion.</p>
        </footer>
      </div>
    </main>
  );
}
