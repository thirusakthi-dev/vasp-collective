export interface Differentiator {
  num: string;
  label: string;
  title: string;
  description: string;
}

export interface DistinctionContent {
  sectionLabel: string;
  heading: string;
  subtitle: string;
  buttonLabel: string;
  differentiators: Differentiator[];
  imageSrc: string;
  imageAlt: string;
  imageCaptionLabel: string;
  imageCaption: string;
  imageHeight: string;
}

export const distinctionContent: DistinctionContent = {
  sectionLabel: "03 / OUR DISTINCTION",
  heading: "DESIGN BEGINS WITH A DIFFERENT WAY OF SEEING.",
  subtitle: "DESIGN POSITIONING",
  buttonLabel: "SHOW DATUM LINES",
  differentiators: [
    {
      num: "01",
      label: "PERCEPTION",
      title: "EXPERIENCE BEFORE FORM",
      description:
        "Understanding space through the way people experience it, rather than considering geometry alone.",
    },
    {
      num: "02",
      label: "INQUIRY",
      title: "SPATIAL EXPERIMENTATION",
      description:
        "Questioning conventional relationships between volume, axis, void and proportion.",
    },
    {
      num: "03",
      label: "DURATION",
      title: "TIME AND PERCEPTION",
      description:
        "Considering how natural light, materials, movement and memory influence the experience of a space over time.",
    },
    {
      num: "04",
      label: "ORIGIN",
      title: "OBSERVATION-LED THINKING",
      description:
        "Beginning with observation, questions and spatial understanding before developing a design response.",
    },
  ],
  imageSrc: "/images/metallic-concrete-scale-model.png",
  imageAlt:
    "Weathered architectural concrete and brushed steel joint showing light and time",
  imageCaptionLabel: "FIG. ST-04 // MATERIAL & DURATION",
  imageCaption: "MATERIAL & TIME // DATUM",
  imageHeight: "440px",
};
