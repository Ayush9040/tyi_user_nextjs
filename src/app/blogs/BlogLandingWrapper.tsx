import BlogLandingClient from './BlogLandingClient'

// Server-side wrapper component that renders content immediately
// Removed Suspense to prevent "Loading..." from showing
export default function BlogLandingWrapper(props: any) {
  return <BlogLandingClient {...props} />
}
