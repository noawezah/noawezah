import { portfolioDeviceModels, type DeviceSceneLayout } from '@/lib/device-models';

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  location: string;
  title: string;
  subtitle: string;
  description: string;
  focus: readonly string[];
  venue: string;
  venueAlt: string;
  /** Optional work-list photograph, separate from the device-scene background. */
  workThumbnail?: string;
  desktop: string | null;
  mobile: string | null;
  url: string;
  status: string;
  scene: DeviceSceneLayout;
};

export const email = 'MadeBy@noawezah.ro';
export const contra = 'https://contra.com/ahad_99df5l7h/work?r=ahad_99df5l7h';
export const projects = [
  {
    slug: 'pebble', number: '01', name: 'PEBBLE', category: 'CAFÉ', location: 'Bucharest / Café',
    title: 'A slower kind of morning.', subtitle: 'A warmer digital welcome.',
    description: 'A warm, bilingual home for a neighbourhood café. Cream and charcoal, the café’s own snail identity, and layered photography bring its unhurried atmosphere online, with the menu and visit information close at hand.',
    focus: ['A warm cream-and-charcoal identity', 'Romanian and English experiences', 'A clear menu and route to the café'],
    venue: '/images/pebble-interior-20261019.webp', venueAlt: 'Pebble café interior with charcoal brick, hanging greenery, an ivory coffee counter, and sunlit windows',
    workThumbnail: '/images/pebble-thumbnail-20261019.webp',
    desktop: '/images/pebble-laptop-hero-20261128.webp', mobile: '/images/pebble-phone-hero-20261128.webp',
    scene: { composition: 'left', backgroundPosition: '50% 48%', mobileBackgroundPosition: '59% 45%', photoAnchored: true, backgroundBrightness: .92, models: portfolioDeviceModels },
    url: 'https://pebble2.vercel.app/', status: 'Nearing completion',
  },
  {
    slug: 'urbanist', number: '02', name: 'URBANIST', category: 'BAR', location: 'Bucharest / Sound house',
    title: 'Sound, culture, and late nights.', subtitle: 'An identity with a pulse.',
    description: 'A place in between coffee, culture, and after hours. The website gives its different scenes one shared home, with the menu, music, and location close at hand.',
    focus: ['An expressive visual identity', 'A menu made to explore', 'Sound, culture, and practical details'],
    venue: '/images/urbanist-location-20261014.webp', venueAlt: 'The Urbanist interior with timber tables, custom speakers, and the violet mezzanine',
    workThumbnail: '/images/urbanist-thumbnail-retouched-v2.webp',
    desktop: '/images/urbanist-laptop-hero-v4.webp', mobile: '/images/urbanist-phone-hero-v3.webp',
    scene: { composition: 'right', backgroundPosition: '50% 50%', mobileBackgroundPosition: '77% 50%', photoAnchored: true, backgroundBrightness: 1, models: portfolioDeviceModels },
    url: 'https://urbanist2.vercel.app/', status: 'Selected project',
  },
  {
    slug: 'twenty-eight', number: '03', name: 'TWENTY EIGHT', category: 'CAFÉ', location: 'Bucharest / Twenty Eight Caffee',
    title: 'Lanterns, colour, and Câmpineanu.', subtitle: 'A digital identity shaped around the room.',
    description: 'An independent Romanian-first website concept for Twenty Eight Caffee on Ion Câmpineanu. Painted flowers, hanging lanterns and embroidered details shape the visual direction, while a photo gallery, drinks overview and clear visit information bring the experience together.',
    focus: ['A distinctive visual identity', 'A photo gallery shaped around the space', 'Clear information for a visit'],
    venue: '/images/twenty-eight-doorway-clean.webp', venueAlt: 'Twenty Eight Caffee’s open doorway, painted floral surround, tiled floor and guests seated beneath lanterns',
    workThumbnail: '/images/twenty-eight-thumbnail-20261128.webp',
    desktop: '/images/twenty-eight-laptop-hero-20261128.webp', mobile: '/images/twenty-eight-phone-hero-20261128.webp',
    scene: { composition: 'left', backgroundPosition: '50% 50%', mobileBackgroundPosition: '50% 50%', photoAnchored: true, backgroundBrightness: 1, models: portfolioDeviceModels },
    url: 'https://twentyeight-two.vercel.app/', status: 'Concept project',
  },
] as const satisfies readonly Project[];

export function getNextProject(slug: string): Project {
  const index = projects.findIndex(project => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
