import { notFound } from 'next/navigation';
import { blogPosts } from '../../../lib/data';
import Image from 'next/image';
import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((p: { slug: string }) => p.slug === params.slug);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found'
    };
  }

  return {
    title: `${post.title} - John Doe Blog`,
    description: post.excerpt,
    keywords: post.tags,
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post: { slug: string }) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p: { slug: string }) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Blog</span>
          </button>
        </div>

        <article className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
          <div className="relative h-64 md:h-96">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent opacity-60"></div>
          </div>

          <div className="p-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">{post.title}</h1>
            
            <div className="flex items-center space-x-4 mb-8 text-gray-400">
              <span>{new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
              <span>•</span>
              <span>5 min read</span>
            </div>

            <div className="prose prose-invert max-w-none">
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                {post.excerpt}
              </p>
              
              <div className="text-gray-300 leading-relaxed space-y-6">
                <p>
                  This blog post would contain the full content of the article. In a real-world 
                  scenario, this would be populated from a CMS or markdown files with rich content 
                  including code examples, images, and detailed explanations.
                </p>
                
                <h2 className="text-2xl font-semibold text-cyan-400 mt-8 mb-4">
                  Key Takeaways
                </h2>
                
                <ul className="list-disc list-inside space-y-2">
                  <li>Understanding modern web development practices</li>
                  <li>Implementing scalable architecture patterns</li>
                  <li>Optimizing for performance and user experience</li>
                  <li>Following accessibility guidelines</li>
                </ul>
                
                <h2 className="text-2xl font-semibold text-cyan-400 mt-8 mb-4">
                  Conclusion
                </h2>
                
                <p>
                  Building modern web applications requires a deep understanding of current 
                  technologies and best practices. By following the principles outlined in 
                  this post, developers can create robust, scalable, and maintainable applications.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}