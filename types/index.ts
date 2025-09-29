export interface ProjectProps {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile';
}

export interface SkillProps {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
}

export interface TimelineEvent {
  id: string;
  title: string;
  company: string;
  date: string;
  description: string;
  technologies: string[];
}

export interface Message {
  id: string;
  text: string;
  user: string;
  timestamp: Date;
  isOwner: boolean;
}

export interface TestimonialProps {
  id: string;
  name: string;
  role: string;
  company: string;
  message: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  tags: string[];
  image: string;
}

// Socket.io event types
export interface ServerToClientEvents {
  message: (data: Message) => void;
  userTyping: (data: { user: string; isTyping: boolean }) => void;
  userConnected: (data: { user: string }) => void;
  userDisconnected: (data: { user: string }) => void;
}

export interface ClientToServerEvents {
  message: (data: Omit<Message, 'id' | 'timestamp'>) => void;
  typing: (data: { user: string; isTyping: boolean }) => void;
  join: (data: { user: string }) => void;
}