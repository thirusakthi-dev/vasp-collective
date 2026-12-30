export interface StudioOverviewContent {
  sectionLabel: string;
  heading: string;
  paragraphs: string[];
  disciplinaryFocus: string;
  disciplinaryValue: string;
  imageSrc: string;
  imageAlt: string;
  imageCaptionLabel: string;
  imageHeight: string;
}

export const studioOverviewContent: StudioOverviewContent = {
  sectionLabel: "01 / THE PRACTICE",
  heading: "A PRACTICE BUILT AROUND SPATIAL THINKING.",
  paragraphs: [
    "VASP Collective explores architecture through the relationship between volume, axis, space and proportion. The practice approaches design as an ongoing investigation into how environments are formed, perceived and experienced.",
    "Through conceptual exploration and architectural thinking, VASP examines the relationship between built form, light, material, movement and human experience.",
  ],
  disciplinaryFocus: "DISCIPLINARY FOCUS",
  disciplinaryValue: "ARCHITECTURE & SPATIAL DESIGN",
  imageSrc: "/images/cantilevered-pavilion.png",
  imageAlt:
    "Monochrome architectural threshold looking from cast concrete shadow into sunlit court",
  imageCaptionLabel: "FIG. ST-02 // SPATIAL THRESHOLD & LIGHT",
  imageHeight: "480px",
};
