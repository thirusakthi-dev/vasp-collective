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
    id: 'study-04',
    slug: 'the-light-threshold',
    index: '004',
    classification: 'CONCEPTUAL STUDY',
    title: 'THE LIGHT THRESHOLD',
    subtitle: 'CONCRETE, APERTURE & SHADOW',
    description:
      'A spatial study exploring the architectural threshold through concrete apertures and a single vertical light well. The project investigates how light becomes spatial material—defining entry, modulating shadow, and establishing rhythm without additional enclosure.',
    image: '/images/cantilevered-pavilion.png',
    imageAlt:
      'Architectural study 004: The Light Threshold concrete volume with vertical light well and shadowed apertures',
    height: '460px',
    footerLabel: 'CONCEPTUAL STUDY',
    typology: 'Spatial Study',
    year: '2026',
    location: 'Chennai, India (Conceptual Study)',
    designQuestion:
      'How does a single concrete volume define architectural threshold through the modulation of light alone, without relying on additional enclosure or partition?',
    designConcept:
      'The project begins with a simple premise: that light itself can function as an architectural element capable of defining space, establishing hierarchy, and choreographing movement. Rather than relying on walls or partitions to create threshold, the study proposes a concrete volume pierced by a series of precisely calculated apertures. Each opening frames a specific quality of light—direct, diffused, or raking—transforming the passage of time into a spatial event.\n\nThe central intervention is a vertical light well that cuts through the full height of the volume. This aperture acts as both structural spine and atmospheric device, drawing daylight deep into the interior while casting a shifting shadow that moves across the concrete surfaces throughout the day. The relationship between solid and void becomes the primary design language: the concrete mass provides weight and permanence, while the apertures introduce lightness, air, and temporal change.\n\nLight is treated not as decoration but as material. The thickness of each aperture edge determines the sharpness of the shadow cast; the depth of each recess controls the duration of illumination. As the sun moves across the sky, the interior is gradually lit by a sequence of changing light conditions, making time itself perceptible within the built form.',
    spatialStrategy:
      'The spatial organization follows a sequence of thresholds. Approaching from the exterior, the first aperture frames a compressed entry—light is deliberately restricted, creating anticipation before the volume is fully revealed. Moving inward, the space opens toward the central light well, where illumination is at its most intense and the concrete walls dissolve into brightness.\n\nThe upper level is defined by a series of smaller, high-level openings that wash the ceiling plane with indirect, diffuse light. This creates a sense of weightlessness despite the substantial mass of the concrete structure. The interplay between the heavy base and the luminous upper volume establishes a clear spatial hierarchy: the ground condition is grounded and compressive, while the upper condition is open and atmospheric.\n\nCirculation is minimal and intentional. A single axial path leads from the compressed entry through the illuminated court to a contemplative terminus at the base of the light wall. Each step in the sequence is marked by a distinct lighting condition—from shadow to direct light, from direct to diffused—reinforcing the architectural experience of threshold as a graduated condition rather than a binary boundary.',
    designDevelopmentItems: [
      {
        title: 'Solid massing',
        description:
          'A single concrete block establishes the primary geometric field and the axial relationship between entry, court, and light well.',
        image: '/images/cantilevered-pavilion.png',
        imageAlt: 'The Light Threshold initial massing study',
      },
      {
        title: 'Aperture calibration',
        description:
          'Openings are cut through the volume at precise depths and angles, each calibrated to frame a specific quality of light at a particular time of day.',
        image: '/images/vertical-void-atrium.png',
        imageAlt: 'The Light Threshold aperture calibration study',
      },
      {
        title: 'Vertical light well',
        description:
          'A full-height vertical aperture serves as the primary source of natural illumination and the organizing element of the plan, drawing light deep into the interior.',
        image: '/images/architecture-light-concrete.png',
        imageAlt: 'The Light Threshold vertical light well study',
      },
      {
        title: 'Material resolution',
        description:
          'Board-formed concrete is left as the sole finish material, with the formwork texture exposed to modulate the reflection and absorption of light across the surfaces.',
        image: '/images/weathered-concrete-patina.png',
        imageAlt: 'The Light Threshold material texture study',
      },
    ],
    documentationImages: [
      {
        src: '/images/cantilevered-pavilion.png',
        alt: 'The Light Threshold primary architectural plate',
        caption: 'Concrete volume with primary aperture and shadow threshold',
        label: 'PLATE 01 // PRIMARY',
      },
      {
        src: '/images/vertical-void-atrium.png',
        alt: 'The Light Threshold light well section',
        caption: 'Vertical light well drawing daylight into the interior volume',
        label: 'PLATE 02 // LIGHT WELL',
      },
      {
        src: '/images/metallic-concrete-scale-model.png',
        alt: 'The Light Threshold material study',
        caption: 'Board-formed concrete texture and aperture edge detail',
        label: 'PLATE 03 // MATERIAL',
      },
      {
        src: '/images/architecture-light-concrete.png',
        alt: 'The Light Threshold atmospheric view',
        caption: 'Diffused light washing the upper ceiling plane',
        label: 'PLATE 04 // ATMOSPHERE',
      },
      {
        src: '/images/weathered-concrete-patina.png',
        alt: 'The Light Threshold shadow study',
        caption: 'Raking shadow across concrete surfaces at late afternoon',
        label: 'PLATE 05 // SHADOW',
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
