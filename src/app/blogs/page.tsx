import Link from 'next/link';
import { BlogPost } from '@/types';

// Sample blog data - in a real app, this would come from a CMS or API
const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'getting-started-with-yoga',
    title: 'Getting Started with Yoga: A Beginner\'s Guide',
    excerpt: 'Learn the fundamentals of yoga practice and how to begin your journey.',
    content: 'Yoga is an ancient practice that combines physical postures, breathing exercises, and meditation...',
    author: 'Yoga Institute',
    publishedAt: '2024-01-15',
    tags: ['beginner', 'yoga', 'wellness'],
    readTime: 5
  },
  {
    id: '2',
    slug: 'benefits-of-meditation',
    title: 'The Science Behind Meditation Benefits',
    excerpt: 'Discover the proven health benefits of regular meditation practice.',
    content: 'Meditation has been scientifically proven to reduce stress, improve focus, and enhance overall well-being...',
    author: 'Yoga Institute',
    publishedAt: '2024-01-10',
    tags: ['meditation', 'health', 'science'],
    readTime: 7
  },
  {
    id: '3',
    slug: 'breathing-techniques-for-stress-relief',
    title: '5 Breathing Techniques for Stress Relief',
    excerpt: 'Master these simple breathing exercises to reduce stress and improve your mental well-being.',
    content: 'Breathing is one of the most powerful tools we have for managing stress and anxiety...',
    author: 'Yoga Institute',
    publishedAt: '2024-01-05',
    tags: ['breathing', 'stress-relief', 'mental-health'],
    readTime: 4
  }
];

export default function BlogsPage() {
  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
        <p className="text-xl text-gray-600">
          Discover insights, tips, and guidance on yoga, meditation, and wellness.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <span>{post.author}</span>
                <span className="mx-2">•</span>
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </time>
                {post.readTime && (
                  <>
                    <span className="mx-2">•</span>
                    <span>{post.readTime} min read</span>
                  </>
                )}
              </div>

              <h2 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="hover:text-blue-600 transition-colors duration-200"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blogs/${post.slug}`}
                className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
              >
                Read more
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
