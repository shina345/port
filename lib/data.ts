import { ProjectProps, SkillProps, TimelineEvent, TestimonialProps, BlogPost } from '@/types';

export const projects: ProjectProps[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'fullstack'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Real-time collaborative task management with drag-and-drop functionality',
    image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Socket.io'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'fullstack'
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'Modern weather application with data visualization and forecasts',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'Chart.js', 'OpenWeather API', 'Tailwind'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'frontend'
  },
  {
    id: '4',
    title: 'Social Media API',
    description: 'RESTful API for social media platform with authentication and real-time features',
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    githubUrl: 'https://github.com/example',
    category: 'backend'
  },
  {
    id: '5',
    title: 'Portfolio Website',
    description: 'Responsive portfolio website with dark mode and animations',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['Next.js', 'Framer Motion', 'Tailwind', 'TypeScript'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'frontend'
  },
  {
    id: '6',
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
    category: 'mobile'
  }
];

export const skills: SkillProps[] = [
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'TypeScript', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', level: 92, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'Python', level: 80, category: 'backend' },
  { name: 'PostgreSQL', level: 75, category: 'backend' },
  { name: 'MongoDB', level: 70, category: 'backend' },
  { name: 'Docker', level: 65, category: 'tools' },
  { name: 'AWS', level: 60, category: 'tools' }
];

export const timeline: TimelineEvent[] = [
  {
    id: '1',
    title: 'Senior Full-Stack Developer',
    company: 'Tech Innovation Inc.',
    date: '2023 - Present',
    description: 'Leading development of scalable web applications using modern technologies.',
    technologies: ['React', 'Node.js', 'AWS', 'TypeScript']
  },
  {
    id: '2',
    title: 'Full-Stack Developer',
    company: 'Digital Solutions Ltd.',
    date: '2021 - 2023',
    description: 'Developed and maintained multiple client projects with focus on performance.',
    technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker']
  },
  {
    id: '3',
    title: 'Frontend Developer',
    company: 'Creative Agency',
    date: '2019 - 2021',
    description: 'Created responsive and interactive user interfaces for various clients.',
    technologies: ['React', 'JavaScript', 'SCSS', 'WordPress']
  }
];

export const testimonials: TestimonialProps[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'Tech Corp',
    message: 'Exceptional developer with great attention to detail. Delivered our project on time and exceeded expectations.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Mike Chen',
    role: 'CTO',
    company: 'StartupXYZ',
    message: 'Great technical skills and communication. Would definitely work with again.',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'building-scalable-nextjs-apps',
    title: 'Building Scalable Next.js Applications',
    excerpt: 'Learn best practices for building scalable and maintainable Next.js applications.',
    content: 'Full blog content here...',
    publishedAt: '2024-01-15',
    tags: ['Next.js', 'React', 'Performance'],
    image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];