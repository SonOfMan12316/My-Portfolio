export interface ProjectInterface {
  title: string
  about: string
  /** Short caption for the work tile; falls back to the first sentence of `about`. */
  tagline?: string
  /** Shape of the tile media. Inferred from the mobile flags when omitted. */
  orientation?: 'landscape' | 'portrait'
  technologies: Array<string>
  image: string
  link: string
  github?: string
  categories: Array<string>
  featured?: boolean
  liveOnMobile?: boolean
  video?: string
  /** Show `image` as an app screenshot inside a phone frame on a gradient ground. */
  phoneMockup?: boolean
  /** Colour of the gradient ground behind the phone. Defaults to 'red'. */
  mockupTheme?: 'red' | 'ember'
  appStore?: string
  playStore?: string
}

export const projects: ProjectInterface[] = [
  {
    title: 'Fellowr',
    tagline: 'A church community app for small and mid-sized churches across Africa.',
    about:
      'Fellowr helps people stay close to their church community from their phone. Members find and follow their church, read its posts and announcements, register and pay for events, and give securely through Paystack. The Bible is built in too, with a Verse of the Day every morning and the church\'s own daily devotional delivered at the hour each member chooses. Church leaders can set up their organisation on the app so members can find them and stay engaged.',
    technologies: ['React Native', 'Paystack'],
    image: '/projects/fellowr.webp',
    phoneMockup: true,
    mockupTheme: 'ember',
    link: '',
    liveOnMobile: true,
    appStore: 'https://apps.apple.com/ng/app/fellowr-your-church-app/id6761137015',
    playStore: 'https://play.google.com/store/apps/details?id=app.famverse.fellowr',
    categories: ['Production', 'Mobile', 'Full Stack'],
    featured: false,
  },
  {
    title: 'Fémi & Ifeoma Cat Café',
    about:
      'A booking platform I built for a cat café in Surulere, Lagos. Customers book timed visits and co-working days online and pay when they book, while an admin dashboard lets staff manage sessions, bookings and availability. I built the whole product: the marketing site, the booking flow, online payments, authentication with an admin role, and the database.',
    technologies: ['Next.js', 'Neon', 'Prisma', 'Paystack'],
    image: '/projects/femi-and-ifeoma.webp',
    video: '/projects/femi-and-ifeoma.mp4',
    link: 'https://femi-and-ifeoma.vercel.app/',
    categories: ['In progress', 'Product', 'Web', 'Full Stack'],
    featured: false,
  },
  {
    title: 'Mizar Eridanus Group',
    about:
      'Websites for Mizar Eridanus Holdings, a Lagos-based group with businesses in energy, food and consumer goods, and home services. I built the group site and the sites for three of its companies: Mizar Eridanus Energy for fuel supply and distribution, Mizar Amazing Foods for food and beverage products, and Handyman Services Nigeria for home repair and maintenance with online booking.',
    technologies: ['WordPress', 'Cloudflare Workers'],
    image: '/projects/mizar-eridanus.webp',
    video: '/projects/mizar-eridanus.mp4',
    link: 'https://mizareridanus.com',
    categories: ['Production', 'Web'],
    featured: false,
  },
  {
    title: 'IntelliQuest',
    about:
      'IntelliQuest is a school management and AI learning platform I built for Nigerian secondary schools. Schools use it to run academics, fees, and exams; students use it to prep for JAMB, WAEC, and NECO with an AI tutor called Clara. The tricky part was shipping two separate products from one codebase: a B2B school portal and a B2C study app, without them stepping on each other.',
    technologies: ['Next.js', 'TypeScript', 'Express.js'],
    image: 'https://res.cloudinary.com/dolawuzw6/video/upload/so_0,f_jpg,q_auto/v1786233453/202608090053_xy8pst.jpg',
    video: 'https://res.cloudinary.com/dolawuzw6/video/upload/v1786233453/202608090053_xy8pst.mp4',
    link: 'https://www.intelliquest.app/',
    categories: ['Production', 'Web', 'Full Stack'],
    featured: false,
  },
  {
    title: 'Kinnected',
    about:
      'Kinnected is a family management platform I built solo from zero to production. Families use it to organize meals, tasks, shopping, calendars, and files. I handled everything the backend, the mobile app (iOS and Android), and making sure it stayed fast and reliable for 1,000+ users.',
    technologies: [
      'React Native',
      'NestJS',
      'TypeScript',
      'MongoDB',
      'Redis',
      'Firebase',
    ],
    image: '/projects/kinnected.webp',
    phoneMockup: true,
    link: '',
    liveOnMobile: true,
    appStore: 'https://apps.apple.com/sg/app/kinnected-app/id6758304487',
    playStore: 'https://play.google.com/store/apps/details?id=fam.kinnected.app',
    categories: ['Featured', 'Production', 'Mobile', 'Full Stack'],
    featured: true,
  },
  {
    title: 'Clohea Admin Portal',
    about:
      'Clohea is an admin portal I built for a healthcare company. Staff use it to manage practitioners and verify credentials. The tricky part was making sure different user types saw only what they needed built with Vue and TypeScript.',
    technologies: [
      'Vue3',
      'VueX',
      'Bootstrap',
      'Typescript',
    ],
    image: '/projects/clohea-admin-portal.webp',
    link: 'http://adminportal.staging.clohea.com/',
    categories: ['Production', 'Web'],
    featured: false,
  },
  {
    title: 'Bookmark Manager',
    about:
      'A bookmark manager I built because I kept losing links across devices. Save, tag, search, and filter bookmarks from anywhere backend syncs everything so nothing gets lost.',
    technologies: [
      'React',
      'Next',
      'Tailwind',
      'Typescript',
      'Nest',
      'SQL',
    ],
    image: '/projects/bookmark-manager.webp',
    link: 'https://bookmark-manager-woad.vercel.app/sign-in',
    github: 'https://github.com/SonOfMan12316/Bookmark-Manager',
    categories: ['Product', 'Web', 'Full Stack'],
    featured: false,
  },
  {
    title: 'Finance Tracker',
    about:
      'A personal finance app for tracking budgets and transactions. Real-time updates, clean dashboard, and the whole thing syncs with Firebase so I can check it anywhere.',
    technologies: [
      'React',
      'Vite',
      'Tailwind',
      'Typescript',
      'Firebase',
      'Zustand',
    ],
    image: '/projects/finance-tracker.webp',
    link: 'https://mancy-finance-tracker.vercel.app/sign-in',
    github: 'https://github.com/SonOfMan12316/Finance-Tracker',
    categories: ['Product', 'Web', 'Full Stack'],
    featured: false,
  },
  {
    title: 'Shopcart',
    about:
      'A full-stack e-commerce store I built with a real shopping experience. Browse products by category or brand, manage a cart and wishlist, check out with Stripe, and track your orders — content is fully managed through Sanity CMS.',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Sanity',
      'Stripe',
      'Clerk',
      'Zustand',
    ],
    image: '/projects/shopcart.png',
    link: 'https://shopcartt.vercel.app/',
    github: 'https://github.com/SonOfMan12316/Shopcart',
    categories: ['Product', 'Web', 'Full Stack'],
    featured: false,
  },
  {
    title: 'DMAR International',
    about:
      'DMAR International is a website I built for an independent marine consultancy. The site showcases their offshore assurance services: vessel readiness assessments, warranty surveys, and transport installation reviews, targeting engineering contractors across North Sea operations. Built to communicate technical credibility fast and clearly.',
    technologies: [],
    image: '/projects/dmar.png',
    link: 'https://www.dmarinternational.com/',
    categories: ['Production', 'Web'],
    featured: false,
  },
  {
    title: 'Create Your Custom Chill Guy',
    about:
      'Create your custom Chill Guy meme with editable text, colors, and accessories, then copy or download the final image. Built as a playful UI product focused on fast interactions and clean client-side rendering.',
    technologies: ['React', 'Vite', 'Typescript', 'Tailwind', 'Html2canvas'],
    image: '/projects/chill_guy.webp',
    link: 'https://create-your-chill-guy-meme.vercel.app',
    categories: ['Product', 'Web'],
    featured: false,
  },
]
