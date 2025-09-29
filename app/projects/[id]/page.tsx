import { notFound } from 'next/navigation';
import { projects } from '../../../lib/data';
import Image from 'next/image';
import type { Metadata } from 'next';

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = projects.find((p: { id: string }) => p.id === params.id);
  
  if (!project) {
    return {
      title: 'Project Not Found'
    };
  }

  return {
    title: `${project.title} - John Doe Portfolio`,
    description: project.description,
    keywords: project.technologies,
  };
}

export async function generateStaticParams() {
  return projects.map((project: { id: string }) => ({
    id: project.id,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p: { id: string }) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Projects</span>
          </button>
        </div>

        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
          <div className="relative h-64 md:h-96">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent opacity-60"></div>
          </div>

          <div className="p-8">
            <h1 className="text-4xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-xl text-gray-300 mb-8">{project.description}</p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="bg-cyan-600 text-white px-3 py-2 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Project Links</h2>
                <div className="space-y-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                    >
                      View Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gray-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-600 transition-all duration-300 ml-3"
                    >
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8">
              <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Project Details</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed">
                  This project showcases modern web development practices and demonstrates 
                  proficiency in {project.technologies.join(', ')}. The application features 
                  responsive design, optimized performance, and follows industry best practices 
                  for maintainability and scalability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}