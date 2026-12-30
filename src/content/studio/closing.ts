export interface ClosingButton {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface ClosingContent {
  sectionLabel: string;
  heading: string;
  description: string;
  buttons: ClosingButton[];
}

export const closingContent: ClosingContent = {
  sectionLabel: "08 / TRANSITION",
  heading: "LET&#39;S EXPLORE WHAT SPACE CAN BECOME.",
  description:
    "For architectural enquiries, design conversations and collaborations, connect with VASP Collective.",
  buttons: [
    { label: "EXPLORE WORKS", href: "/works", variant: "primary" },
    { label: "CONTACT THE STUDIO", href: "/contact", variant: "secondary" },
  ],
};
