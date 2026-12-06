import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import { ProjectClientStory } from "@/components/projects/ProjectClientStory";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/content/projects";
import { getValidatedSiteOrigin } from "@/lib/site-url";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type Surface = "default" | "low";

function getAlternatingSurface(index: number): Surface {
  return index % 2 === 0 ? "low" : "default";
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.name,
    description: project.summary,
    ...(getValidatedSiteOrigin()
      ? { alternates: { canonical: `/projects/${project.slug}` } }
      : {}),
    openGraph: {
      title: project.name,
      description: project.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.name,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const adjacent = getAdjacentProjects(slug);
  const cs = project.caseStudy;

  if (cs.clientStory) {
    return (
      <>
        <ProjectHero project={project} />
        <ProjectClientStory project={project} />
        {adjacent && (
          <ProjectNavigation
            previous={adjacent.previous}
            next={adjacent.next}
            surface="low"
            ctaHeading={cs.clientStory.ctaHeading}
            ctaDescription={cs.clientStory.ctaDescription}
            ctaLabel={cs.clientStory.ctaLabel}
            backLabel="Back to Selected Work"
          />
        )}
      </>
    );
  }

  const hasOverview = Boolean(
    cs.overview || cs.problemContext || cs.roleSummary || cs.facts?.length,
  );
  const hasDetails = Boolean(
    cs.workflows?.length ||
      cs.techCategories?.length ||
      cs.securityAndReliability?.length,
  );
  const hasArchitecture = Boolean(
    cs.architectureDecisions?.length ||
      cs.challenges?.length ||
      cs.outcomeNote ||
      cs.limitationsAndFuture?.length,
  );

  const activeSections = [
    ...(hasOverview ? [{ key: "overview", Component: ProjectOverview }] : []),
    ...(hasDetails ? [{ key: "details", Component: ProjectDetails }] : []),
    ...(hasArchitecture
      ? [{ key: "architecture", Component: ProjectArchitecture }]
      : []),
  ];

  const navigationSurface = getAlternatingSurface(activeSections.length);

  return (
    <>
      <ProjectHero project={project} />
      {activeSections.map(({ key, Component }, index) => (
        <Component
          key={key}
          project={project}
          sectionNumber={String(index + 1).padStart(2, "0")}
          surface={getAlternatingSurface(index)}
        />
      ))}
      {adjacent && (
        <ProjectNavigation
          previous={adjacent.previous}
          next={adjacent.next}
          surface={navigationSurface}
        />
      )}
    </>
  );
}
