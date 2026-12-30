export interface IdentityItem {
  label: string;
  description: string;
}

export interface IdentityContent {
  sectionLabel: string;
  heading: string;
  subheading: string;
  items: IdentityItem[];
}

export const identityContent: IdentityContent = {
  sectionLabel: "06 / OUR IDENTITY",
  heading: "VOLUME. AXIS. SPACE. PROPORTION.",
  subheading: "STUDIO IDENTITY DOCUMENT // ST-06",
  items: [
    {
      label: "VOLUME",
      description: "Understanding mass and depth.",
    },
    {
      label: "AXIS",
      description: "Establishing alignment and direction.",
    },
    {
      label: "SPACE",
      description: "Exploring void, enclosure and movement.",
    },
    {
      label: "PROPORTION",
      description: "Examining scale and relationships.",
    },
  ],
};
