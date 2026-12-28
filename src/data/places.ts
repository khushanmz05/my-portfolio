export type Place = {
  name: string;
  when: string;
  paragraphs: string[];
};

/** Everywhere I have lived, in order. */
export const places: Place[] = [
  {
    name: "Mozambique",
    when: "Until 2018, and back in 2025",
    paragraphs: [
      "I was born and raised here, and it is where I first got curious about computers, less about using them than about why they broke.",
      "It is also where I did my first real IT work: six months as a technician in Tete after my first year at Epitech, covering hardware, Windows, printers, client networks, CCTV and support for people who just needed their machine to work.",
      "Most of that job was diagnosis, often with someone waiting. It taught me to debug under real constraints and to explain a fix in plain language.",
    ],
  },
  {
    name: "Malawi",
    when: "2018 to 2024",
    paragraphs: [
      "I moved here for high school and stayed six years, finishing with an IGCSE.",
      "Six years away from home taught me to ask questions early instead of pretending I understood. I still try to work that way.",
    ],
  },
  {
    name: "Barcelona, Spain",
    when: "Since 2024",
    paragraphs: [
      "I moved back to Mozambique after Malawi, then to Barcelona the same year, for Epitech. The first year was C, memory and a lot of debugging; since then I have moved into full-stack development and AI.",
      "I now build products end to end: React and Next.js interfaces, Node and Python APIs, and local models where they make sense. The systems foundation explains what the abstractions hide; the products are where I want to spend my time.",
    ],
  },
];
