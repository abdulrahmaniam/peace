export type Project = {
  id: string
  name: string
  eyebrow: string
  role: string
  status: string
  description: string
  href?: string
  accent: string
  featured?: boolean
}

export const featuredProjects: Project[] = [
  {
    id: 'peace-projection',
    name: 'Peace Projection',
    eyebrow: 'The central mission',
    role: 'Founder · Design · Development · Research · Leadership',
    status: 'Live · Evolving',
    description:
      'A student-led digital resistance helping Muslims reclaim focus, question normalized online habits, and build a life directed by faith instead of feeds.',
    href: 'https://peaceprojection.netlify.app/',
    accent: '#43e6c5',
    featured: true,
  },
  {
    id: 'opinion-poll',
    name: 'OpinionPoll',
    eyebrow: 'Surveys, reconsidered',
    role: 'Founder · Product direction · Development',
    status: 'Live · In development',
    description:
      'A survey platform for organizations that need faster creation, deeper customization, and AI-assisted response intelligence not another lifeless form.',
    href: 'https://opinionpoll.pk/',
    accent: '#9bd2ff',
    featured: true,
  },
  {
    id: 'dynamic-geek',
    name: 'Dynamic Geek',
    eyebrow: 'A home for product work',
    role: 'Company · Product work · Technology',
    status: 'Site maintenance',
    description:
      'A technology company and working ground for digital products, experiments, and collaborations. The public website is currently being repaired.',
    href: 'https://dynamicgeek.net/',
    accent: '#e8fd91',
    featured: true,
  },
]

export const venture: Project = {
  id: 'vibelogics',
  name: 'VibeLogics',
  eyebrow: 'The business side',
  role: 'Co-founder',
  status: 'Active company',
  description:
    'An Islamabad-based technology company working across software, IT services, cloud, security, and product development.',
  href: 'https://vibelogics.com/',
  accent: '#c7b9ff',
}

export const labProjects: Project[] = [
  {
    id: 'taqwa',
    name: 'Taqwa',
    eyebrow: 'Habit companion',
    role: 'Concept · Mobile product',
    status: 'Complete, Classified',
    description:
      'An application that helps you build a habit of daily reflection and self-accountability, with a focus on spiritual growth and personal development.',
    accent: '#e9c46a',
  },
  {
    id: 'study-vault',
    name: 'StudyVault',
    eyebrow: 'Collaborative study',
    role: 'React Native Application',
    status: 'Archived but public',
    description:
      'A mobile application that allows students to be able to access all the study platforms in one place, including websites, resources and AI study Assistants',
    href: 'https://github.com/peacelover3/StudyVault',
    accent: '#84a7ff',
  },
  {
    id: 'pixel-dash',
    name: 'PixelDash',
    eyebrow: 'Game jam build',
    role: 'Game development',
    status: 'Completed experiment',
    description:
      'A compact game-jam project: a reminder that learning can happen by shipping something playful and small.',
    href: 'https://peacelover3.itch.io/pixelsdash',
    accent: '#ff9b8f',
  },
  {
    id: 'space-venture',
    name: 'SpaceVenture',
    eyebrow: 'Interactive fiction',
    role: 'Game experiment',
    status: 'Public build',
    description:
      'A personalized space-adventure game exploring choice, atmosphere, and interactive storytelling.',
    href: 'https://space-wars-phi.vercel.app/',
    accent: '#72ddf7',
  },
  {
    id: 'ioai',
    name: 'IOAI',
    eyebrow: 'Web experiment',
    role: 'Exploration',
    status: 'Public',
    description:
      'One of the smaller public experiments in a much wider private and local archive of things built to test an idea.',
    href: 'https://ioaipak.netlify.app/',
    accent: '#d8f3a7',
  },
  // {
  //   id: 'Shadows',
  //   name: 'Shadows',
  //   eyebrow: 'My team',
  //   role: 'Team Website',
  //   status: 'Public',
  //   description:
  //     'One of the very first websites I made, This one was for my Minrcraft team, Shadows. Be ready to wait it is slow as heck',
  //   href: 'https://shadowsop.netlify.app/',
  //   accent: '#b7f3a7',
  // },
]
