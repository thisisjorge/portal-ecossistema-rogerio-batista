"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  GALLERY_PROJECTS,
  CAREER_TIMELINE,
  EDUCATION_ITEMS,
  CERTIFICATIONS_AND_HIGHLIGHTS,
  LINKEDIN_URL,
} from "@/data/ecosystem";

export function PortfolioTrajectorySection() {
  const featured = GALLERY_PROJECTS[0];
  const secondary = GALLERY_PROJECTS.slice(1);

  return (
    <section
      id="trajetoria"
      className="border-y border-linha bg-fundo py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Parte 1: Galeria de Obras e Campo (fotos reais locais em /images/) */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="rotulo text-marca">Obras e registros reais</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-tinta sm:text-4xl">
              Projetos entregues e atuação em campo
              <span className="text-marca">.</span>
            </h2>
            <p className="mt-3 text-base text-tinta-2">
              Registros de instalações de carregadores veiculares, usinas
              solares, medições em quadros elétricos e treinamentos técnicos no
              Nordeste.
            </p>
          </div>
          <a
            href="https://www.instagram.com/eng.rogeriobatista/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-tinta underline decoration-linha-forte underline-offset-4 hover:decoration-marca"
          >
            @eng.rogeriobatista
            <ArrowUpRight className="h-3.5 w-3.5 text-marca" />
          </a>
        </div>

        {/* Grade Bento assimétrica com raios concêntricos (20px outer / 8px padding / 12px inner) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Foto principal em destaque (7 colunas) */}
          <figure className="rounded-[var(--r-outer)] border border-linha-forte bg-superficie p-2 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--r-inner)] bg-rebaixo">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover"
              />
            </div>
            <figcaption className="px-3 pt-4 pb-2 sm:px-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rotulo text-marca">{featured.category}</span>
                <span className="font-mono text-tinta-3">
                  {featured.location}
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-tinta">
                {featured.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-tinta-2">
                {featured.caption}
              </p>
            </figcaption>
          </figure>

          {/* 2 fotos empilhadas ao lado (5 colunas) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {secondary.slice(0, 2).map((item) => (
              <figure
                key={item.id}
                className="rounded-[var(--r-outer)] border border-linha bg-superficie p-2"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--r-inner)] bg-rebaixo">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-2.5 pt-3 pb-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-marca">
                      {item.category}
                    </span>
                    <span className="font-mono text-tinta-3">
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-tinta">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-tinta-2">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Faixa inferior com mais 3 registros técnicos */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondary.slice(2).map((item) => (
            <figure
              key={item.id}
              className="rounded-[var(--r-outer)] border border-linha bg-superficie p-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--r-inner)] bg-rebaixo">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2.5 pt-3 pb-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-marca">
                    {item.category}
                  </span>
                  <span className="font-mono text-tinta-3">
                    {item.location}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-tinta">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-tinta-2">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Parte 2: Trajetória Profissional e Formação (LinkedIn real) */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-linha-forte pt-14 lg:grid-cols-12">
          {/* Linha do tempo profissional (7 colunas) */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="rotulo text-marca">Trajetória profissional</p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-tinta">
                  Da manutenção industrial à rede de distribuição e empresa
                  própria
                </h3>
              </div>
            </div>

            <ol className="mt-6 divide-y divide-linha border-y border-linha">
              {CAREER_TIMELINE.map((entry) => (
                <li key={entry.organization} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-base font-bold text-tinta">
                      {entry.organization}
                    </span>
                    <span className="font-mono text-xs font-medium text-marca">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-tinta-2">
                    {entry.role} · {entry.location}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-tinta-2">
                    {entry.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Formação acadêmica e reconhecimentos (5 colunas) */}
          <div className="lg:col-span-5 lg:border-l lg:border-linha lg:pl-8">
            <p className="rotulo text-marca">Formação acadêmica</p>
            <ul className="mt-4 divide-y divide-linha border-y border-linha">
              {EDUCATION_ITEMS.map((edu) => (
                <li key={edu.course} className="py-3.5">
                  <span className="font-mono text-xs text-tinta-3">
                    {edu.period}
                  </span>
                  <p className="mt-0.5 font-display text-base font-bold text-tinta">
                    {edu.course}
                  </p>
                  <p className="text-sm text-tinta-2">{edu.school}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="rotulo text-tinta-3">
                Certificações e participações
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-tinta-2">
                {CERTIFICATIONS_AND_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marca"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--r-controle)] border border-linha-forte bg-superficie px-4 text-sm font-semibold text-tinta transition-colors duration-150 hover:border-tinta"
              >
                Ver currículo completo no LinkedIn
                <ArrowUpRight className="h-4 w-4 text-marca" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
