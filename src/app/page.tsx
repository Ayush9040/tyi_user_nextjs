import Image from "next/image";
import styles from "./page.module.scss";
import Link from "next/link";
import PsycotherapyLanding from "./psychotherapy-counselling/PsycotherapyLanding";

export default function Home() {
  return (
    <main>
      {/* <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the site.</p>
      <div style={{margin:'20px', display: 'flex', flexDirection: 'column'}}>
        <Link href="/courses">Go to Courses</Link>
        <Link href="/contact">Go to Contact Us</Link>
        <Link href="/our-branches">Go to Locate Us</Link></div> */}
        <PsycotherapyLanding />

    </main>
  );
}
