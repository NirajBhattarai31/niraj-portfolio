// All personal content lives here. Edit this file; no component changes needed.

export const profile = {
  name: 'Niraj Bhattarai',
  title: 'Aspiring DevOps Engineer | BCA Graduate',
  location: 'Nepal',
  intro:
    'I set up containerized environments, configure NGINX and work with Linux and AWS. I am building toward a Junior DevOps role.',
  about: [
    'I am a BCA graduate passionate about DevOps, cloud infrastructure, automation and modern software deployment practices. I have practical exposure to Docker, Linux, AWS, NGINX, Git and CI/CD concepts through hands-on projects and internship experience.',
    'I am continuously improving my technical skills. Right now I am practising Terraform, Ansible and GitHub Actions, and I am looking for opportunities to grow as a DevOps professional.',
  ],
  interests: ['Cloud infrastructure', 'Automation', 'Containers', 'CI/CD pipelines'],
  email: 'neerajbhattarai6@gmail.com', // TODO: replace with your professional email
  cvFile: 'Niraj_Bhattarai_CV.pdf', // file in /public; replace it to update the Download CV button
  github: 'https://github.com/NirajBhattarai31',
  linkedin: 'https://www.linkedin.com/in/niraj-bhattarai-a19069257/',
}

// level: 'practical' = used in internship/projects, 'foundational' = learning or basics
export const skillGroups = [
  { title: 'Containers and servers', items: [['Docker', 'practical'], ['Docker Compose', 'practical'], ['NGINX', 'practical'], ['Linux (Ubuntu)', 'practical']] },
  { title: 'Version control', items: [['Git', 'practical'], ['GitHub', 'practical']] },
  { title: 'Cloud and CI/CD', items: [['AWS (EC2, S3, VPC)', 'foundational'], ['GitHub Actions', 'foundational'], ['Jenkins', 'foundational']] },
  { title: 'Infrastructure as code', items: [['Terraform', 'foundational'], ['Ansible', 'foundational']] },
  { title: 'Programming and scripting', items: [['JavaScript', 'foundational'], ['Python', 'foundational'], ['Bash', 'foundational']] },
  { title: 'Web', items: [['React', 'foundational'], ['Node.js', 'foundational'], ['HTML', 'foundational'], ['CSS', 'foundational']] },
]

export const experience = [
  {
    role: 'DevOps and Web Development Intern',
    company: 'MayaMatrix Pvt. Ltd.',
    place: 'Kathmandu, Nepal',
    period: 'Oct 2025 to Feb 2026',
    points: [
      'Set up local development environments with Docker containers to keep team workflows consistent.',
      'Configured NGINX server rules and reverse proxies for application hosting and request routing.',
      'Worked with Git branching workflows and took part in code reviews.',
      'Helped troubleshoot applications and development environment issues.',
    ],
    tech: ['Docker', 'NGINX', 'Git'],
  },
]

// repo / demo: add full URLs. Leave demo empty to hide the button.
// With no repo URL, the card links to your GitHub profile instead.
export const projects = [
  {
    name: 'Doctor Clinic Web Application Containerization',
    year: '2024',
    description:
      'Containerized a React (Vite) clinic platform so staging and production run the same way. Used multi-stage Docker builds to keep build tools out of the final image, and an NGINX reverse proxy to serve static assets and route API requests.',
    tech: ['React', 'Vite', 'Docker', 'NGINX'],
    repo: '',
    demo: '',
  },
  {
    name: 'AI Resume Parser and Analyzer',
    year: '2025',
    description: 'Upload resume files, parse their text and extract key candidate details, then match entries against target criteria.',
    tech: ['Backend', 'Git'],
    repo: '',
    demo: '',
  },
  {
    name: 'Task Management Application',
    year: '2025',
    description: 'Create tasks, update their status and keep work organized, with routing and data storage structured for easy management.',
    tech: ['Routing', 'Data storage', 'Git'],
    repo: '',
    demo: '',
  },
  {
    name: 'Gym Management System',
    year: '2025',
    description: 'Tracks member records, trainer assignments and fee payments, with frontend views connected to backend routes.',
    tech: ['Frontend', 'Backend', 'Database'],
    repo: '',
    demo: '',
  },
]

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Butwal Kalika Campus, Tribhuvan University',
    period: '2022 to 2026',
    note: 'Coursework included Operating Systems, Database Management Systems, Network Security, Cloud Computing, Software Engineering, and Data Structures and Algorithms.',
  },
  {
    degree: 'Intermediate in Computer Engineering (Technical)',
    school: 'Kalika Manavgyan Secondary School, Butwal',
    period: '2019 to 2021',
    note: 'Four-year technical program including a one-year on-the-job training covering computer hardware, networking and software systems.',
  },
]
