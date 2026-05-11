import { Topic } from '../types';

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  topic: Topic;
  status: 'completed' | 'in-progress' | 'planned';
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  startDate: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'AlgoViz Java',
    description: 'A comprehensive visualization tool for common data structures and algorithms built with Java Swing and AWT.',
    techStack: ['Java', 'Swing', 'Algorithms'],
    topic: 'DSA',
    status: 'completed',
    githubUrl: 'https://github.com/abhishek/algoviz-java',
    liveUrl: undefined,
    featured: true,
    startDate: '2026-01-15',
  },
  {
    id: '2',
    name: 'MicroKernel Sim',
    description: 'A simulation of a microkernel-based operating system scheduler, demonstrating process management and IPC.',
    techStack: ['C++', 'Operating Systems', 'Simulation'],
    topic: 'OS',
    status: 'in-progress',
    githubUrl: 'https://github.com/abhishek/microkernel-sim',
    featured: true,
    startDate: '2026-02-01',
  },
  {
    id: '3',
    name: 'RAG-Chat-AI',
    description: 'A Retrieval-Augmented Generation chatbot that answers questions based on a provided knowledge base using LLMs.',
    techStack: ['Python', 'LangChain', 'OpenAI', 'Pinecone'],
    topic: 'AI/ML',
    status: 'completed',
    githubUrl: 'https://github.com/abhishek/rag-chat-ai',
    liveUrl: 'https://rag-chat-demo.vercel.app',
    featured: true,
    startDate: '2026-01-20',
  },
  {
    id: '4',
    name: 'SQL-Opti-Tool',
    description: 'A tool that analyzes SQL queries and suggests indexing strategies and query rewrites for better performance.',
    techStack: ['Go', 'PostgreSQL', 'SQL'],
    topic: 'Databases',
    status: 'planned',
    githubUrl: 'https://github.com/abhishek/sql-opti-tool',
    featured: false,
    startDate: '2026-03-01',
  },
  {
    id: '5',
    name: 'NetSniff-Py',
    description: 'A lightweight packet sniffer and analyzer for educational purposes, focusing on TCP/IP stack understanding.',
    techStack: ['Python', 'Scapy', 'Networking'],
    topic: 'Networking',
    status: 'completed',
    githubUrl: 'https://github.com/abhishek/netsniff-py',
    featured: false,
    startDate: '2025-12-10',
  },
  {
    id: '6',
    name: 'DevLog-Public',
    description: 'The very site you are visiting! A platform for documenting my daily learning journey in public.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    topic: 'Tools',
    status: 'in-progress',
    githubUrl: 'https://github.com/abhishek/devlog-public',
    liveUrl: 'https://devlog-abhishek.vercel.app',
    featured: false,
    startDate: '2026-02-10',
  },
];
