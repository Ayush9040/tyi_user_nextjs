'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import styles from './legacy.module.scss'

interface BiographySection {
  text: string
  inlineImage?: {
    src: string
    alt: string
    caption?: string
  }
  imagePosition?: 'left' | 'right'
}

interface Founder {
  id: number
  name: string
  role: string
  years: string
  thumbnail: string
  largeImage: string
  biography: string[]
  detailedBiography?: BiographySection[]
  gallery?: string[]
}

const founders: Founder[] = [
  {
    id: 1,
    name: 'Shri Madhavdasji',
    role: 'Spiritual Guide',
    years: '1800s',
    thumbnail: '/assets/legacy/madhavdasji.webp',
    largeImage: '/assets/legacy/madhavdasji.webp',
    biography: [
      'Shri Madhavdasji was the spiritual guide and mentor who played a pivotal role in shaping the foundation of The Yoga Institute.',
      'His teachings and wisdom laid the groundwork for the institute\'s philosophy and approach to yoga.',
    ],
  },
  {
    id: 2,
    name: 'Shri Yogendra ji',
    role: 'Founder',
    years: '1897 - 1989',
    thumbnail: '/assets/legacy/yogendra-ji.webp',
    largeImage: '/legacy/yogendra_ji.webp',
    biography: [
      'Shri Yogendra Ji laid down the foundation of The Yoga Institute, the oldest organized Yoga center in the world, in 1918. He is the architect of the evolution of Yoga that has happened in the world in the last 100 years. Furthermore, the western world was introduced to Yoga, for the first time ever, when Yogendra ji set up the first Yoga center in New York, America in 1920.',
      'Yogendra Ji\'s work drew the attention of researchers and scientists from all over the world. Experts and scholars from various universities began visiting the institute for further studies. He took a scientific approach to the study of Yoga, which was never done before. Yogendra ji firmly believed that people must be educated about Yoga before they start practicing it. Some of his greatest works are Hatha Yoga Simplified, Asana Simplified, Hygiene Simplified, and so on',
      'But the heart and soul of Shri Yogendraji\'s mission was always focused on introducing Yoga to the common man. He believed that Yoga was meant to be in service of the common man and not meant to be confined to ascetics or kept as a cultural secret. This was truly revolutionary for the day and age. He simplified complex yogic practices so that every common people could adopt and practice it safely. Some of his greatest works are Hatha Yoga Simplified, Asana Simplified, Hygiene Simplified, Facts about Yoga, and Guide to Meditation. He was a true yogi with total control over all aspects of being. He had been in a state of Samadhi for a considerable part of his life. Guru Shri Madhavdas Ji had trained Shri Yogendra Ji learned to use his prana to heal disease in others. He was a person of true siddhi, that is, metaphysical and spiritual gifts. He believed that if something is worth doing, it is worth doing well. He was a yogi who demonstrated that being a householder can also enable you to achieve mastery over your physical and mental senses.',
    ],
    detailedBiography: [
      {
        text: 'Yogendra, originally named Manibhai Desai, was born on 18 November 1897 into an Anavil Brahmin family in a village near Surat, Gujarat. Fondly called Mogha ("priceless one") during his childhood, he grew up under the care of his father, Haribhai Jivanji Desai, a school teacher, after losing his mother at the age of three. In 1916, at eighteen, after excelling at the Amalsad English School, he joined St. Xavier\'s College in Bombay. However, homesickness soon led him into depression and a loss of interest in studies. At the suggestion of his roommate, he reluctantly visited the Dharamshala of Paramahamsa Madhavadasaji at Madhav Baug on 26 August 1916, despite his initial skepticism toward sannyasis and sadhus. But as he later wrote in Paramahamsa ni Prasadi (1917), his doubts faded the moment their eyes met, and Madhavadasaji, too, was deeply impressed by Yogendra\'s potential as a worthy disciple.',
        inlineImage: {
          src: '/legacy/Yogendra_ early_years.webp',
          alt: 'Yogendra in his early years',
          caption: 'Yogendra in his early years',
        },
        imagePosition: 'right',
      },
      {
        text: 'It was during this difficult phase that his roommate suggested he visit the Dharamshala of Paramahamsa Madhavadasaji at Madhav Baug. Though skeptical of sannyasis and sadhus, Manibhai eventually agreed and visited on 26 August 1916. This encounter became a turning point in his life. In his later writing, Paramahamsa ni Prasadi (1917), he described how all his doubts dissolved the moment his eyes met those of the saint. Madhavadasaji, too, recognized in him a rare spiritual potential and accepted him not just as a follower, but as a capable disciple.',
      },
      {
        text: 'Yogendra, originally named Manibhai Desai, was born on 18 November 1897 into an Anavil Brahmin family in a village near Surat, Gujarat. Fondly called Mogha ("priceless one") during his childhood, he grew up under the care of his father, Haribhai Jivanji Desai, a school teacher, after losing his mother at the age of three. In 1916, at eighteen, after excelling at the Amalsad English School, he joined St. Xavier\'s College in Bombay. However, homesickness soon led him into depression and a loss of interest in studies. At the suggestion of his roommate, he reluctantly visited the Dharamshala of Paramahamsa Madhavadasaji at Madhav Baug on 26 August 1916, despite his initial skepticism toward sannyasis and sadhus. But as he later wrote in Paramahamsa ni Prasadi (1917), his doubts faded the moment their eyes met, and Madhavadasaji, too, was deeply impressed by Yogendra\'s potential as a worthy disciple.',
        inlineImage: {
          src: '/legacy/The_Yoga_Institute_New_York.webp',
          alt: 'The Yoga Institute in Harriman, New York',
          caption: 'The Yoga Institute in Harriman, New York',
        },
        imagePosition: 'left',
      },
      {
        text: 'It was during this difficult phase that his roommate suggested he visit the Dharamshala of Paramahamsa Madhavadasaji at Madhav Baug. Though skeptical of sannyasis and sadhus, Manibhai eventually agreed and visited on 26 August 1916. This encounter became a turning point in his life. In his later writing, Paramahamsa ni Prasadi (1917), he described how all his doubts dissolved the moment his eyes met those of the saint. Madhavadasaji, too, recognized in him a rare spiritual potential and accepted him not just as a follower, but as a capable disciple.',
      },
    ],
    gallery: [
      '/legacy/yogendra_full.webp',
      '/legacy/yogendra_fam.webp',
      '/legacy/yogendra_slider.webp',
      '/legacy/yoga_institution_newyork.webp',
      '/legacy/yogendra-himself.webp',
      '/legacy/yogendra_friend.webp',
      '/legacy/yogendra_full.webp',
      '/legacy/yogendra_fam.webp',
      '/legacy/yogendra_slider.webp',
    ],
  },
  {
    id: 3,
    name: 'Smt. Sitadevi Yogendra',
    role: 'Co-Founder',
    years: '1900s',
    thumbnail: '/assets/legacy/sitadevi.webp',
    largeImage: '/assets/legacy/sitadevi.webp',
    biography: [
      'Smt. Sitadevi Yogendra was the devoted wife and partner of Shri Yogendra. She played a crucial role in establishing and running The Yoga Institute.',
      'Her dedication and support were instrumental in the growth and success of the institute.',
    ],
  },
  {
    id: 4,
    name: 'Dr. Jayadeva Yogendra',
    role: 'Director',
    years: '1929 - 2018',
    thumbnail: '/assets/legacy/jayadeva.webp',
    largeImage: '/assets/legacy/jayadeva.webp',
    biography: [
      'Dr. Jayadeva Yogendra, son of Shri Yogendra, continued his father\'s legacy and modernized the institute\'s approach to yoga.',
      'He was instrumental in bringing scientific research and medical validation to yoga practices.',
    ],
  },
  {
    id: 5,
    name: 'Dr. Hansaji Yogendra',
    role: 'Director',
    years: '1947 - Present',
    thumbnail: '/assets/legacy/hansaji.webp',
    largeImage: '/assets/legacy/hansaji.webp',
    biography: [
      'Dr. Hansaji Yogendra is the current Director of The Yoga Institute. She has been instrumental in expanding the institute\'s reach globally.',
      'Her teachings emphasize the holistic approach to yoga, integrating physical, mental, and spiritual well-being.',
    ],
  },
  {
    id: 6,
    name: 'Hrishikesh Yogendra',
    role: 'Managing Trustee',
    years: '1970s - Present',
    thumbnail: '/assets/legacy/hrishi.webp',
    largeImage: '/assets/legacy/hrishi.webp',
    biography: [
      'Hrishikesh Yogendra represents the fourth generation of the Yogendra family, carrying forward the legacy of The Yoga Institute.',
      'He focuses on modernizing the institute while maintaining its traditional values and teachings.',
    ],
  },
]

export default function LegacyPage() {
  const [selectedFounder, setSelectedFounder] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if mobile on mount and window resize
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      if (mobile !== isMobile) {
        setIsMobile(mobile)
        setCurrentPage(0) // Reset page when switching between mobile/desktop
      }
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [isMobile])

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setSelectedFounder((prev) => (prev + 1) % founders.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  useEffect(() => {
    // Reset gallery page when founder changes
    setCurrentPage(0)
  }, [selectedFounder])

  const handleFounderClick = (index: number) => {
    setSelectedFounder(index)
    setIsAutoPlaying(false)
    setCurrentPage(0) // Reset gallery when changing founder
  }

  const currentFounder = founders[selectedFounder]
  const galleryImages = currentFounder.gallery || []
  const imagesPerPage = isMobile ? 3 : 6 // Show 3 images on mobile, 6 on desktop
  const totalPages = Math.ceil(galleryImages.length / imagesPerPage)

  console.log('Gallery debug:', {
    isMobile,
    galleryImagesLength: galleryImages.length,
    imagesPerPage,
    totalPages,
    currentPage
  })

  const handlePrevGallery = () => {
    console.log('Prev clicked, current page:', currentPage)
    setCurrentPage((prev) => {
      const newPage = Math.max(0, prev - 1)
      console.log('New page:', newPage)
      return newPage
    })
  }

  const handleNextGallery = () => {
    console.log('Next clicked, current page:', currentPage, 'total pages:', totalPages)
    setCurrentPage((prev) => {
      const newPage = Math.min(totalPages - 1, prev + 1)
      console.log('New page:', newPage)
      return newPage
    })
  }

  const visibleImages = galleryImages.slice(
    currentPage * imagesPerPage,
    (currentPage + 1) * imagesPerPage
  )

  return (
   
      <div className={styles.legacyPageContainer}>
        <Header />
        <main className={styles.legacyPage}>
        <section className={styles.heroSection}>
          <p className={styles.subtitle}>Inspired by our visionary founders</p>
          <h1 className={styles.title}>
            Honoring the Founders Whose Vision Lights Our Path
          </h1>
          <p className={styles.description}>
            From their pioneering vision to today&apos;s digital-first world, we continue their legacy by crafting high-impact short videos that help brands connect, inspire, and grow.
          </p>
        </section>

        <section className={styles.thumbnailsSection}>
          {founders.map((founder, index) => (
            <button
              key={founder.id}
              className={`${styles.thumbnail} ${
                selectedFounder === index ? styles.active : ''
              }`}
              onClick={() => handleFounderClick(index)}
              aria-pressed={selectedFounder === index}
              aria-label={`View ${founder.name}'s biography`}
            >
              <Image
                src={founder.thumbnail}
                alt={founder.name}
                width={180}
                height={220}
                quality={90}
                className={styles.thumbnailImage}
              />
            </button>
          ))}
        </section>


{/* 
        <section className={styles.biographySection} aria-live="polite">
          
          <article className={styles.biographyContent}>
            <div className={styles.topSection}>
              <div className={styles.leftColumn}>
                <div className={styles.imageContainer}>
                  <Image
                    src={currentFounder.largeImage}
                    alt={currentFounder.name}
                    width={400}
                    height={500}
                    quality={95}
                    priority
                    className={styles.largeImage}
                  />
                </div>
              </div>

              <div className={styles.rightColumn}>
                <div className={styles.headerRow}>
                  <h2 className={styles.founderNameDesktop}>{currentFounder.name}</h2>
                  <div className={styles.founderInfoRight}>
                    <p className={styles.founderRoleRight}>{currentFounder.role}</p>
                    <p className={styles.founderYearsRight}>{currentFounder.years}</p>
                  </div>
                </div>

                <header className={styles.mobileHeader}>
                  <h2 className={styles.founderNameMobile}>{currentFounder.name}</h2>
                  <p className={styles.founderRole}>{currentFounder.role}</p>
                  <p className={styles.founderYearsMobile}>{currentFounder.years}</p>
                </header>
                
                {currentFounder.biography[0] && (
                  <p className={styles.biographyText}>
                    {currentFounder.biography[0]}
                  </p>
                )}

                {currentFounder.biography[1] && (
                  <p className={`${styles.biographyText} ${styles.secondParagraphDesktop}`}>
                    {currentFounder.biography[1]}
                  </p>
                )}
              </div>
            </div>

            {currentFounder.biography[1] && (
              <div className={styles.secondParagraph}>
                <p className={styles.biographyText}>
                  {currentFounder.biography[1]}
                </p>
              </div>
            )}

            {currentFounder.biography.length > 2 && (
              <div className={styles.fullWidthSection}>
                <p className={styles.biographyText}>
                  {currentFounder.biography[2]}
                </p>
              </div>
            )}

            <div className={styles.additionalContent}>
              {currentFounder.detailedBiography && currentFounder.detailedBiography.map((section, index) => (
                <div key={`detailed-${index}`} className={styles.detailedSection}>
                  {section.inlineImage ? (
                    <div className={`${styles.inlineImageSection} ${section.imagePosition === 'left' ? styles.imageLeft : styles.imageRight}`}>
                      {section.imagePosition === 'left' && (
                        <div className={styles.inlineImageContainer}>
                          <Image
                            src={section.inlineImage.src}
                            alt={section.inlineImage.alt}
                            width={320}
                            height={240}
                            quality={90}
                            className={styles.inlineImage}
                          />
                          {section.inlineImage.caption && (
                            <p className={styles.imageCaption}>{section.inlineImage.caption}</p>
                          )}
                        </div>
                      )}
                      <p className={styles.biographyText}>{section.text}</p>
                      {section.imagePosition !== 'left' && (
                        <div className={styles.inlineImageContainer}>
                          <Image
                            src={section.inlineImage.src}
                            alt={section.inlineImage.alt}
                            width={350}
                            height={450}
                            quality={90}
                            className={styles.inlineImage}
                          />
                          {section.inlineImage.caption && (
                            <p className={styles.imageCaption}>{section.inlineImage.caption}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className={styles.biographyText}>{section.text}</p>
                  )}
                </div>
              ))}

              {galleryImages.length > 0 && (
                <div className={styles.galleryCarousel}>
                  <button
                    className={styles.carouselArrow}
                    onClick={handlePrevGallery}
                    disabled={currentPage === 0}
                    aria-label="Previous images"
                  >
                    <Image
                      src="/images/leftarrow.svg"
                      alt="Previous"
                      width={40}
                      height={40}
                    />
                  </button>

                  <div className={styles.galleryWrapper}>
                    <div className={styles.gallery}>
                      {visibleImages.map((image, index) => (
                        <div key={index} className={styles.galleryItem}>
                          <Image
                            src={image}
                            alt={`${currentFounder.name} - Gallery image ${currentPage * imagesPerPage + index + 1}`}
                            width={400}
                            height={300}
                            quality={85}
                            className={styles.galleryImage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className={styles.carouselArrow}
                    onClick={handleNextGallery}
                    disabled={currentPage >= totalPages - 1}
                    aria-label="Next images"
                  >
                    <Image
                      src="/images/rightarrow.svg"
                      alt="Next"
                      width={40}
                      height={40}
                    />
                  </button>
                </div>
              )}
            </div>
          </article>
        </section> */}

        <section className={styles.biographySection} aria-live="polite">
  <article className={styles.biographyContent}>
    {/* Mobile header above image */}
    <div className={styles.mobileHeaderTop}>
      <div className={styles.founderLabel}>Founder</div>
      <div className={styles.founderMetaRow}>
        <h2 className={styles.founderNameMobileTop}>{currentFounder.name}</h2>
        <div className={styles.founderInfoMobile}>
          <p className={styles.founderRoleMobileTop}>{currentFounder.role}</p>
          <p className={styles.founderYearsMobileTop}>{currentFounder.years}</p>
        </div>
      </div>
    </div>

    <div className={styles.topSection}>
      <div className={styles.leftColumn}>
        <div className={styles.imageContainer}>
          <Image
            src={currentFounder.largeImage}
            alt={currentFounder.name}
            width={400}
            height={500}
            quality={95}
            priority
            className={styles.largeImage}
          />
        </div>
      </div>

      <div className={styles.rightColumn}>
        <div className={styles.headerRow}>
          <h2 className={styles.founderNameDesktop}>{currentFounder.name}</h2>
          <div className={styles.founderInfoRight}>
            <p className={styles.founderRoleRight}>{currentFounder.role}</p>
            <p className={styles.founderYearsRight}>{currentFounder.years}</p>
          </div>
        </div>
        
        {currentFounder.biography[0] && (
          <p className={styles.biographyText}>
            {currentFounder.biography[0]}
          </p>
        )}

        {currentFounder.biography[1] && (
          <p className={`${styles.biographyText} ${styles.secondParagraphDesktop}`}>
            {currentFounder.biography[1]}
          </p>
        )}
      </div>
    </div>

    {currentFounder.biography[1] && (
      <div className={styles.secondParagraph}>
        <p className={styles.biographyText}>
          {currentFounder.biography[1]}
        </p>
      </div>
    )}

    {currentFounder.biography.length > 2 && (
      <div className={styles.fullWidthSection}>
        <p className={styles.biographyText}>
          {currentFounder.biography[2]}
        </p>
      </div>
    )}

    <div className={styles.additionalContent}>
      {currentFounder.detailedBiography && currentFounder.detailedBiography.map((section, index) => (
        <div key={`detailed-${index}`} className={styles.detailedSection}>
          {section.inlineImage ? (
            <div className={`${styles.inlineImageSection} ${section.imagePosition === 'left' ? styles.imageLeft : styles.imageRight}`}>
              {section.imagePosition === 'left' && (
                <div className={styles.inlineImageContainer}>
                  <Image
                    src={section.inlineImage.src}
                    alt={section.inlineImage.alt}
                    width={320}
                    height={240}
                    quality={90}
                    className={styles.inlineImage}
                  />
                  {section.inlineImage.caption && (
                    <p className={styles.imageCaption}>{section.inlineImage.caption}</p>
                  )}
                </div>
              )}
              <p className={styles.biographyText}>{section.text}</p>
              {section.imagePosition !== 'left' && (
                <div className={styles.inlineImageContainer}>
                  <Image
                    src={section.inlineImage.src}
                    alt={section.inlineImage.alt}
                    width={350}
                    height={450}
                    quality={90}
                    className={styles.inlineImage}
                  />
                  {section.inlineImage.caption && (
                    <p className={styles.imageCaption}>{section.inlineImage.caption}</p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <p className={styles.biographyText}>{section.text}</p>
          )}
        </div>
      ))}

      {galleryImages.length > 0 && (
        <div className={styles.galleryCarousel}>
          <button
            className={styles.carouselArrow}
            onClick={handlePrevGallery}
            disabled={currentPage === 0}
            aria-label="Previous images"
          >
            <Image
              src="/images/leftarrow.svg"
              alt="Previous"
              width={40}
              height={40}
            />
          </button>

          <div className={styles.galleryWrapper}>
            <div className={styles.gallery}>
              {visibleImages.map((image, index) => (
                <div key={index} className={styles.galleryItem}>
                  <Image
                    src={image}
                    alt={`${currentFounder.name} - Gallery image ${currentPage * imagesPerPage + index + 1}`}
                    width={400}
                    height={300}
                    quality={85}
                    className={styles.galleryImage}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            className={styles.carouselArrow}
            onClick={handleNextGallery}
            disabled={currentPage >= totalPages - 1}
            aria-label="Next images"
          >
            <Image
              src="/images/rightarrow.svg"
              alt="Next"
              width={40}
              height={40}
            />
          </button>
        </div>
      )}
    </div>
  </article>
</section>
        </main>
        <Footer />
      </div>
  )
            
}
