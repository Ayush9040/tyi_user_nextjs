import Header from "@/components/Header";
import Hero from "./home/hero";
import Legacy from "./home/legacy";
import SignatureOffering from "./home/signature-offering";
import WhatsNew from "./home/whats-new";
import SocialResponsibility from "./home/social-responsibility";
import NispandApp from "./home/nispand-app";
import Experience from "./home/experience";
import Publications from "./home/publications";
import Newsletter from "./home/newsletter";
import BlogSection from "./home/blog-section";

export default function Home() {
  return (
    <main>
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
    </main>
  );
}
