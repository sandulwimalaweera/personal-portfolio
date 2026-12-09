export interface ArchiveEntry {
  id: string
  name: string
  category: 'Web' | 'Mobile' | 'Software'
  description: string
  tags: readonly string[]
  repository?: string
}

export const additionalProjects: readonly ArchiveEntry[] = [
  {
    id: 'soil-nitrogen',
    name: 'Soil Nitrogen Recommendation App',
    category: 'Mobile',
    description: 'A mobile project for farmers managing soil nitrogen. My work focuses on the Flutter interface for exploring agricultural data and fertilizer recommendations, with Django and MongoDB behind it.',
    tags: ['Flutter', 'Django', 'MongoDB'],
  },
  {
    id: 'sri-lankan-cricket',
    name: 'Sri Lankan Cricket Website',
    category: 'Web',
    description: 'I built a responsive site for cricket fans to browse a gallery, take quizzes, and explore an online shop. A query form gives visitors a place to ask questions.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'cinema-seat-booking',
    name: 'Cinema Seat Booking System',
    category: 'Software',
    description: 'A Java application for cinema staff to manage showtimes and reserve tickets for moviegoers.',
    tags: ['Java'],
  },
  {
    id: 'mark-prediction',
    name: 'Mark Prediction Software',
    category: 'Software',
    description: 'I wrote a Python tool to help students estimate their grades.',
    tags: ['Python'],
  },
  {
    id: 'shopping-management',
    name: 'Online Shopping Management System',
    category: 'Software',
    description: 'A Java shopping system with two interfaces. Staff can add and remove products, list them alphabetically, and save the catalogue to a file; shoppers use a graphical interface to sort products and add them to a cart.',
    tags: ['Java', 'File storage'],
  },
  {
    id: 'portfolio',
    name: 'Personal Portfolio',
    category: 'Web',
    description: 'The site you’re reading brings together my client work, university projects, and industry placement. I built it with React and TypeScript and included direct access to my CV and final-year thesis.',
    tags: ['React', 'TypeScript', 'Vite'],
    repository: 'personal-portfolio',
  },
  {
    id: 'skin-consultation-centre',
    name: 'Skin Consultation Centre',
    category: 'Software',
    description: 'A Java modelling exercise for a consultation centre. A Doctor inherits personal details from a Person class and adds a specialisation and licence number.',
    tags: ['Java', 'Object-oriented programming'],
    repository: 'Skin-Consultation-Centre',
  },
  {
    id: 'python-ci',
    name: 'Python Continuous Integration',
    category: 'Software',
    description: 'A small GitHub Actions workflow that installs Python dependencies and runs an example pytest check each time code is pushed to the main branch.',
    tags: ['Python', 'pytest', 'GitHub Actions'],
    repository: 'CI-CD',
  },
  {
    id: 'laravel-api-example',
    name: 'Laravel API Example',
    category: 'Web',
    description: 'A small Laravel app that connects a GET route to a controller. Its test endpoint returns a sample user record as JSON.',
    tags: ['Laravel', 'PHP', 'JSON'],
    repository: 'github-action-first-app',
  },
]

export const otherRepositories = [
  { repository: 'tdd_ai_app_2', description: 'Laravel starter with a welcome page, Pest configuration, and example tests.' },
  { repository: 'test-app', description: 'A minimal HTML document used as a starting point.' },
  { repository: 'sandulwimalaweera', description: 'The profile README that introduces my work and interests on GitHub.' },
]
