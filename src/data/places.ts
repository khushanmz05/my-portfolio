export type Place = {
  name: string;
  country: string;
  flag: string;
  paragraphs: string[];
};

/** Everywhere I have lived, in order. */
export const places: Place[] = [
  {
    name: "Mozambique",
    country: "Mozambique",
    flag: "/flags/mz.svg",
    paragraphs: [
      "I was born and raised here, and it is where I first got curious about computers, less about using them than about why they broke.",
      "It is also where I did my first real IT work: six months as a technician in Tete after my first year at Epitech, covering hardware, Windows, printers, client networks, CCTV and support for people who just needed their machine to work.",
      "Most of that job was diagnosis, often with someone waiting. It taught me to debug under real constraints and to explain a fix in plain language.",
    ],
  },
  {
    name: "Malawi",
    country: "Malawi",
    flag: "/flags/mw.svg",
    paragraphs: [
      "I moved here for high school and stayed six years, finishing with an IGCSE.",
      "Six years away from home taught me to ask questions early instead of pretending I understood. I still try to work that way.",
    ],
  },
  {
    name: "Barcelona, Spain",
    country: "Spain",
    flag: "/flags/es.svg",
    paragraphs: [
      "I moved back to Mozambique after Malawi, then to Barcelona the same year, for Epitech. The first year was C, memory and a lot of debugging; since then I have moved into full-stack development and AI.",
      "I now build products end to end: React and Next.js interfaces, Node and Python APIs, and local models where they make sense. The systems foundation explains what the abstractions hide; the products are where I want to spend my time.",
    ],
  },
];
