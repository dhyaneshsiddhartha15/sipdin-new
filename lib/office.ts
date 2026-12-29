/** Office details, the same as on our Google listing. Change both together. */

export const OPEN_HOURS = "Open Monday to Friday, 10 am to 6 pm, and Saturday, 11 am to 5 pm.";

/** The same hours for search engines. */
export const HOURS_FOR_SEARCH = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "18:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "11:00", closes: "17:00" },
];
