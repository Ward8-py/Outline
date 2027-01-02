import "server-only";

import { currentUser } from "@clerk/nextjs/server";
import { or } from "@prisma/orm-postgres/orm-client";

import { prisma } from "@/lib/prisma";

export interface ProjectSummary {
  id: string;
  name: string;
}

function projectsNewestFirst() {
  return prisma.orm.public.Project
    .orderBy([(project) => project.createdAt.desc(), (project) => project.id.desc()]);
}

export function readOwnedProjects(ownerId: string) {
  return projectsNewestFirst().where({ ownerId }).all();
}

export async function readEditorProjects(userId: string) {
  const user = await currentUser();
  const verifiedEmails = user?.emailAddresses
    .filter(({ verification }) => verification?.status === "verified")
    .map(({ emailAddress }) => emailAddress.toLowerCase()) ?? [];

  const projects = await projectsNewestFirst()
    .where((project) => verifiedEmails.length === 0
      ? project.ownerId.eq(userId)
      : or(
        project.ownerId.eq(userId),
        project.collaborators.some((collaborator, { fns }) =>
          fns.in(fns.raw`lower(${collaborator.email})`.returns("pg/text@1"), verifiedEmails),
        ),
      ),
    )
    .select("id", "name", "ownerId")
    .all();

  const ownedProjects: ProjectSummary[] = [];
  const sharedProjects: ProjectSummary[] = [];

  for (const { id, name, ownerId } of projects) {
    const list = ownerId === userId ? ownedProjects : sharedProjects;
    list.push({ id, name });
  }

  return { ownedProjects, sharedProjects };
}
