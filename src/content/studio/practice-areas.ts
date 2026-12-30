export interface PracticeArea {
  num: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PracticeAreasContent {
  sectionLabel: string;
  heading: string;
  rightLabel: string;
  disciplinaryMatrixTitle: string;
  disciplinaryMatrixDescription: string;
  practices: PracticeArea[];
}

export const practiceAreasContent: PracticeAreasContent = {
  sectionLabel: "02 / CAPABILITIES",
  heading: "AREAS OF PRACTICE",
  rightLabel: "STUDIO POSITIONING // ST-02",
  disciplinaryMatrixTitle: "DISCIPLINARY MATRIX",
  disciplinaryMatrixDescription:
    "Four interconnected modes of architectural inquiry—ranging from spatial organisation and built form to conceptual studies and design research.",
  practices: [
    {
      num: "01",
      title: "ARCHITECTURE",
      subtitle: "FORM & ORGANISATION",
      description:
        "Exploring architectural form, spatial organisation, massing and relationships between built and open space.",
    },
    {
      num: "02",
      title: "SPATIAL DESIGN",
      subtitle: "MOVEMENT & MATERIAL",
      description:
        "Investigating how people interact with environments through movement, light, material and spatial experience.",
    },
    {
      num: "03",
      title: "CONCEPTUAL EXPLORATION",
      subtitle: "GEOMETRIC STUDIES",
      description:
        "Developing spatial ideas, architectural concepts, geometric studies and experimental design directions.",
    },
    {
      num: "04",
      title: "DESIGN RESEARCH",
      subtitle: "PROPORTION & THEORY",
      description:
        "Exploring proportion, material relationships, architectural references and the ideas that inform spatial design.",
    },
  ],
};
