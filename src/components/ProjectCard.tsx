"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

import type { FeaturedProject } from "@/data/projects";

type ProjectCardProps = FeaturedProject & {
  index: number;
};

export function ProjectCard({
  index,
  title,
  description,
  focus,
  techStack,
  githubUrl,
  layout = "split",
  previewImage,
  previewLabel,
  previewNotes,
}: ProjectCardProps) {
  const isStacked = layout === "stacked";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="group overflow-hidden rounded-[28px] border border-white/8 bg-white/[0.03] shadow-[0_24px_90px_rgba(0,0,0,0.25)] transition-colors hover:border-white/15"
    >
      <div
        className={
          isStacked ? "flex flex-col" : "grid gap-0 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch"
        }
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/45">
                Project {index}
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                {title}
              </h3>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-white/60">
              Featured
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
            {description}
          </p>

          <div className="mt-6 rounded-[20px] border border-white/8 bg-black/20 p-4">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">
              Engineering focus
            </p>
            <p className="mt-3 text-sm leading-7 text-white/72 sm:text-base">
              {focus}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {techStack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white/75"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-white/10"
            >
              View on GitHub
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {isStacked ? (
          previewNotes ? (
            <div className="border-t border-white/8 bg-black/25 p-6 sm:p-8">
              <div className="rounded-[22px] border border-white/8 bg-[#111111] p-6">
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-white/45">
                  Notes
                </p>
                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {previewNotes.map((note) => (
                    <div
                      key={note}
                      className="rounded-[18px] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm text-white/75"
                    >
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null
        ) : previewImage ? (
          <div className="border-t border-white/8 bg-black/25 p-0 lg:border-l lg:border-t-0 lg:h-full">
            <div className="h-full overflow-hidden bg-[#0c0c0c] lg:rounded-r-[28px] lg:rounded-l-none">
              <div className="relative min-h-[520px] w-full lg:h-full">
                <Image
                  src={previewImage}
                  alt={previewLabel ?? title}
                  fill
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={index === 1}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
