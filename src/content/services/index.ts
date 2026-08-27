import type { ServiceDetail } from "@/types";
import { scheduledOperators } from "./scheduled-operators";
import { nsop } from "./nsop";
import { specialProjects } from "./special-projects";
import { atoGto } from "./ato-gto";

/** Pages driven by the shared ServiceDetail layout. */
export const serviceDetails: Record<string, ServiceDetail> = {
  "scheduled-operators": scheduledOperators,
  nsop,
  "special-projects": specialProjects,
  "ato-gto": atoGto,
};

export const getServiceDetail = (slug: string): ServiceDetail | undefined => serviceDetails[slug];

export { scheduledOperators, nsop, specialProjects, atoGto };
export { cplAtplContent } from "./cpl-atpl";
export { freighterContent } from "./freighter-operations";
