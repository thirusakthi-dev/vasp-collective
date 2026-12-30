/**
 * VASP Collective — Contact page content.
 * Editable contact content and enquiry options. No invented contact details;
 * the direct channel remains a clearly marked placeholder.
 */

export interface EnquiryOption {
  value: string;
  label: string;
}

export interface StudioDatum {
  label: string;
  value: string;
}

export interface ContactContent {
  sectionLabel: string;
  heading: string;
  description: string;
  studioData: StudioDatum[];
  enquiryOptions: EnquiryOption[];
  defaultEnquiryType: string;
  disclosure: string;
  messages: {
    statusReady: string;
    statusValidation: string;
    statusPrepared: string;
    errorName: string;
    errorEmail: string;
    errorBrief: string;
    confirmationHeading: string;
    confirmationSubheading: string;
    confirmationNote: string;
    summarySender: string;
    summaryClassification: string;
    resetLabel: string;
    submitLabel: string;
  };
  closing: {
    sectionLabel: string;
    heading: string;
    worksLink: { label: string; href: string };
  };
}

export const contactContent: ContactContent = {
  sectionLabel: "CONTACT / 01",
  heading: "LET'S CREATE SOMETHING SPATIAL.",
  description:
    "For architectural enquiries, collaborations and conversations about space, form and ideas, write to the studio.",
  studioData: [
    { label: "PRACTICE", value: "VASP COLLECTIVE" },
    { label: "FOUNDED BY", value: "VISHNU VARSHITH" },
    { label: "LOCATION", value: "CHENNAI, INDIA" },
    {
      label: "INSTAGRAM",
      value: "@VASPCOLLECTIVE",
    },
    {
      label: "DIRECT CHANNEL",
      value: "[STUDIO MAIL — PLACEHOLDER]",
    },
  ],
  enquiryOptions: [
    { value: "Architecture", label: "ARCHITECTURE" },
    { value: "Spatial Design", label: "SPATIAL DESIGN" },
    { value: "Collaboration", label: "COLLABORATION" },
    { value: "General Enquiry", label: "GENERAL ENQUIRY" },
  ],
  defaultEnquiryType: "Architecture",
  disclosure:
    "LOCAL BRIEF VALIDATION // NO LIVE SERVER ENDPOINT CONNECTED",
  messages: {
    statusReady: "STATUS / READY FOR TRANSMISSION",
    statusValidation: "STATUS / VALIDATION REQUIRED",
    statusPrepared: "STATUS / BRIEF PREPARED (LOCAL PREVIEW)",
    errorName: "REQUIRED: ENTER NAME OR PRACTICE",
    errorEmail: "REQUIRED: ENTER A VALID ELECTRONIC MAIL ADDRESS",
    errorBrief: "REQUIRED: PROVIDE SPATIAL BRIEF OR SITE CONTEXT",
    confirmationHeading: "BRIEF RECORD // PREPARED LOCALLY",
    confirmationSubheading: "PREVIEW STATE",
    confirmationNote:
      "Your spatial brief has passed validation and is formatted below. Because this interface is a static architectural prototype without a connected mail server, no live transmission was sent.",
    summarySender: "SENDER",
    summaryClassification: "CLASSIFICATION",
    resetLabel: "EDIT OR NEW BRIEF",
    submitLabel: "TRANSMIT ENQUIRY",
  },
  closing: {
    sectionLabel: "03 / CLOSING DATUM",
    heading: "EVERY CONVERSATION BEGINS WITH AN IDEA.",
    worksLink: { label: "VIEW SELECTED WORKS →", href: "/works" },
  },
};
