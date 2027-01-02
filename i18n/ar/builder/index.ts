import type { Texts } from "../../core";
import { caseStudies } from "./case-studies";
import { home } from "./home";
import { layout } from "./layout";
import { ready } from "./ready";
import { readySites } from "./ready-sites";
import { seo } from "./seo";
import { services } from "./services";
import { websiteBuilder } from "./website-builder";

/** Texts of the website builder and the sample websites. Only those pages load them. */
export const BUILDER: Texts[] = [caseStudies, home, layout, ready, readySites, seo, services, websiteBuilder];
