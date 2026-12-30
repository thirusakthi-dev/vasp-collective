export interface HomeProject {
  id: string;
  index: string;
  classification: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  height: string;
  footerLabel?: string;
}

export const homeProjects: HomeProject[] = [
  {
    id: "study-01",
    index: "001",
    classification: "SPATIAL STUDY",
    title: "MONOLITHIC PAVILION",
    description:
      "Placeholder study exploring cantilevered concrete roof massing, compressed shadow thresholds, and axial entry.",
    image: "/images/cantilevered-pavilion.png",
    imageAlt: "Placeholder architectural study 001: Monolithic Pavilion cantilevered concrete structure",
    height: "460px",
    footerLabel: "PLACEHOLDER STUDY",
  },
  {
    id: "study-02",
    index: "002",
    classification: "SPATIAL STUDY",
    title: "THE VOID BETWEEN",
    subtitle: "VERTICAL LIGHT & SUBTRACTION",
    image: "/images/vertical-void-atrium.png",
    imageAlt: "Placeholder architectural study 002: The Void Between vertical concrete atrium",
    height: "420px",
  },
  {
    id: "study-03",
    index: "003",
    classification: "EXPERIMENTAL STUDY",
    title: "OBJECTS OF SCALE",
    subtitle: "ANODIZED ALUMINUM, SILVER & CONCRETE MODEL",
    description:
      "Placeholder material study in anodized aluminum, brushed silver, and cast concrete.",
    image: "/images/metallic-concrete-scale-model.png",
    imageAlt: "Placeholder architectural study 003: Objects of Scale black, silver and concrete model",
    height: "360px",
  },
];