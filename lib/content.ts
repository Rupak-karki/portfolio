export const site = {
  name: 'Rupak Karki',
  email: 'rupakkarki567@gmail.com',
  links: [
    { label: 'Email', href: 'mailto:rupakkarki567@gmail.com', detail: 'rupakkarki567@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Rupak-karki', detail: 'github.com/Rupak-karki' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rupak-karki', detail: 'linkedin.com/in/rupak-karki' },
  ],
}

export const focusAreas = [
  'Software Engineering',
  'Systems Design',
  'Embedded Systems',
  'Computer Networks',
  'Machine Learning',
  'Web Platforms',
  'Problem Solving',
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Interests', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

export const identity = [
  { word: 'Engineer.', line: 'I value understanding the fundamentals behind the tools and systems I work with.' },
  { word: 'Builder.', line: 'I turn ideas into working projects through experimentation, implementation and refinement.' },
  { word: 'Learner.', line: 'I believe consistent learning and hands-on practice are essential to becoming a better engineer.' },
  { word: 'Thinker.', line: 'I prefer understanding the problem first, then choosing a practical way to solve it.' },
]

export type Project = {
  index: string
  title: string
  kind: string
  year: string
  lede: string
  story: string
  image: string
  alt: string
  href: string
  linkLabel: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'ServiceLink',
    kind: 'Product',
    year: '2026',
    lede: 'Connecting people with local services.',
    story: 'ServiceLink is a web platform designed to help customers discover local service providers through an organized digital platform.\n\nI developed the application using Python and Django, structuring it around three primary user roles: customers, service providers and administrators. The project focuses on organizing their respective workflows and building a foundation for service discovery and management.\n\nKey areas\n- Customer, provider and administrator roles.\n- Backend application structure using Django.\n- Service discovery and role-specific workflows.\nPython · Django · HTML · CSS · Bootstrap',
    image: '/work/meridian.png',
    alt: 'A matte black monolith floating in darkness, lit by a thin indigo rim light.',
    href: 'https://king00.pythonanywhere.com/',
    linkLabel: 'Visit live project',
  },
  {
    index: '02',
    title: 'Inventory Management System',
    kind: 'Systems',
    year: '2026',
    lede: 'Managing inventory through a desktop-style application.',
    story: 'A C++ inventory management application developed with a console based interface.\n\nThe application focuses on essential inventory and purchasing operations, including adding products, viewing inventory, searching items, processing purchases, maintaining purchase history and identifying expiry-related information.\n\nKey areas\n- Inventory management.\n- Product search and purchase workflows.\n- Purchase history.\n- Expiry indicators and billing.\n-Shows inventory alerts like low quality, expiry coming soon, etc.',
    image: '/work/lattice.png',
    alt: 'A delicate geometric lattice of glowing lines receding into dark space.',
    href: 'https://github.com/Rupak-karki/cpp-inventory-management-system',
    linkLabel: 'View on GitHub',
  },
  {
    index: '03',
    title: 'New projects comming soon',
    kind: 'Research',
    year: 'Ongoing',
    lede: 'Notes toward what comes next.',
    story: 'Working is in progress.',
    image: '/work/horizon.png',
    alt: 'A dark planetary horizon with a thin luminous indigo atmosphere at dawn.',
    href: '#',
    linkLabel: 'Coming soon',
  },
]

export const journey = [
  {
    period: 'Chapter I',
    title: 'Started Engineering',
    body: 'Began my journey in Computer Engineering, developing an understanding of programming, mathematics, computer systems, the fundamentals of computing and the discipline of thinking clearly.',
  },
  {
    period: 'Chapter II',
    title: 'Built First Projects',
    body: 'Turning curiosity into working software. Moved beyond classroom exercises and started building practical applications, exploring programming, web development and software design.',
  },
  {
    period: 'Chapter III',
    title: 'Exploring Software',
    body: 'Going deeper into product, infrastructure, and design, and how the three meet.',
  },
  {
    period: 'Chapter IV',
    title: 'Future Chapters',
    body: 'Currently strengthening my understanding of software engineering, computer networks and modern technologies while working toward building more complete and meaningful projects.',
    future: true,
  },
]

export const interests = [
  {
    title: 'Computer Networks',
    excerpt: 'Understanding how devices communicate, how data travels across networks, and how protocols make the internet work.',
  },
  {
    title: 'Cybersecurity',
    excerpt: 'Exploring application security, vulnerability research, ethical hacking and the techniques used to build and protect secure systems.',
  },
  {
    title: 'Artificial Intelligence and Machine Learning',
    excerpt: 'Understanding intelligent systems, machine learning fundamentals, neural networks and the practical applications of AI, including AI-powered agents.',
  },
  {
    title: 'Software Engineering',
    excerpt: 'Designing and developing useful applications, understanding software architecture, backend systems, databases and maintainable code.',
  },
]
