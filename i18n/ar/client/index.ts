import type { Texts } from "../../core";
import { campaign } from "./campaign";
import { caseStudies } from "./case-studies";
import { clientWork } from "./client-work";
import { contact } from "./contact";
import { cost } from "./cost";
import { enquiry } from "./enquiry";
import { error } from "./error";
import { home } from "./home";
import { layout } from "./layout";
import { office } from "./office";
import { policy } from "./policy";
import { pricing } from "./pricing";
import { ready } from "./ready";
import { reviews } from "./reviews";
import { rishikeshSystem } from "./rishikesh-system";
import { servicePrices } from "./service-prices";
import { services } from "./services";
import { shared } from "./shared";
import { sidpinAi } from "./sidpin-ai";
import { sidpinAiProjects } from "./sidpin-ai-projects";
import { titles } from "./titles";
import { ui } from "./ui";
import { websiteBuilder } from "./website-builder";
import { work } from "./work";

/** Texts of client components. Every Arabic page loads them, so only put texts here that the browser needs. */
export const CLIENT: Texts[] = [campaign, caseStudies, clientWork, contact, cost, enquiry, error, home, layout, office, policy, pricing, ready, reviews, rishikeshSystem, servicePrices, services, shared, sidpinAi, sidpinAiProjects, titles, ui, websiteBuilder, work];
