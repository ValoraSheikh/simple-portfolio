export const site = {
  /** Replace these placeholders with your own details. */
  name: 'Aman',
  title: 'Aman | Personal Blog',
  description:
    "Aman's personal site: notes on building things, learning in public, and the occasional long-form post.",
  url: 'https://example.com',
  handle: '@aman',
  xUrl: 'https://x.com/aman',
  githubUrl: 'https://github.com/aman',
  intro: [
    'This is placeholder copy. Use this space to say what the site is about, who it is for, and why someone should stick around.',
    'A good intro is short: two or three paragraphs, written like you talk. It should sound like a person, not a landing page.',
    'From here you can link to your posts, your projects, or whatever else you are building in public.',
  ],
  who: {
    title: 'Who am I?',
    paragraphs: [
      'Replace this with a short bio. Where you have been, what you are doing now, and what you are working toward.',
      'Keep it honest and specific. One concrete detail is worth more than three adjectives.',
      'The about page is a good place to go deeper. This block is the handshake.',
    ],
    linkLabel: 'Read the full story',
    linkHref: '/about',
  },
} as const;

export const nav = [
  { label: 'Blog', href: '/blog' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
] as const;
