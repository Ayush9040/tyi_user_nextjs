import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from './mainPage.module.scss'

// Keep hero in SSR path for fast FCP/LCP; defer secondary sections to client (JavaScript split)
import Hero from './home/hero'
const Legacy = dynamic(() => import('./home/legacy'), { ssr: false })
const SignatureOffering = dynamic(() => import('./home/signature-offering'), { ssr: false })
const WhatsNew = dynamic(() => import('./home/whats-new'), { ssr: false })
const SocialResponsibility = dynamic(() => import('./home/social-responsibility'), { ssr: false })
const NispandApp = dynamic(() => import('./home/nispand-app'), { ssr: false })
const Experience = dynamic(() => import('./home/experience'), { ssr: false })
const BlogSection = dynamic(() => import('./home/blog-section'), { ssr: false })
const Publications = dynamic(() => import('./home/publications'), { ssr: false })
const Newsletter = dynamic(() => import('./home/newsletter'), { ssr: false })

export default function Home() {
  return (
    <main className={styles.home}>
      <Header />
      <Hero />
      <Legacy />
      <SignatureOffering />
      <WhatsNew />
      <SocialResponsibility />
      <NispandApp />
      <Experience />
      <BlogSection />
      <Publications />
      <Newsletter /> 
      <Footer />
    </main>
  )
}
