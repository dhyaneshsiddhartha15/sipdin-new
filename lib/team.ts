/** The founders, always in this order. Photos are 4:5 and live in public/team. */
export type Founder = { name: string; role: string; photo: string; alt: string };

export const FOUNDERS: Founder[] = [
  { name: "Gautam", role: "Marketing and strategy", photo: "/team/gautam.webp", alt: "Gautam in a denim jacket and sunglasses, standing in a forest" },
  { name: "Preeti", role: "Social media and operations", photo: "/team/preeti.webp", alt: "Preeti smiling beside the Ganga with a camera in her hand" },
  { name: "Anand Siddhartha", role: "Films and creative direction", photo: "/team/anand-siddhartha.webp", alt: "Anand Siddhartha smiling in the mountains, holding a camera on a gimbal" },
];
