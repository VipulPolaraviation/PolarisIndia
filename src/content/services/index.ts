import type { ServiceDetail } from "@/types";
import { scheduledOperators } from "./scheduled-operators";
import { nsop } from "./nsop";
import { atoGto } from "./ato-gto";

/** Pages driven by the shared ServiceDetail layout. */
export const serviceDetails: Record<string, ServiceDetail> = {
  "scheduled-operators": scheduledOperators,
  nsop,
  "ato-gto": atoGto,
};

export const getServiceDetail = (slug: string): ServiceDetail | undefined => serviceDetails[slug];

export { scheduledOperators, nsop, atoGto };
export { cplAtplContent } from "./cpl-atpl";
export { freighterContent } from "./freighter-operations";
