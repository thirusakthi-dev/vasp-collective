export interface Stage {
  num: string;
  title: string;
  description: string;
}

export interface MethodologyContent {
  sectionLabel: string;
  heading: string;
  rightLabel: string;
  stages: Stage[];
}

export const methodologyContent: MethodologyContent = {
  sectionLabel: "04 / METHODOLOGY",
  heading: "FROM OBSERVATION TO SPATIAL EXPERIENCE.",
  rightLabel: "FIVE-STAGE SEQUENCE",
  stages: [
    {
      num: "STAGE 01",
      title: "OBSERVE",
      description:
        "Understand the context, surroundings, people and spatial conditions.",
    },
    {
      num: "STAGE 02",
      title: "QUESTION",
      description:
        "Identify possibilities, constraints and opportunities for exploration.",
    },
    {
      num: "STAGE 03",
      title: "EXPLORE",
      description:
        "Investigate volume, axis, space, proportion, material and light.",
    },
    {
      num: "STAGE 04",
      title: "COMPOSE",
      description: "Develop a coherent spatial and architectural response.",
    },
    {
      num: "STAGE 05",
      title: "EXPERIENCE",
      description:
        "Consider how the resulting environment is perceived and experienced.",
    },
  ],
};
