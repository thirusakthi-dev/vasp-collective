export interface FounderProfile {
  label: string;
  value: string;
}

export interface FounderContent {
  sectionLabel: string;
  heading: string;
  rightLabel: string;
  portraitCaptionLabel: string;
  portraitCaption: string;
  portraitHeight: string;
  name: string;
  role: string;
  paragraphs: string[];
  profileGrid: FounderProfile[];
}

export const founderContent: FounderContent = {
  sectionLabel: "05 / FOUNDER",
  heading: "THE PERSON BEHIND THE PRACTICE.",
  rightLabel: "VERIFIED PROFILE",
  portraitCaptionLabel: "PORTRAIT FRAME // PLACEHOLDER",
  portraitCaption: "ST-05",
  portraitHeight: "360px",
  name: "VISHNU VARSHITH",
  role: "FOUNDER — VASP COLLECTIVE",
  paragraphs: [
    "Vishnu Varshith founded VASP Collective around an interest in architecture, spatial relationships and the experience of built environments.",
    "His vision for the practice is expressed through the exploration of volume, axis, space and proportion, with an emphasis on observation, experimentation and spatial perception.",
  ],
  profileGrid: [
    { label: "ROLE", value: "FOUNDER" },
    { label: "PRACTICE", value: "VASP COLLECTIVE" },
    { label: "BASE", value: "CHENNAI, INDIA" },
  ],
};
