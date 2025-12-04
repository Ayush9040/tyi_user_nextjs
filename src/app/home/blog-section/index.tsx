import Image from "next/image";
import Link from "next/link";

import { fetchBlogPosts } from "./api";
import styles from "./styles.module.scss";

const CTA_ICON = "/assets/blog/arr_blog.svg";

const SECTION_COPY = {
  eyebrow: "Latest Stories",
  title: "Our Blog",
  description:
    "Upgrade your yoga and wellness knowledge by reading our most recent blogs, which cover a wide range of holistic health and wellness topics , nutrition, routines, lifestyle, yoga philosophies, and even life choices",
  cta: "See all blogs",
};

const getBlogHref = (slug: string) =>
  slug ? `/blogs/${slug}` : "/blogs";

const BlogSection = async () => {
  const blogs = await fetchBlogPosts(4);

  if (!blogs.length) {
    return null;
  }

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        {/* <span className={styles.eyebrow}>{SECTION_COPY.eyebrow}</span> */}
        <h2 className={styles.title}>{SECTION_COPY.title}</h2>
        <p className={styles.description}>{SECTION_COPY.description}</p>
      </header>

      <Link href="/blogs" className={styles.ctaRowMobile}>
        <span className={styles.ctaText}>{SECTION_COPY.cta}</span>
        <Image
          src={CTA_ICON}
          alt=""
          width={18}
          height={18}
          className={styles.ctaIcon}
          aria-hidden="true"
        />
      </Link>

      <div className={styles.cardsViewport}>
        <div className={styles.cardsGrid}>
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              href={getBlogHref(blog.slug)}
              className={styles.card}
              aria-label={`Read blog ${blog.title}`}
            >
              <Image
                src={blog.featuredImage}
                alt={blog.title}
                fill
                sizes="(max-width: 768px) 80vw, (max-width: 1200px) 45vw, 22vw"
                className={styles.cardImage}
                priority={false}
              />
              <div className={styles.cardContent}>{blog.title}</div>
            </Link>
          ))}
        </div>
      </div>

      <Link href="/blogs" className={styles.ctaRow}>
        <span className={styles.ctaText}>{SECTION_COPY.cta}</span>
        <Image
          src={CTA_ICON}
          alt=""
          width={18}
          height={18}
          className={styles.ctaIcon}
          aria-hidden="true"
        />
      </Link>
    </section>
  );
};

export default BlogSection;

