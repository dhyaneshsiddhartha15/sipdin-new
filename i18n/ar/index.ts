import type { Texts } from "../core";
import { BUILDER } from "./builder";
import { CLIENT } from "./client";
import { SERVER } from "./server";

/** Everything, for the server. Client components only get the lists they need (see ArabicProvider). */
export const TEXTS: Texts[] = [...CLIENT, ...BUILDER, ...SERVER];
