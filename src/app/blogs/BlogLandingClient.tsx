
// Server component that handles initial data and passes it to BlogLanding

import BlogLanding from "./BlogLanding"

// This ensures SSR with all initial data pre-loaded
export default function BlogLandingClient(props: any) {
  // Convert searchParams object to URLSearchParams for BlogLanding
  let urlSearchParams: URLSearchParams | null = null
  
  try {
    // Check if URLSearchParams is available
    if (typeof URLSearchParams !== 'undefined') {
      urlSearchParams = new URLSearchParams()
      
      if (props.searchParams) {
        Object.entries(props.searchParams).forEach(([key, value]) => {
          if (typeof value === 'string') {
            urlSearchParams!.set(key, value)
          } else if (Array.isArray(value)) {
            value.forEach(v => urlSearchParams!.append(key, v))
          }
        })
      }
    } else {
      console.warn('URLSearchParams not available, creating fallback object')
      // Create a fallback object that mimics URLSearchParams
      urlSearchParams = {
        get: (key: string) => {
          if (props.searchParams && typeof props.searchParams[key] === 'string') {
            return props.searchParams[key] as string
          }
          return null
        }
      } as any
    }
  } catch (error) {
    console.error('Error creating URLSearchParams in BlogLandingClient:', error)
    urlSearchParams = null
  }

  return <BlogLanding {...props} searchParams={urlSearchParams} />
}
