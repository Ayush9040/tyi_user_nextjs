"use client";

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import './BlogDetailStyles.scss';
import InnerNavComponent from '@/components/InnerNavComponent';
import SliderJoin from '@/components/SliderJoin';
import SliderMobile from '@/components/SliderMobile';
import Footer from '@/components/Footer';
import { c200hr, c500hr, c900hr } from '@/lib/coursesData';
import type { CMSBlogData } from '@/types';

// Course data
const courseData = [c200hr[0], c500hr[0], c900hr[0], c200hr[1], c900hr[1]];

interface BlogDetailClientProps {
  blog: CMSBlogData | null;
  slug: string;
}

const BlogDetailClient: React.FC<BlogDetailClientProps> = ({ blog, slug }) => {
  const router = useRouter();
  const pathname = usePathname();

  // State management
  const [categories, setCategories] = useState<any[]>([]);
  const [relatedBlogs, setRelatedBlogs] = useState<any[]>([]);
  const [showAllComments, setShowAllComments] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [commentForm, setCommentForm] = useState({
    content: '',
    name: '',
    email: '',
    country: '',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [saveDetails, setSaveDetails] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isMobile, setIsMobile] = useState(false);

  const activeButtonRef = useRef<HTMLButtonElement>(null);
  const cmsBaseDomain = process.env.NEXT_PUBLIC_cmsBaseDomain || 'https://cms-prod-be.theyogainstitute.org/v1';
  const authBaseDomain = process.env.NEXT_PUBLIC_authBaseDomain || 'https://auth-prod-be.theyogainstitute.org/v1';

  // Newsletter subscription handler
  const SubscribeHandle = async (e: React.FormEvent) => {
    e.preventDefault();

    setMessage({ text: '', type: '' });

    if (!email) {
      setMessage({ text: 'Please enter your email', type: 'error' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage({ text: 'Please enter a valid email address', type: 'error' });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${authBaseDomain}/ali/newslettermail`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.toLowerCase() })
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ text: 'Subscription successful!', type: 'success' });
        setEmail('');
      } else {
        setMessage({ text: data.message || 'Subscription failed', type: 'error' });
      }
    } catch (error: any) {
      setMessage({
        text: 'An error occurred. Please try again.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Social sharing functions
  const handleFacebookShare = () => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(blog?.title || 'Check out this blog post');
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    window.open(facebookUrl, '_blank', 'width=600,height=400');
  };

  const handleLinkedInShare = () => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(blog?.title || 'Check out this blog post');
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    window.open(linkedInUrl, '_blank', 'width=600,height=400');
  };

  const handleWhatsAppShare = () => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(blog?.title || 'Check out this blog post');
    const text = encodeURIComponent(`${title} - ${url}`);
    const whatsappUrl = `https://wa.me/?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  // Fetch categories
  useEffect(() => {
    fetch(`${cmsBaseDomain}/category`, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    })
      .then(res => res.json())
      .then(data => setCategories(data?.data || data || []))
      .catch(() => setCategories([]));
  }, []);

  // Fetch related blogs
  useEffect(() => {
    fetch(`${cmsBaseDomain}/post?page=1&limit=3`, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    })
      .then(res => res.json())
      .then(data => setRelatedBlogs(data?.data || []))
      .catch(() => setRelatedBlogs([]));
  }, []);

  // Handle window resize for mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    if (typeof window !== 'undefined') {
      handleResize(); // Set initial value
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const blogData = blog || {} as CMSBlogData;
  console.log(blogData);


  const activeCategoryId = null;//blogData.categories?.[0]?._id;

  useEffect(() => {
    if (activeButtonRef.current) {
      activeButtonRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  }, [activeCategoryId]);

  // Like comment handler
  const handleLikeComment = async (commentId: string) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('authorizationToken') || '';
    try {
      if (likedComments[commentId]) {
        await fetch(`${cmsBaseDomain}/comment/unlikeComment/${commentId}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        });
        setLikedComments(prev => ({ ...prev, [commentId]: false }));
      } else {
        await fetch(`${cmsBaseDomain}/comment/likeComment/${commentId}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        });
        setLikedComments(prev => ({ ...prev, [commentId]: true }));
      }
    } catch (err) {
      // Handle error
    }
  };

  // Form validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!commentForm.content.trim()) errors.content = 'Comment is required';
    if (!commentForm.name.trim()) errors.name = 'Name is required';
    if (!commentForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(commentForm.email)) {
      errors.email = 'Invalid email';
    }
    if (!commentForm.country.trim()) errors.country = 'Country is required';
    return errors;
  };

  // Load saved details from localStorage when modal opens
  useEffect(() => {
    if (showCommentModal && typeof window !== 'undefined') {
      const saved = localStorage.getItem('tyi_comment_details');
      if (saved) {
        const details = JSON.parse(saved);
        setCommentForm(form => ({
          ...form,
          name: details.name || '',
          email: details.email || '',
          country: details.country || ''
        }));
        setSaveDetails(true);
      }
    }
  }, [showCommentModal]);

  // Submit comment
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      router.push('/user/sign-in?location=blog_comment');
      return;
    }
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (typeof window !== 'undefined') {
      if (saveDetails) {
        localStorage.setItem('tyi_comment_details', JSON.stringify({
          name: commentForm.name,
          email: commentForm.email,
          country: commentForm.country
        }));
      } else {
        localStorage.removeItem('tyi_comment_details');
      }
    }

    setSubmitting(true);
    const token = typeof window !== 'undefined' ? localStorage.getItem('authorizationToken') || '' : '';
    try {
      await fetch(`${cmsBaseDomain}/comment?postId=${blogData._id}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0'
        },
        body: JSON.stringify({
          content: commentForm.content,
          user: {
            name: commentForm.name,
            email: commentForm.email,
            location: commentForm.country,
          },
          createdAt: new Date().toISOString(),
          isAdmin: true,
        })
      });
      setShowCommentModal(false);
      setCommentForm({ content: '', name: '', email: '', country: '' });
      setFormErrors({});
      // Refresh blog data
      if (typeof window !== 'undefined') {
        window.location.reload();
      }
    } catch (err) {
      setFormErrors({ submit: 'Failed to submit comment. Please try again.' });
    }
    setSubmitting(false);
  };

  if (!blog) {
    return <div>No blog found</div>;
  }

  return (
    <div className='blog_detailing_wrapped'>
      {/* Navigation */}
      {/* <div>
        <InnerNavComponent abc={{
          title: 'blogs',
          color: 'orange',
          menuColor: 'black',
          menuItems: []
        }}/>
      </div> */}

      <div className='blog_align_top_bottom'>
        {/* Category Scroll Bar */}
        <div className="category-scroll-container">
          <div className="category-scroll-wrapper">
            <h3 className='heading_tyi_category'>TYI Blog Category</h3>
            <div className='category-scroll-buttons'>
              {categories.map(cat => (
                <button
                  key={cat._id}
                  ref={activeCategoryId === cat._id ? activeButtonRef : null}
                  disabled={activeCategoryId === cat._id}
                  className={`category-scroll-btn${activeCategoryId === cat._id ? ' active' : ''}`}
                  onClick={() => {
                    router.push('/recomended-blogs');
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="blog-container">
          <div className='back_to_blogs_wrapper'>
            <Link href='/blogs' className='back_to_blogs_link'>
              <Image src="/images/back_to_blog.svg" alt="" width={18} height={15} style={{ marginRight: '3px' }} />
              Back to blogs
            </Link>
          </div>

          {/* Left Content */}
          <div className="blog-content">
            {/* Blog Header */}
            <div className="blog-header">
              <h1 className="blog-title">{blogData.title}</h1>

              <div className="blog-card">
                {blogData.tags && blogData.tags.length > 0 && (
                  <div className="blog-tags">
                    {blogData.tags.map((tag, index) => (
                      <span key={tag._id || index} className="blog-tag-item">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="blog-header-section">
                <div className="author-info-container">
                  {blogData?.author?.[0]?.profilePicture ? (
                    <Image
                      src={blogData.author[0].profilePicture}
                      alt={blogData.author[0].name || 'Author'}
                      className="author-avatar"
                      width={60}
                      height={60}
                    />
                  ) : (
                    <div className="author-avatar-placeholder">
                      {blogData?.author?.[0]?.name?.charAt(0) || 'A'}
                    </div>
                  )}
                  <div>
                    <div className="author-name">
                      {blogData?.author?.[0]?.name || 'Unknown Author'}
                    </div>
                    <div className="post-update-date">
                      Updated on: {blogData?.createdAt ? new Date(blogData.createdAt).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      }) : 'Unknown date'}
                    </div>
                  </div>
                </div>
                <div className='sharing_wrapper'>
                  <div className="share-post-text">
                    Share this post
                  </div>
                  <div className='icons_wrapper_list'>
                    <Image
                      src="/images/fb_icon.svg"
                      alt="Share on Facebook"
                      onClick={handleFacebookShare}
                      style={{ cursor: 'pointer' }}
                      width={30}
                      height={30}
                    />
                    <Image
                      src="/images/in_icon.svg"
                      alt="Share on LinkedIn"
                      onClick={handleLinkedInShare}
                      style={{ cursor: 'pointer' }}
                      width={30}
                      height={30}
                    />
                    <Image
                      src="/images/whatsapp_icon.svg"
                      alt="Share on WhatsApp"
                      onClick={handleWhatsAppShare}
                      style={{ cursor: 'pointer' }}
                      width={30}
                      height={30}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Cover Image */}
            {blogData.coverImage && (
              <Image
                src={blogData.coverImage}
                alt={blogData.altTag || blogData.title || 'Blog cover image'}
                className="blog-cover-image"
                fetchPriority="high"
                loading="eager"
                width={771}
                height={374}
              />
            )}

            {/* Blog Content Sections */}
            <div className="blog-sections">
              {Array.isArray(blogData?.sections) && blogData.sections.map((section: any, idx: number) => (
                <div key={section._id || idx} className="blog-section">
                  {section.title && <h2 className="section-title">{section.title}</h2>}
                  {section.content && (
                    <div
                      className="section-content"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className='blog_sharing_below_container'>
              <div className="social-sharing-box">
                <div className="sharing-text">
                  <span>Like what you see? Share with a friend.</span>
                </div>
                <div className="social-icons">
                  <div
                    className="social-icon facebook-icon"
                    onClick={handleFacebookShare}
                    title="Share on Facebook"
                  >
                    <Image src="/images/fb_below.svg" alt="Share on Facebook" width={30} height={30} />
                  </div>
                  <div
                    className="social-icon linkedin-icon"
                    onClick={handleLinkedInShare}
                    title="Share on LinkedIn"
                  >
                    <Image src="/images/below_in.svg" alt="Share on LinkedIn" width={30} height={30} />
                  </div>
                  <div
                    className="social-icon whatsapp-icon"
                    onClick={handleWhatsAppShare}
                    title="Share on WhatsApp"
                  >
                    <Image src="/images/below_wa.svg" alt="Share on WhatsApp" width={30} height={30} />
                  </div>
                </div>
              </div>
            </div>

            <div className="author-comments-section">
              {/* About Author Section */}
              <div className="about-author">
                <h2 className="section-heading">About Author</h2>
                <div className="author-card">
                  {blogData?.author?.[0]?.profilePicture ? (
                    <Image
                      src={blogData.author[0].profilePicture}
                      alt={blogData.author[0].name || 'Author'}
                      className="author-avatar"
                      width={60}
                      height={60}
                    />
                  ) : (
                    <div className="author-avatar-placeholder">
                      {blogData?.author?.[0]?.name?.charAt(0) || 'A'}
                    </div>
                  )}
                  <div className="author-details">
                    <h3 className="author-name">
                      {blogData?.author?.[0]?.name || 'Unknown Author'}
                    </h3>
                    {blogData?.author?.[0]?.desc ? (
                      <p className="author-bio">{blogData.author[0].desc}</p>
                    ) : (
                      <p className="author-bio no-bio">No description available</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Comments Section */}
              <div className="comments-section">
                <div className="comments-header">
                  <h2 className="section-heading">
                    {blogData?.comments?.length || 0} Comments
                  </h2>
                  <button
                    className="add-comment-btn"
                    onClick={() => {
                      if (!isLoggedIn) {
                        setShowLoginModal(true);
                      } else {
                        setShowCommentModal(true);
                      }
                    }}
                  >
                    <span className='plus_comment'>+</span> Add a Comment
                  </button>
                </div>

                {blogData?.comments && blogData.comments.length > 0 ? (
                  <>
                    {(showAllComments ? blogData.comments : blogData.comments.slice(0, 3)).map((comment: any) => (
                      <div key={comment._id} className="comment-card">
                        <div className="comment-header">
                          <div className='comment-user-info_wrapper'>
                            {comment.user?.image ? (
                              <Image
                                src={comment.user.image}
                                alt={comment.user.name || 'User'}
                                className="comment-avatar"
                                width={40}
                                height={40}
                              />
                            ) : (
                              <div className="comment-avatar-placeholder">
                                {comment.user?.name?.charAt(0) || 'U'}
                              </div>
                            )}
                            <div className="comment-user-info">
                              <span className="comment-user-name">
                                {comment.user?.name || 'Anonymous'}
                              </span>
                              <span className="comment-date">
                                {new Date(comment.createdAt).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })} | {comment.user?.location || 'Unknown Location'}
                              </span>
                            </div>
                          </div>

                          <div className='comment-like_wrapper' style={{ cursor: 'pointer' }} onClick={() => handleLikeComment(comment._id)}>
                            <Image
                              src={likedComments[comment._id] ? "/images/HeartRed.png" : "/images/Heart.svg"}
                              alt="Like"
                              style={{ verticalAlign: 'middle' }}
                              width={16}
                              height={16}
                            />
                            <span style={{ color: likedComments[comment._id] ? '#d32f2f' : 'inherit', marginLeft: 4 }}>Like</span>
                          </div>
                        </div>
                        <div className="comment-content">
                          <p>{comment.content}</p>
                        </div>
                      </div>
                    ))}
                    {blogData.comments.length > 3 && !showAllComments && (
                      <div style={{ textAlign: 'center', marginTop: 8 }}>
                        <button
                          className="add-comment-btn"
                          onClick={() => setShowAllComments(true)}
                        >
                          See all comments
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="no-comments">No comments yet. Be the first to comment!</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="blog-sidebar">
            {/* Table of Contents */}
            {Array.isArray(blogData.sections) && blogData.sections.length > 0 && blogData.sections.some((section: any) => section.title && section.title.trim() !== '') && (
              <div className="toc-section">
                <h3 className="sidebar-heading table_text">Table of contents</h3>
                <ul className="toc-list">
                  {blogData.sections.map((section: any, idx: number) =>
                    section.title ? (
                      <li key={idx} className="toc-item">
                        <a href={`#section-${idx}`} className="toc-link">{section.title}</a>
                      </li>
                    ) : null
                  )}
                </ul>
              </div>
            )}

            {/* Newsletter */}
            <div className='newsletter-section_wrapper'>
              <div className="newsletter-section">
                <p className='newsletter_quote'>Feel Better Every Day with Yoga Tips</p>
                <h3 className="sidebar-heading">Get Our Weekly Yoga & Wellness Newsletter</h3>
                <p className="newsletter-description">
                  Discover the transformative power of yoga and holistic living. Our weekly newsletter is crafted for yoga lovers, wellness seekers, and anyone on a journey toward better mind-body balance.
                </p>

                <form className="newsletter-form form_detail" onSubmit={SubscribeHandle} noValidate>
                  <div>
                    <input
                      type="text"
                      placeholder="Enter your email"
                      className="newsletter-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {message.text && (
                      <p className={`newsletter-message ${message.type}`}>
                        {message.text}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="newsletter-button"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </form>
              </div>
            </div>

            {/* Related Articles */}
            <div className="related-articles">
              <h3 className="sidebar-heading related_text">Related Article</h3>
              <div className="related-list">
                {relatedBlogs.length === 0 ? (
                  <div style={{ padding: 12, color: '#888' }}>No related articles found.</div>
                ) : (
                  relatedBlogs.map(blog => {
                    const rawContent = blog.content || '';
                    const plainText = rawContent.replace(/<[^>]*>/g, '');
                    const shortDesc = plainText.trim().substring(0, 40);
                    const displayDesc = shortDesc.length === 40 ? `${shortDesc}...` : shortDesc;

                    return (
                      <Link href={`/blogs/${blog.slug}`} className="related-card" key={blog._id}>
                        <Image
                          src={blog.coverImage || 'https://via.placeholder.com/100'}
                          alt={blog.title}
                          className="related-image"
                          width={100}
                          height={100}
                        />
                        <div className="related-content">
                          <h4 className="related-title">
                            {blog.title.length > 30 ? blog.title.slice(0, 30) + '...' : blog.title}
                          </h4>
                          <p className="related-desc">{displayDesc}</p>
                          <p className="related-meta">
                            {formatDate(blog.createdAt)}{blog.timeDuration ? ` • ${blog.timeDuration} mins` : ''}
                          </p>
                        </div>
                      </Link>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Course Sections Slider */}
        <div className='course_section_slider_wrapper' style={{ padding: '0 6rem' }}>
          <div className="course-sections-slider">
            <div className='course_above_section' style={{ marginBottom: '4rem' }}>
              <h3 className='course_slider_outer_heading'>Join Our Yoga Course</h3>
            </div>
            <div className='course_below_section'>
              <div className='course_heading_wrapper'>
                <h3 style={{ marginLeft: '30vw',marginBottom: '2rem' }}>Yoga Teacher Training Courses (YTTC)</h3>
              </div>
              <div className='course_slider_wrapper'>
                {typeof window !== 'undefined' && isMobile ? (
                  <SliderMobile data={courseData} title="Yoga Teacher Training Courses (YTTC)" />
                ) : (
                  <SliderJoin data={courseData} title="Yoga Teacher Training Courses (YTTC)" />
                )}
              </div>

              <div
                className='view_courses_button'
                onClick={() => router.push('/courses')}
                style={{ 
                  cursor: 'pointer',
                  background: 'transparent',
                  color: '#000000',
                  padding: '0',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '700',
                  textDecoration: 'underline',
                  textDecorationColor: '#8C8C8C',
                  textUnderlineOffset: '4px',
                  fontFamily: "'Open Sans', sans-serif",
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  textAlign: 'center',
                  marginBottom: '2rem'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  View all Courses <Image src="/images/icon_courses.svg" width={15} height={15} alt="" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {isMobile && (
          <div className="blog-sidebar_show">
            {/* Newsletter */}
            <div className='newsletter-section_wrapper'>
              <div className="newsletter-section">
                <p className='newsletter_quote'>Feel Better Every Day with Yoga Tips</p>
                <h3 className="sidebar-heading">Get Our Weekly Yoga & Wellness Newsletter</h3>
                <p className="newsletter-description">
                  Discover the transformative power of yoga and holistic living. Our weekly newsletter is crafted for yoga lovers, wellness seekers, and anyone on a journey toward better mind-body balance.
                </p>

                <form className="newsletter-form form_detail" onSubmit={SubscribeHandle} noValidate>
                  <div>
                    <input
                      type="text"
                      placeholder="Enter your email"
                      className="newsletter-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {message.text && (
                      <p className={`newsletter-message ${message.type}`}>
                        {message.text}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="newsletter-button"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </form>
              </div>
            </div>

            {/* Related Articles */}
            <div className="related-articles">
              <h3 className="sidebar-heading related_text">Related Article</h3>
              <div className="related-list">
                {relatedBlogs.length === 0 ? (
                  <div style={{ padding: 12, color: '#888' }}>No related articles found.</div>
                ) : (
                  relatedBlogs.map(blog => {
                    const rawContent = blog.content || '';
                    const plainText = rawContent.replace(/<[^>]*>/g, '');
                    const shortDesc = plainText.trim().substring(0, 40);
                    const displayDesc = shortDesc.length === 40 ? `${shortDesc}...` : shortDesc;

                    return (
                      <Link href={`/blogs/${blog.slug}`} className="related-card" key={blog._id}>
                        <Image
                          src={blog.coverImage || 'https://via.placeholder.com/100'}
                          alt={blog.title}
                          className="related-image"
                          width={100}
                          height={100}
                        />
                        <div className="related-content">
                          <h4 className="related-title">
                            {blog.title.length > 30 ? blog.title.slice(0, 30) + '...' : blog.title}
                          </h4>
                          <p className="related-desc">{displayDesc}</p>
                          <p className="related-meta">
                            {formatDate(blog.createdAt)}{blog.timeDuration ? ` • ${blog.timeDuration} mins` : ''}
                          </p>
                        </div>
                      </Link>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* Login Modal */}
        {showLoginModal && (
          <div className="login-modal-overlay">
            <div className="login-modal-content">
              <div
                className="login-modal-close"
                onClick={() => setShowLoginModal(false)}
              >
                ×
              </div>

              <p className="login-modal-message">
                Before liking or Adding the comment, you need to Sign In
              </p>

              <div className="login-modal-buttons">
                <button
                  className="login-modal-button secondary"
                  onClick={() => setShowLoginModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="login-modal-button primary"
                  onClick={() => router.push(`/user/sign-in?location=blog_comment&returnUrl=${typeof window !== 'undefined' ? encodeURIComponent(window.location.pathname) : ''}`)}
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Comment Modal */}
        {showCommentModal && (
          <div className="comment-modal-overlay">
            <div className="comment-modal-box">
              <button
                className="comment-modal-close"
                onClick={() => setShowCommentModal(false)}
              >
                ×
              </button>
              <h2 className='leave_comment_heading'>Leave a Comment</h2>
              <p>Required fields are marked*</p>
              <form onSubmit={handleSubmitComment}>
                <div>
                  <label htmlFor="comment-content">Comment*</label>
                  <textarea
                    id="comment-content"
                    rows={4}
                    placeholder="Write your comment here"
                    value={commentForm.content}
                    onChange={e => setCommentForm({ ...commentForm, content: e.target.value })}
                  />
                  {formErrors.content && <div className="error-message">{formErrors.content}</div>}
                </div>
                <div className="comment-form-fields">
                  <div>
                    <label htmlFor="comment-name">Name*</label>
                    <input
                      id="comment-name"
                      type="text"
                      placeholder="Name"
                      value={commentForm.name}
                      onChange={e => setCommentForm({ ...commentForm, name: e.target.value })}
                    />
                    {formErrors.name && <div className="error-message">{formErrors.name}</div>}
                  </div>
                  <div>
                    <label htmlFor="comment-email">Email*</label>
                    <input
                      id="comment-email"
                      type="email"
                      placeholder="Email"
                      value={commentForm.email}
                      onChange={e => setCommentForm({ ...commentForm, email: e.target.value })}
                    />
                    {formErrors.email && <div className="error-message">{formErrors.email}</div>}
                  </div>
                  <div>
                    <label htmlFor="comment-country">Country*</label>
                    <input
                      id="comment-country"
                      type="text"
                      placeholder="Country"
                      value={commentForm.country}
                      onChange={e => setCommentForm({ ...commentForm, country: e.target.value })}
                    />
                    {formErrors.country && <div className="error-message">{formErrors.country}</div>}
                  </div>
                </div>
                <div>
                  <label>
                    <input
                      type="checkbox"
                      checked={saveDetails}
                      onChange={e => setSaveDetails(e.target.checked)}
                    />
                    Save my Name, email, and website in this browser for the next time i comment.
                  </label>
                </div>
                {formErrors.submit && <div className="error-message">{formErrors.submit}</div>}
                <button
                  type="submit"
                  className="submit-comment-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Form'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default BlogDetailClient;
