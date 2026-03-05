'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import styles from './styles.module.scss'

export default function SocialResponsibilityPage() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      <main className={styles.main}>
        <section className={styles.heroSection}>
          <div className={styles.contentWrapper}>
            <div className={styles.contentArea}>
              <p className={styles.tagline}>SERVING COMMUNITIES WITH HEART</p>
              <h1 className={styles.heading}>
                Wellness Beyond Boundaries — For Every Being.
              </h1>
              <p className={styles.description}>
                From food seva to mental wellness, from special needs to frontline heroes — we bring hope, health, and humanity, creating a kinder and more connected world.
              </p>
              <button className={styles.donateButton} aria-label="Donate to support our social responsibility initiatives">
                Donate Now
              </button>
              <div className={styles.statsContainer}>
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>
                    <span className={styles.desktopStats}>40L+</span>
                    <span className={styles.mobileStats}>40+</span>
                  </div>
                  <div className={styles.statLabel}>Meals Served</div>
                </div>
                <div className={styles.statDivider} aria-hidden="true" />
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>10K+</div>
                  <div className={styles.statLabel}>Frontline Trained</div>
                </div>
                <div className={styles.statDivider} aria-hidden="true" />
                <div className={styles.statItem}>
                  <div className={styles.statNumber}>5K+</div>
                  <div className={styles.statLabel}>Trees Planted</div>
                </div>
              </div>
            </div>
            <div className={styles.imageArea}>
              <div className={styles.imageWrapper}>
                <Image
                  src="/social-responsibility/social_hero.svg"
                  alt="Children from our community programs"
                  fill
                  priority
                  className={styles.heroImage}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className={styles.imageGradient} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* Annam Brahma Section */}
        <section className={styles.annamBrahmaSection}>
          <div className={styles.annamBrahmaWrapper}>
            <div className={styles.annamBrahmaImageArea}>
              <div className={styles.annamBrahmaImageWrapper}>
                <Image
                  src="/social-responsibility/annam_brahma.svg"
                  alt="Annam Brahma initiative - serving meals to communities"
                  fill
                  className={styles.annamBrahmaImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                />
              </div>
            </div>
            <div className={styles.annamBrahmaContent}>
              <h2 className={styles.annamBrahmaHeading}>Annam Brahma</h2>
              <p className={styles.annamBrahmaDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit.<br />
                Every meal we serve carries the intention to uplift lives and restore hope.<br />
                Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.annamBrahmaStats}>
                <div className={styles.annamBrahmaStatItem}>
                  <div className={styles.annamBrahmaStatNumber}>40L+</div>
                  <div className={styles.annamBrahmaStatLabel}>Meals Served</div>
                </div>
                <div className={styles.annamBrahmaStatDivider} aria-hidden="true" />
                <div className={styles.annamBrahmaStatItem}>
                  <div className={styles.annamBrahmaStatNumber}>1500+</div>
                  <div className={styles.annamBrahmaStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.annamBrahmaStatDivider} aria-hidden="true" />
                <div className={styles.annamBrahmaStatItem}>
                  <div className={styles.annamBrahmaStatNumber}>1.5L+</div>
                  <div className={styles.annamBrahmaStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.annamBrahmaCTAs}>
                <Link href="#" className={styles.annamBrahmaDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.annamBrahmaArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.annamBrahmaLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.annamBrahmaArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Police Section */}
        <section className={styles.policeSection}>
          <div className={styles.policeWrapper}>
            <div className={styles.policeContent}>
              <h2 className={styles.policeHeading}>Police</h2>
              <p className={styles.policeDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit. <br /> Every meal we serve carries the intention to uplift lives and restore hope. <br /> Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.policeStats}>
                <div className={styles.policeStatItem}>
                  <div className={styles.policeStatNumber}>40L+</div>
                  <div className={styles.policeStatLabel}>Meals Served</div>
                </div>
                <div className={styles.policeStatDivider} aria-hidden="true" />
                <div className={styles.policeStatItem}>
                  <div className={styles.policeStatNumber}>1500+</div>
                  <div className={styles.policeStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.policeStatDivider} aria-hidden="true" />
                <div className={styles.policeStatItem}>
                  <div className={styles.policeStatNumber}>1.5L+</div>
                  <div className={styles.policeStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.policeCTAs}>
                <Link href="#" className={styles.policeDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.policeArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.policeLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.policeArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
            <div className={styles.policeImageArea}>
              <div className={styles.policeImageWrapper}>
                <Image
                  src="/social-responsibility/police.svg"
                  alt="Police officers participating in wellness programs"
                  fill
                  className={styles.policeImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Truckasana Section */}
        <section className={styles.truckasanaSection}>
          <div className={styles.truckasanaWrapper}>
            <div className={styles.truckasanaImageArea}>
              <div className={styles.truckasanaImageWrapper}>
                <Image
                  src="/social-responsibility/truckasana.svg"
                  alt="Truckasana - outdoor fitness and yoga sessions"
                  fill
                  className={styles.truckasanaImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                />
              </div>
            </div>
            <div className={styles.truckasanaContent}>
              <h2 className={styles.truckasanaHeading}>Truckasana</h2>
              <p className={styles.truckasanaDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit. <br /> Every meal we serve carries the intention to uplift lives and restore hope. <br /> Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.truckasanaStats}>
                <div className={styles.truckasanaStatItem}>
                  <div className={styles.truckasanaStatNumber}>40L+</div>
                  <div className={styles.truckasanaStatLabel}>Meals Served</div>
                </div>
                <div className={styles.truckasanaStatDivider} aria-hidden="true" />
                <div className={styles.truckasanaStatItem}>
                  <div className={styles.truckasanaStatNumber}>1500+</div>
                  <div className={styles.truckasanaStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.truckasanaStatDivider} aria-hidden="true" />
                <div className={styles.truckasanaStatItem}>
                  <div className={styles.truckasanaStatNumber}>1.5L+</div>
                  <div className={styles.truckasanaStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.truckasanaCTAs}>
                <Link href="#" className={styles.truckasanaDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.truckasanaArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.truckasanaLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.truckasanaArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Yoga for Transgender Community Section */}
        <section className={styles.transgenderSection}>
          <div className={styles.transgenderWrapper}>
            <div className={styles.transgenderContent}>
              <h2 className={styles.transgenderHeading}>Yoga for Transgender Community</h2>
              <p className={styles.transgenderDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit. <br /> Every meal we serve carries the intention to uplift lives and restore hope. <br /> Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.transgenderStats}>
                <div className={styles.transgenderStatItem}>
                  <div className={styles.transgenderStatNumber}>40L+</div>
                  <div className={styles.transgenderStatLabel}>Meals Served</div>
                </div>
                <div className={styles.transgenderStatDivider} aria-hidden="true" />
                <div className={styles.transgenderStatItem}>
                  <div className={styles.transgenderStatNumber}>1500+</div>
                  <div className={styles.transgenderStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.transgenderStatDivider} aria-hidden="true" />
                <div className={styles.transgenderStatItem}>
                  <div className={styles.transgenderStatNumber}>1.5L+</div>
                  <div className={styles.transgenderStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.transgenderCTAs}>
                <Link href="#" className={styles.transgenderDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.transgenderArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.transgenderLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.transgenderArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
            <div className={styles.transgenderImageArea}>
              <div className={styles.transgenderImageWrapper}>
                <Image
                  src="/social-responsibility/transgender.svg"
                  alt="Yoga for Transgender Community - wellness and empowerment"
                  fill
                  className={styles.transgenderImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Yoga for Special need kids Section */}
        <section className={styles.specialKidsSection}>
          <div className={styles.specialKidsWrapper}>
            <div className={styles.specialKidsImageArea}>
              <div className={styles.specialKidsImageWrapper}>
                <Image
                  src="/social-responsibility/special_kids.svg"
                  alt="Yoga for Special need kids - inclusive wellness programs"
                  fill
                  className={styles.specialKidsImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                />
              </div>
            </div>
            <div className={styles.specialKidsContent}>
              <h2 className={styles.specialKidsHeading}>Yoga for Special need kids</h2>
              <p className={styles.specialKidsDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit. <br /> Every meal we serve carries the intention to uplift lives and restore hope. <br /> Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.specialKidsStats}>
                <div className={styles.specialKidsStatItem}>
                  <div className={styles.specialKidsStatNumber}>40L+</div>
                  <div className={styles.specialKidsStatLabel}>Meals Served</div>
                </div>
                <div className={styles.specialKidsStatDivider} aria-hidden="true" />
                <div className={styles.specialKidsStatItem}>
                  <div className={styles.specialKidsStatNumber}>1500+</div>
                  <div className={styles.specialKidsStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.specialKidsStatDivider} aria-hidden="true" />
                <div className={styles.specialKidsStatItem}>
                  <div className={styles.specialKidsStatNumber}>1.5L+</div>
                  <div className={styles.specialKidsStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.specialKidsCTAs}>
                <Link href="#" className={styles.specialKidsDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.specialKidsArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.specialKidsLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.specialKidsArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Trees Plantation Section */}
        <section className={styles.treesPlantationSection}>
          <div className={styles.treesPlantationWrapper}>
            <div className={styles.treesPlantationContent}>
              <h2 className={styles.treesPlantationHeading}>Trees Plantation</h2>
              <p className={styles.treesPlantationDescription}>
                Annambramha is more than an initiative — it is a movement rooted in compassion, service, and the belief that food is a fundamental right, not a privilege. Since 2018, we have been committed to ensuring that sattvik, wholesome meals reach those who need them the most. With over 40 lakh meals served to date, our journey continues with dignity, care, and an unwavering resolve to nourish both body and spirit. <br /> Every meal we serve carries the intention to uplift lives and restore hope. <br /> Our mission is driven by the simple yet powerful belief that nourishment can transform communities.
              </p>
              <div className={styles.treesPlantationStats}>
                <div className={styles.treesPlantationStatItem}>
                  <div className={styles.treesPlantationStatNumber}>40L+</div>
                  <div className={styles.treesPlantationStatLabel}>Meals Served</div>
                </div>
                <div className={styles.treesPlantationStatDivider} aria-hidden="true" />
                <div className={styles.treesPlantationStatItem}>
                  <div className={styles.treesPlantationStatNumber}>1500+</div>
                  <div className={styles.treesPlantationStatLabel}>People Fed Daily</div>
                </div>
                <div className={styles.treesPlantationStatDivider} aria-hidden="true" />
                <div className={styles.treesPlantationStatItem}>
                  <div className={styles.treesPlantationStatNumber}>1.5L+</div>
                  <div className={styles.treesPlantationStatLabel}>Meals/Month</div>
                </div>
              </div>
              <div className={styles.treesPlantationCTAs}>
                <Link href="#" className={styles.treesPlantationDonateLink}>
                  <span>Donate</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.treesPlantationArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
                <Link href="#" className={styles.treesPlantationLearnLink}>
                  <span>Learn more</span>
                  <Image
                    src="/icons/arrow_tilt.svg"
                    alt=""
                    width={18}
                    height={18}
                    className={styles.treesPlantationArrowIcon}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
            <div className={styles.treesPlantationImageArea}>
              <div className={styles.treesPlantationImageWrapper}>
                <Image
                  src="/social-responsibility/trees_plantation.svg"
                  alt="Trees Plantation - environmental sustainability and community growth"
                  fill
                  className={styles.treesPlantationImage}
                  sizes="(max-width: 1024px) 100vw, 528px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Section */}
        <section className={styles.bottomCTASection}>
          <div className={styles.bottomCTABackground}>
            <Image
              src="/social-responsibility/bottom_section.svg"
              alt="Community members participating in social responsibility initiatives"
              fill
              className={styles.bottomCTABackgroundImage}
              sizes="100vw"
              priority
            />
            <div className={styles.bottomCTADarkOverlay} aria-hidden="true" />
          </div>
          <div className={styles.bottomCTAContent}>
            <p className={styles.bottomCTAText}>
              Your support transforms lives, strengthens our community, and inspires lasting change.
            </p>
            <button className={styles.bottomCTADonateButton} aria-label="Donate to support our social responsibility initiatives">
              Donate Now
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
