import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Check,
  Database,
  Gauge,
  GitBranch,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
  Target,
} from "lucide-react";

import dataSystemsVisual from "@/assets/data-systems-visual.jpg";
import { ContactForm, MediaFrame, SectionHeading, SiteFooter, SiteHeader } from "@/components/site";
import { contactEmail, linkedInUrl, projects, referents, toolGroups, type Project } from "@/data/portfolio";
import { OG_IMAGE } from "@/lib/site";

const proofPoints = [
  { value: "45 → 1", label: "fichiers hétérogènes intégrés dans une base unique par une chaîne ETL (Ville de Grenoble)" },
  { value: "5 → 1", label: "sources Excel structurées en un modèle relationnel sous Power Query pour optimiser requêtes et analyses (GF38)" },
  { value: "3", label: "expériences terrain : collectivité, start-up deeptech, club professionnel" },
];

const atAGlance = [
  {
    icon: Gauge,
    title: "Spécialités",
    items: ["Pipelines ETL et intégration de données", "Modélisation relationnelle des données", "Automatisation des flux en Python", "Restitution Power BI"],
  },
  {
    icon: ShieldCheck,
    title: "Points forts",
    items: ["Expérience terrain en collectivité, start-up et club pro", "Rigueur sur la qualité des données", "Flux documentés et reproductibles", "Autonomie et sens du besoin métier"],
  },
  {
    icon: Briefcase,
    title: "Ce que j’apporte en alternance",
    items: ["Des bases opérationnelles dès les premières semaines", "Une vision de bout en bout, de la source au tableau de bord", "Le souci de livrer des outils utilisés et maintenables", "L’envie d’apprendre les outils de votre stack"],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Ingestion & ETL",
    description: "Extraire des sources hétérogènes (fichiers, API, bases) et les transformer en données propres et exploitables.",
    skills: ["Python", "pandas", "API REST", "VBA", "Power Query"],
    icon: GitBranch,
  },
  {
    number: "02",
    title: "Modélisation & stockage",
    description: "Structurer la donnée en un schéma relationnel (tables de faits, dimensions, relations) pour optimiser les requêtes et les analyses.",
    skills: ["Modèle relationnel", "SQL", "Power Query", "PostgreSQL", "Access"],
    icon: Database,
  },
  {
    number: "03",
    title: "Analyse & restitution",
    description: "Mettre des données fiables à disposition des équipes métier, sous forme d’indicateurs et de tableaux de bord.",
    skills: ["Power BI", "DAX", "R", "QGIS"],
    icon: BarChart3,
  },
];

const searchedMissions = [
  "Concevoir et maintenir des pipelines d’ingestion et de transformation (ETL / ELT)",
  "Modéliser et alimenter un entrepôt ou un lac de données",
  "Contrôler la qualité et la fiabilité des données",
  "Automatiser et industrialiser des flux existants",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ilyes Lakhdar - Portfolio Data Engineer (alternance)" },
      {
        name: "description",
        content:
          "Ilyes Lakhdar, diplômé d’un BUT Science des Données, recherche une alternance en Data Engineering à Grenoble : pipelines ETL, modélisation relationnelle, Python, SQL et Power BI.",
      },
      { property: "og:title", content: "Ilyes Lakhdar - Portfolio Data Engineer (alternance)" },
      {
        property: "og:description",
        content: "Recherche d’alternance Data Engineer : pipelines ETL, modélisation relationnelle, Python, SQL et Power BI.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Ilyes Lakhdar - Portfolio Data Engineer en alternance : pipelines ETL, modélisation relationnelle, SQL, Python" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = projects.slice(0, 2);
  const others = projects.slice(2);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <SiteHeader />

      <main>
        <section id="accueil" className="relative isolate overflow-hidden border-b border-border pt-16">
          <img
            src={dataSystemsVisual}
            alt=""
            width={1600}
            height={1000}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-70"
          />
          <div className="hero-shade absolute inset-0 -z-10" />
          <div className="hero-grid absolute inset-0 -z-10 opacity-50" />

          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
            <div className="flex items-center justify-between border-b border-border/70 pb-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-2 uppercase tracking-widest">
                <span className="size-2 animate-pulse rounded-full bg-success" /> Ouvert à une alternance
              </span>
              <span className="hidden sm:inline">Grenoble · France</span>
            </div>

            <div className="max-w-4xl py-14 sm:py-20">
              <div className="mb-5 flex items-center gap-3 text-sm text-primary">
                <span className="h-px w-9 bg-primary" />
                Alternance · Data Engineer
              </div>
              <h1 className="font-display text-5xl font-semibold leading-[0.98] sm:text-7xl lg:text-8xl">
                De la source,
                <br />
                <span className="text-primary">à la donnée fiable.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Diplômé d’un BUT Science des Données, je recherche une alternance en Data Engineering.
                Je conçois des flux de données de bout en bout : extraction, nettoyage, modélisation relationnelle,
                automatisation en Python et mise à disposition dans Power BI.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projets"
                  className="inline-flex h-11 items-center gap-2 bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong"
                >
                  Voir mes projets <ArrowDown className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-11 items-center gap-2 border border-border bg-surface/60 px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  <Mail className="size-4" aria-hidden="true" /> Me contacter
                </a>
              </div>
            </div>

            <dl className="grid gap-px border border-border/70 bg-border/70 sm:grid-cols-3">
              {proofPoints.map((point) => (
                <div key={point.value} className="bg-background/80 p-5 backdrop-blur">
                  <dt className="font-display text-3xl font-semibold text-primary">{point.value}</dt>
                  <dd className="mt-2 text-sm leading-6 text-muted-foreground">{point.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="en-bref" className="border-b border-border py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 id="en-bref" className="font-mono text-xs uppercase text-primary">Mon profil en 30 secondes</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {atAGlance.map((block) => {
                const Icon = block.icon;
                return (
                  <div key={block.title} className="border border-border bg-surface p-6">
                    <div className="flex items-center gap-3">
                      <Icon className="size-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      <h3 className="font-display text-xl font-semibold">{block.title}</h3>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm text-foreground/85">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-start gap-4 border border-border bg-surface p-6">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-semibold">
                  Formation universitaire · Bachelor Universitaire de Technologie (BUT) Science des Données
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Diplôme national Bac+3 · IUT2 Grenoble, Université Grenoble Alpes · Parcours Visualisation et conception
                  d’outils décisionnels (VCOD)
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="competences" className="border-b border-border bg-surface py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              number="01"
              eyebrow="Compétences"
              title="De la donnée brute à la donnée exploitable."
              text="Les trois étapes d’un flux de données que j’ai déjà mises en œuvre sur des projets réels."
            />

            <div className="mt-14 grid border-l border-t border-border md:grid-cols-3">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className="group border-b border-r border-border bg-background/30 p-7 transition-colors hover:bg-panel sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-xs text-muted-foreground">{group.number}</span>
                      <Icon className="size-6 text-primary transition-transform group-hover:-translate-y-1" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="mt-14 font-display text-2xl font-semibold">{group.title}</h3>
                    <p className="mt-3 min-h-20 text-sm leading-6 text-muted-foreground">{group.description}</p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="border border-border bg-surface px-2.5 py-1.5 text-xs text-foreground/80">{skill}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div id="alternance" className="project-card-featured mt-4 grid scroll-mt-24 gap-6 border border-primary/40 p-7 sm:p-8 lg:grid-cols-[auto_1fr] lg:gap-10">
              <Target className="size-8 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl font-semibold">Ce que je recherche : une alternance Data Engineer.</h3>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">
                  Je souhaite rejoindre une équipe data pour consolider mes acquis et monter en compétence sur
                  l’industrialisation des flux. Les missions qui m’intéressent :
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {searchedMissions.map((mission) => (
                    <li key={mission} className="flex gap-3 text-sm text-foreground/85">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> {mission}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="projets" className="scroll-mt-16 border-b border-border py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              number="02"
              eyebrow="Expériences & projets"
              title="Des flux de données concrets, sur des données réelles."
              text="Chaque carte ouvre une fiche de lecture rapide : contexte, ce que j’ai fait, résultats et outils."
            />

            <div className="mt-14 space-y-4">
              {featured.map((project) => <FeaturedProject key={project.slug} project={project} />)}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>

            <div className="mt-8 flex justify-end">
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-strong"
              >
                Parcours complet sur LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="outils" className="scroll-mt-16 border-b border-border bg-surface py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              number="03"
              eyebrow="Outils maîtrisés"
              title="Les outils que j’utilise au quotidien."
              text="Chaque outil ci-dessous a été utilisé sur au moins un projet présenté plus haut."
            />

            <div className="mt-14 space-y-10">
              {toolGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="font-mono text-xs uppercase text-muted-foreground">{group.title}</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {group.tools.map((tool) => (
                      <div key={tool.name} className="flex items-center gap-4 border border-border bg-background p-4 transition-colors hover:border-primary/60">
                        <span
                          className="grid size-11 shrink-0 place-items-center rounded font-mono text-xs font-bold text-white"
                          style={{ backgroundColor: tool.color }}
                          aria-hidden="true"
                        >
                          {tool.monogram}
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{tool.name}</p>
                          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{tool.usage}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="referents" className="scroll-mt-16 border-b border-border bg-surface py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <SectionHeading
              number="04"
              eyebrow="Référents"
              title="Ils ont encadré mon travail."
              text="Ces personnes peuvent témoigner de ma manière de travailler et des résultats obtenus."
            />

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {referents.map((referent) => (
                <article key={referent.name} className="flex flex-col border border-border bg-background p-6 sm:p-7">
                  <span className="grid size-12 place-items-center rounded-full bg-primary/15 font-display text-lg font-semibold text-primary" aria-hidden="true">
                    {referent.name.split(" ").map((part) => part[0]).join("")}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold">{referent.name}</h3>
                  <p className="mt-1 text-sm text-foreground/85">{referent.role}</p>
                  <p className="text-sm text-muted-foreground">{referent.organization}</p>
                  <p className="mt-4 font-mono text-xs uppercase text-primary">{referent.relation}</p>
                  {referent.email ? (
                    <a
                      href={`mailto:${referent.email}`}
                      className="mt-auto inline-flex items-center gap-2 break-all pt-6 text-sm text-foreground/80 transition-colors hover:text-primary"
                    >
                      <Mail className="size-4 shrink-0" aria-hidden="true" /> {referent.email}
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-sm text-foreground/80 transition-colors hover:text-primary"
                    >
                      <Mail className="size-4 shrink-0" aria-hidden="true" /> Coordonnées sur demande
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
          <div className="cta-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[2fr_3fr] lg:px-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase text-muted-foreground">
                <span className="size-2 rounded-full bg-success" /> Ouvert à une alternance
              </span>
              <h2 className="mt-7 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Vous recrutez un alternant Data Engineer ?
                <span className="block text-primary">Échangeons.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
                Présentez-moi votre équipe et vos projets data. Je vous réponds rapidement pour convenir d’un échange.
              </p>
              <div className="mt-8 space-y-3 text-sm">
                <a href={`mailto:${contactEmail}`} className="flex items-center gap-3 transition-colors hover:text-primary">
                  <Mail className="size-4 text-primary" aria-hidden="true" /> {contactEmail}
                </a>
                <a href={linkedInUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-primary">
                  <Linkedin className="size-4 text-primary" aria-hidden="true" /> Échanger sur LinkedIn
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Link
      to="/projets/$slug"
      params={{ slug: project.slug }}
      className="project-card project-card-featured group relative grid overflow-hidden border border-border lg:grid-cols-[5fr_6fr]"
    >
      <div className="relative flex flex-col p-6 sm:p-8">
        <p className="font-mono text-xs text-primary">{project.category}{project.period ? ` · ${project.period}` : ""}</p>
        <p className="mt-6 text-xs font-semibold uppercase text-muted-foreground">{project.organization}</p>
        <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{project.title}</h3>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.summary}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          {project.figures.slice(0, 4).map((figure) => (
            <div key={figure.label}>
              <dt className="font-display text-2xl font-semibold text-primary">{figure.value}</dt>
              <dd className="text-xs text-muted-foreground">{figure.label}</dd>
            </div>
          ))}
        </dl>
        <Tags tags={project.tags} />
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          Lire la fiche projet <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
      <div className="relative border-t border-border p-3 lg:border-l lg:border-t-0">
        <MediaFrame media={project.cover} aspect="aspect-[16/10] lg:aspect-auto lg:h-full" fit="object-contain" />
      </div>
    </Link>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to="/projets/$slug"
      params={{ slug: project.slug }}
      className="project-card group relative flex flex-col overflow-hidden border border-border transition-colors hover:border-primary/60"
    >
      <div className="border-b border-border">
        <MediaFrame media={project.cover} aspect="aspect-[16/9]" />
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-primary">{project.category}{project.period ? ` · ${project.period}` : ""}</p>
        <p className="mt-4 text-xs font-semibold uppercase text-muted-foreground">{project.organization}</p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.summary}</p>
        <Tags tags={project.tags} />
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary">
          Lire la fiche <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => <span key={tag} className="border border-border/80 bg-background/50 px-2.5 py-1 text-xs text-foreground/75">{tag}</span>)}
    </div>
  );
}
