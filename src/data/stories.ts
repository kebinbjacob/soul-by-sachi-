export type PlateTone = 'alabaster' | 'linen' | 'stone' | 'mist';

export type PlateAspectRatio = '4/5' | '3/4' | '4/3' | '3/2' | '16/10' | '1/1';

export type PlatePlacement =
  | 'hero'
  | 'centered'
  | 'offset-left'
  | 'offset-right'
  | 'wide';

export interface StoryPlate {
  id: string;
  plateNumber: string;
  src?: string;
  alt: string;
  aspectRatio: PlateAspectRatio;
  placement: PlatePlacement;
  tone: PlateTone;
  pairWithNext?: boolean;
}

export interface Story {
  index: string;
  slug: string;
  title: string;
  poetry: string;
  cover: {
    src?: string;
    alt: string;
    aspectRatio: PlateAspectRatio;
    tone: PlateTone;
  };
  plates: StoryPlate[];
}

export const stories: Story[] = [
  {
    index: '01',
    slug: 'before-the-world',
    title: 'Before the World',
    poetry:
      'Before the world became familiar, before words found their meaning, there was only warmth, quietness and the gentle wonder of existence.',
    cover: {
      // src: '/photos/P1680108.jpg',
      alt: 'Newborn sleeping peacefully wrapped in draped white linen',
      aspectRatio: '3/4',
      tone: 'alabaster',
    },
    plates: [
      {
        id: 'btw-01',
        plateNumber: 'Plate I',
        // src: '/photos/P1500783-2.jpg',
        alt: 'Black-and-white study of a sleeping newborn nestled in soft white linen',
        aspectRatio: '4/3',
        placement: 'hero',
        tone: 'linen',
      },
      {
        id: 'btw-02',
        plateNumber: 'Plate II',
        // src: '/photos/P1680108.jpg',
        alt: 'Monochrome portrait of a newborn resting in flowing knit linen',
        aspectRatio: '3/4',
        placement: 'offset-left',
        tone: 'alabaster',
      },
      {
        id: 'btw-03',
        plateNumber: 'Plate III',
        // src: '/photos/P1710529-Edit.jpg',
        alt: 'Quiet black-and-white portrait of a newborn resting against soft white fabric',
        aspectRatio: '3/4',
        placement: 'offset-right',
        tone: 'stone',
      },
    ],
  },
  {
    index: '02',
    slug: 'little-universes',
    title: 'Little Universes',
    poetry:
      'Within those tiny hands rests an entire lifetime of possibilities. A world yet to be discovered, held for a moment within another’s embrace.',
    cover: {
      // src: '/photos/P1500816-2.jpg',
      alt: 'Close-up black-and-white study of tiny newborn fingers holding a parent’s finger',
      aspectRatio: '3/4',
      tone: 'linen',
    },
    plates: [
      {
        id: 'lu-01',
        plateNumber: 'Plate I',
        // src: '/photos/P1600283.jpg',
        alt: 'Overhead study of a sleeping newborn in natural skin tones wrapped in white knit',
        aspectRatio: '4/3',
        placement: 'hero',
        tone: 'stone',
      },
      {
        id: 'lu-02',
        plateNumber: 'Plate II',
        // src: '/photos/P1500816-2.jpg',
        alt: 'Delicate newborn fingers resting around a parent’s finger in monochrome',
        aspectRatio: '3/4',
        placement: 'offset-left',
        tone: 'mist',
        pairWithNext: true,
      },
      {
        id: 'lu-03',
        plateNumber: 'Plate III',
        // src: '/photos/P1500778-2.jpg',
        alt: 'Intimate black-and-white detail of tiny newborn toes and soft limb',
        aspectRatio: '3/4',
        placement: 'offset-right',
        tone: 'alabaster',
      },
    ],
  },
  {
    index: '03',
    slug: 'in-the-quiet',
    title: 'In the Quiet',
    poetry:
      'Somewhere between a breath and a dream, life reveals its softest form. Nothing to prove, nothing to become. Simply existing.',
    cover: {
      // src: '/photos/P1630210.jpg',
      alt: 'Swaddled newborn sleeping peacefully in natural soft light',
      aspectRatio: '3/4',
      tone: 'stone',
    },
    plates: [
      {
        id: 'itq-01',
        plateNumber: 'Plate I',
        // src: '/photos/P1630150-Edit.jpg',
        alt: 'Sleeping newborn curled beside a small knitted bear in quiet daylight',
        aspectRatio: '3/4',
        placement: 'hero',
        tone: 'mist',
      },
      {
        id: 'itq-02',
        plateNumber: 'Plate II',
        // src: '/photos/P1630200.jpg',
        alt: 'Newborn resting calmly on soft linen in gentle natural tones',
        aspectRatio: '3/4',
        placement: 'offset-left',
        tone: 'linen',
        pairWithNext: true,
      },
      {
        id: 'itq-03',
        plateNumber: 'Plate III',
        // src: '/photos/P1630210.jpg',
        alt: 'Wrapped newborn sleeping in stillness against soft white fleece',
        aspectRatio: '3/4',
        placement: 'offset-right',
        tone: 'alabaster',
      },
    ],
  },
  {
    index: '04',
    slug: 'where-love-begins',
    title: 'Where Love Begins',
    poetry:
      'Long before a name could be spoken or a smile could be returned, there was a love that asked for nothing and gave everything.',
    cover: {
      // src: '/photos/P1690335.jpg',
      alt: 'Intimate black-and-white portrait of parents leaning close over their newborn',
      aspectRatio: '3/4',
      tone: 'mist',
    },
    plates: [
      {
        id: 'wlb-01',
        plateNumber: 'Plate I',
        // src: '/photos/P1690335.jpg',
        alt: 'Low-key monochrome portrait of mother and father watching over their sleeping baby',
        aspectRatio: '3/4',
        placement: 'hero',
        tone: 'alabaster',
      },
      {
        id: 'wlb-02',
        plateNumber: 'Plate II',
        // src: '/photos/P1510061-2.jpg',
        alt: 'Luminous window-lit black-and-white portrait of parents cradling their newborn',
        aspectRatio: '3/4',
        placement: 'offset-left',
        tone: 'linen',
        pairWithNext: true,
      },
      {
        id: 'wlb-03',
        plateNumber: 'Plate III',
        // src: '/photos/P1510114.jpg',
        alt: 'Father kissing mother’s forehead as they hold their sleeping baby close',
        aspectRatio: '3/4',
        placement: 'offset-right',
        tone: 'stone',
      },
    ],
  },
];

export function getStoryBySlug(slug: string | undefined): Story | undefined {
  return stories.find((story) => story.slug === slug);
}

export function getAdjacentStories(slug: string): {
  previous: Story | undefined;
  next: Story | undefined;
} {
  const index = stories.findIndex((story) => story.slug === slug);
  if (index === -1) {
    return { previous: undefined, next: undefined };
  }
  return {
    previous: index > 0 ? stories[index - 1] : undefined,
    next: index < stories.length - 1 ? stories[index + 1] : undefined,
  };
}
