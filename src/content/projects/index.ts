export interface Project {
  id: string;
  slug?: string;
  index: string;
  classification: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  height: string;
  footerLabel?: string;
  typology?: string;
  year?: string;
  location?: string;
  designQuestion?: string;
  designConcept?: string;
  spatialStrategy?: string;
  designDevelopmentItems?: Array<{
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
  }>;
  documentationImages?: Array<{
    src: string;
    alt: string;
    caption?: string;
    label?: string;
  }>;
}

export const projects: Project[] = [
  {
    id: 'study-01',
    slug: 'monolithic-pavilion',
    index: '001',
    classification: 'CONCEPTUAL STUDY',
    title: 'MONOLITHIC PAVILION',
    description:
      'Conceptual study of a concrete pavilion exploring cantilevered roof forms and axial entry.',
    image: '/images/cantilevered-pavilion.png',
    imageAlt: 'Architectural study 001: Monolithic Pavilion concrete pavilion',
    height: '460px',
    footerLabel: 'CONCEPTUAL STUDY',
    typology: 'Pavilion',
    designQuestion:
      'How does a single concrete slab define threshold, shadow, and axial entry without additional enclosure?',
    designConcept:
      'A monolithic concrete volume, cut and lifted to create a compressed entry threshold and sunlit court beyond. The cantilevered roof massing establishes a clear axis while the shadow threshold modulates light and depth.',
    spatialStrategy:
      'Volume is subtracted from a solid block to create a covered entry zone, while the lifted roof plane maintains visual connection between interior court and exterior approach.',
    designDevelopmentItems: [
      {
        title: 'Initial massing',
        description:
          'Solid concrete volume establishing the primary geometric field and axial relationship.',
        image: '/images/cantilevered-pavilion.png',
        imageAlt: 'Monolithic Pavilion initial massing study',
      },
      {
        title: 'Subtractive carving',
        description:
          'Volume removed from the base to create a compressed entry threshold and covered circulation zone.',
      },
      {
        title: 'Material & structure',
        description:
          'Cast concrete as primary material; cantilevered roof plane supported by minimal structural intervention.',
      },
    ],
    documentationImages: [
      {
        src: '/images/cantilevered-pavilion.png',
        alt: 'Monolithic Pavilion primary plate',
        caption: 'Cantilevered concrete roof massing with shadow threshold',
        label: 'PLATE 01 // PRIMARY',
      },
    ],
  },
  {
    id: 'study-02',
    slug: 'the-void-between',
    index: '002',
    classification: 'CONCEPTUAL STUDY',
    title: 'THE VOID BETWEEN',
    subtitle: 'VERTICAL LIGHT & SUBTRACTION',
    image: '/images/vertical-void-atrium.png',
    imageAlt:
      'Architectural study 002: The Void Between vertical concrete form',
    height: '420px',
  },
  {
    id: 'study-03',
    slug: 'objects-of-scale',
    index: '003',
    classification: 'CONCEPTUAL STUDY',
    title: 'OBJECTS OF SCALE',
    subtitle: 'ANODIZED ALUMINUM, SILVER & CONCRETE MODEL',
    description:
      'Material study of anodized aluminum, brushed silver, and cast concrete.',
    image: '/images/metallic-concrete-scale-model.png',
    imageAlt:
      'Architectural study 003: Objects of Scale black, silver and concrete model',
    height: '200px',
  },
];
