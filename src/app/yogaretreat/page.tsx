"use client";
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import { BASE_URL_BOOK_BUTTON } from '@/lib/endpoints';

interface Retreat {
    id: number;
    title: string;
    image: string;
    description: string;
    dates: string[];
    activities: string[];
    cost: string;
    time: string;
    location: string;
    slug: string;
}

// Retreats data will be fetched from API

const scheduleData = [
    { time: "05:20 AM", activity: "Wake up" },
    { time: "06:00 AM", activity: "Satsang (group meditation, chanting and talk)" },
    { time: "07:30 AM", activity: "Tea" },
    { time: "08:00 AM", activity: "Asana Class - separate classes for beginners" },
    { time: "10:00 AM", activity: "Brunch (Indian vegetarian meal)" },
    { time: "12:30 PM", activity: "Asana Coaching (Optional)" },
    { time: "01:30 PM", activity: "Lecture (talks on various yoga topics)" },
    { time: "02:30 PM", activity: "Dinner (Indian vegetarian meal)" },
    { time: "03:30 PM", activity: "Satsang (group meditation, chanting and talk)" },
    { time: "06:00 PM", activity: "Karma Yoga (selfless service)" }
];

const facilities = [
    {
        title: "Spacious Herbal Rooms",
        desc: "Rooms with herbal décor, king-sized or dual beds for restful stays.",
        image: "/yoga-retreat/herbalrooms.webp"
    },
    {
        title: "Eco-Friendly Bathrooms",
        desc: "Private lavatories with eco-friendly toiletries and amenities.",
        image: "/yoga-retreat/ecofriendlybathrooms.webp"
    },
    {
        title: "Climate-Controlled Comfort",
        desc: "Air-conditioning and ceiling fans provided for added relaxation.",
        image: "/yoga-retreat/climatecontrolled.webp"
    },
    {
        title: "Private Room Option",
        desc: "Private room upgrades available on request (extra charges apply).",
        image: "/yoga-retreat/privaterooms.webp"
    },
    {
        title: "Sattvic Plant-Based Meals",
        desc: "Nourishing, Ayurvedic, plant-based meals prepared with local produce.",
        image: "/yoga-retreat/sattvicplant.webp"
    },
    {
        title: "Detox Juices & Herbal Teas",
        desc: "Fresh detox juices and energizing herbal teas throughout your retreat.",
        image: "/yoga-retreat/detoxjuice.webp"
    },
    {
        title: "Close to Kihim Beach",
        desc: "A tranquil retreat just a 90-minute drive from Mumbai’s bustle.",
        image: "/yoga-retreat/kihimbeach.webp"
    },
    {
        title: "Travel Assistance",
        desc: "Help with local travel arrangements and transportation if needed.",
        image: "/yoga-retreat/travelassistant.webp"
    },
    {
        title: "Safe & Secure Stay",
        desc: "24/7 staff assistance ensuring your peace of mind.",
        image: "/yoga-retreat/safesecurestay.webp"
    }
];

const specialHighlights = [
    {
        title: "Holistic Approach",
        desc: "Mind, body, and soul wellness through yoga, meditation, and nature",
        icon: "/yoga-retreat/icon/holisticapproach.svg",
        bgColor: "#ECF0F3",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp",
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    },
    {
        title: "Experienced & Skilled Teachers",
        desc: "Learn from certified experts dedicated to your physical and spiritual growth.",
        icon: "/yoga-retreat/icon/expierencedandskilled.svg",
        bgColor: "#F3E5F5",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp", // Fallback helper
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    },
    {
        title: "Nourishing, Wholesome Sattvic Food",
        desc: "Organic, plant-based meals designed to detoxify and energize your body.",
        icon: "/yoga-retreat/icon/nourishing.svg",
        bgColor: "#F9FBE7",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp",
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    },
    {
        title: "Natural & Peaceful Environment",
        desc: "A serene sanctuary away from the city's bustle, perfect for deep reflection.",
        icon: "/yoga-retreat/icon/naturalandpeaceful.svg",
        bgColor: "#FBE9E7",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp",
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    },
    {
        title: "Personalized Attention",
        desc: "Small group sizes ensuring individual guidance and support for every participant.",
        icon: "/yoga-retreat/icon/personalizedattention.svg",
        bgColor: "#F1F8E9",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp",
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    },
    {
        title: "Affordable Wellness",
        desc: "High-quality retreat experiences accessible to everyone seeking balance.",
        icon: "/yoga-retreat/icon/affordablewellness.svg",
        bgColor: "#F1F8E9",
        mobileImage: "/yoga-retreat/mobile/holisticapproach.webp",
        desktopImage: "/yoga-retreat/holisticapproach.webp"
    }
];

const faqs = [
    {
        question: "What is included in the retreat package?",
        answer: "Our retreat packages typically include accommodation, all plant-based meals, detox juices, herbal teas, guided yoga sessions, meditation workshops, and forest walks. Specific inclusions may vary by theme."
    },
    {
        question: "Are the retreats suitable for beginners?",
        answer: "Absolutely! Our instructors are highly experienced and provide modifications for all levels, ensuring everyone feels comfortable and supported throughout their journey."
    },
    {
        question: "What should I bring to the retreat?",
        answer: "We recommend comfortable yoga attire, walking shoes for forest trails, a reusable water bottle, personal toiletries, and any personal medications. Yoga mats and props are provided."
    },
    {
        question: "How do I get to the retreat center?",
        answer: "The retreat center is a scenic 90-minute drive from Mumbai. We can also assist with local travel arrangements or group transportation from common pickup points."
    },
    {
        question: "What type of food is served?",
        answer: "We serve nourishing, Ayurvedic, plant-based Sattvic meals prepared with fresh, local produce. Our food is designed to support detoxification and enhance your overall wellness."
    }
];

interface BookingModalProps {
    retreat: Retreat;
    onClose: () => void;
    onBook: (retreat: Retreat, date: string) => void;
}

const BookingModal = ({ retreat, onClose, onBook }: BookingModalProps) => {
    const [selectedMonth, setSelectedMonth] = useState("All months");

    const months = useMemo(() => {
        const monthSet = new Set<string>();
        retreat.dates.forEach(dateStr => {
            const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            monthNames.forEach(m => {
                if (dateStr.includes(m)) {
                    const yearMatch = dateStr.match(new RegExp(`${m}\\s+(\\d{4})`));
                    if (yearMatch) {
                        monthSet.add(`${m} ${yearMatch[1]}`);
                    } else {
                        monthSet.add(m);
                    }
                }
            });
        });
        return Array.from(monthSet);
    }, [retreat.dates]);

    const filteredDates = useMemo(() => {
        if (selectedMonth === "All months") return retreat.dates;
        return retreat.dates.filter(dateStr => dateStr.includes(selectedMonth));
    }, [retreat.dates, selectedMonth]);

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modalSection} onClick={(e) => e.stopPropagation()}>
                <div className={styles.modalHeaderRow}>
                    <div className={styles.modalTitleGroup}>
                        <h2 className={styles.modalHeading}>Available Dates - {retreat.title}</h2>
                        <p className={styles.modalSubheading}>Select your preferred retreat date and proceed with booking.</p>
                    </div>
                    <button className={styles.modalCloseBtn} onClick={onClose}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6L18 18" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <div className={styles.filterRow}>
                    <span className={styles.filterLabel}>Filter by month:</span>
                    <select
                        className={styles.filterSelect}
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                    >
                        <option value="All months">All months</option>
                        {months.map(m => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.datesListWrapper}>
                    {filteredDates.length > 0 ? (
                        filteredDates.map((dateString, idx) => (
                            <div key={idx} className={styles.dateOverlayRow}>
                                <span className={styles.dateRowText}>{dateString}</span>
                                <button
                                    className={styles.modalBookBtn}
                                    onClick={() => onBook(retreat, dateString)}
                                >
                                    Book Now
                                </button>
                            </div>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', padding: '40px', color: '#595959' }}>No dates available for the selected month.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

interface ScheduleModalProps {
    retreat: Retreat;
    onClose: () => void;
}

const ScheduleModal = ({ retreat, onClose }: ScheduleModalProps) => {
    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.scheduleModalSection} onClick={(e) => e.stopPropagation()}>
                <button className={styles.scheduleClose} onClick={onClose}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24">
                        <path d="M18 6L6 18M6 6L18 18" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>

                <div className={styles.scheduleHeader}>
                    <h2 className={styles.scheduleTitle}>Schedule</h2>
                    <p className={styles.scheduleSubtitle}>Discover our carefully structured daily schedule options designed to support your transformative journey.</p>
                </div>

                <div className={styles.scheduleGrid}>
                    <div className={styles.scheduleColumn}>
                        {scheduleData.slice(0, 5).map((item, idx) => (
                            <div key={idx} className={styles.scheduleItem}>
                                <span className={styles.timeText}>{item.time}</span>
                                <div className={styles.scheduleDivider} />
                                <span className={styles.activityText}>{item.activity}</span>
                            </div>
                        ))}
                    </div>
                    <div className={styles.scheduleColumn}>
                        {scheduleData.slice(5).map((item, idx) => (
                            <div key={idx} className={styles.scheduleItem}>
                                <span className={styles.timeText}>{item.time}</span>
                                <div className={styles.scheduleDivider} />
                                <span className={styles.activityText}>{item.activity}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const YogaRetreatPage = () => {
    const gridRef = useRef<HTMLDivElement>(null);
    const facilitiesGridRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [facilitiesActiveIndex, setFacilitiesActiveIndex] = useState(0);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
    const [selectedRetreat, setSelectedRetreat] = useState<Retreat | null>(null);
    const [selectedScheduleRetreat, setSelectedScheduleRetreat] = useState<Retreat | null>(null);
    const [expandedRetreatId, setExpandedRetreatId] = useState<number | null>(null);
    const [activeSpecialIndex, setActiveSpecialIndex] = useState(0);
    const [isSpecialExpanded, setIsSpecialExpanded] = useState(false);

    const [isMobile, setIsMobile] = useState(false);
    const [retreats, setRetreats] = useState<Retreat[]>([]);
    const [retreatsLoading, setRetreatsLoading] = useState(true);
    const [retreatsError, setRetreatsError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth <= 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleScroll = () => {
        if (gridRef.current) {
            const container = gridRef.current;
            if (!container.children.length) return;
            const firstChild = container.children[0] as HTMLElement;
            const secondChild = container.children.length > 1 ? (container.children[1] as HTMLElement) : null;
            const itemWidth = secondChild ? secondChild.offsetLeft - firstChild.offsetLeft : firstChild.offsetWidth;
            const index = Math.round(container.scrollLeft / itemWidth);
            if (index !== activeIndex) {
                setActiveIndex(index);
            }
        }
    };

    const handleFacilitiesScroll = () => {
        if (facilitiesGridRef.current) {
            const container = facilitiesGridRef.current;
            if (!container.children.length) return;
            const firstChild = container.children[0] as HTMLElement;
            const secondChild = container.children.length > 1 ? (container.children[1] as HTMLElement) : null;
            const itemWidth = secondChild ? secondChild.offsetLeft - firstChild.offsetLeft : firstChild.offsetWidth;
            const index = Math.round(container.scrollLeft / itemWidth);
            if (index !== facilitiesActiveIndex) {
                setFacilitiesActiveIndex(index);
            }
        }
    };

    const toggleFaq = (index: number) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    const handleBookNow = (retreat: Retreat, date: string) => {
        window.location.href = `${BASE_URL_BOOK_BUTTON}enrollment/healthy-weightloss`;
        setSelectedRetreat(null);
    };

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedRetreat || selectedScheduleRetreat) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedRetreat, selectedScheduleRetreat]);

    // Fetch Retreats from API
    useEffect(() => {
        const fetchRetreats = async () => {
            try {
                const res = await fetch('https://tyi-test.theyogainstitute.org/cms-redis-api/v1/newCourse/courses/filter-by-category?page=1&limit=10&courseType=YOGARETREAT');
                if (!res.ok) throw new Error('Failed to fetch retreats');
                const json = await res.json();
                
                if (!json.success || !Array.isArray(json.data)) throw new Error('Invalid API response');

                const mappedRetreats: Retreat[] = json.data.map((item: any, index: number) => ({
                    id: index + 1,
                    title: item.title,
                    image: item.bannerImages?.[0] ?? item.courseCardImages?.[0] ?? '/yoga-retreat/forestyogaretreat.webp',
                    description: item.sections?.[0]?.desc ?? item.desc ?? '',
                    dates: item.startDates ?? [],
                    activities: ['Daily Yoga', 'Forest Walks', 'Mindfulness Workshops'],
                    cost: item.fees?.[0] ? `₹${item.fees[0].amount.toLocaleString('en-IN')} Per Person - Inclusive of 8 Meals` : 'Contact for pricing',
                    time: item.schedule?.timings ?? '',
                    location: item.location || 'Alibaug Forest Sanctuary',
                    slug: item.courseSlug || item.slug || ''
                }));
                
                setRetreats(mappedRetreats);
            } catch (err: any) {
                console.error('Error fetching retreats:', err);
                setRetreatsError(err.message);
            } finally {
                setRetreatsLoading(false);
            }
        };

        fetchRetreats();
    }, []);

    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main>
                {/* Hero Section */}
                <section className={styles.heroSection}>
                    <div className={styles.contentFrame}>
                        <div className={styles.textGroup}>
                            <h1 className={styles.title}>
                                Your Journey to Inner <br /> Peace Starts Here
                            </h1>
                            <p className={styles.description}>
                                Discover tranquility in nature at our serene yoga retreat center in Alibaug.
                                Reconnect with yourself through mindful practices in a peaceful paradise.
                            </p>
                        </div>

                        <a href={`${BASE_URL_BOOK_BUTTON}enrollment/healthy-weightloss`} className={styles.bookBtn} style={{ textDecoration: 'none' }}>
                            <span className={styles.btnText}>Book Now</span>
                        </a>
                    </div>
                </section>

                {/* Rejuvenating Retreats Section */}
                <section className={styles.retreatsSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>Our Rejuvenating Retreats</h2>
                        <p className={styles.sectionDesc}>
                            Choose from our thoughtfully curated retreat programs, each designed to nurture your mind, body, and spirit.
                        </p>
                    </div>

                    {retreatsLoading ? (
                        <div style={{ padding: '40px', textAlign: 'center', fontSize: '18px', color: '#595959', width: '100%' }}>
                            Loading retreats...
                        </div>
                    ) : retreatsError ? (
                        <div style={{ padding: '40px', textAlign: 'center', fontSize: '18px', color: '#ff4d4f', width: '100%' }}>
                            Error: {retreatsError}
                        </div>
                    ) : (
                        <>
                            <div
                                className={styles.retreatsGrid}
                                ref={gridRef}
                                onScroll={handleScroll}
                            >
                                {retreats.map((retreat) => (
                                    <div key={retreat.id} className={styles.retreatCardContainer}>
                                        <div 
                                            className={styles.retreatCard}
                                        >
                                            <div className={styles.cardImageWrapper}>
                                                <Image
                                                    src={retreat.image}
                                                    alt={retreat.title}
                                                    fill
                                                    className={styles.cardImage}
                                                />
                                            </div>
                                             <div className={styles.cardBody}>
                                                 <div className={styles.cardTopInfo}>
                                                     <Image src="/yoga-retreat/icon/lotusicon.svg" alt="" width={52} height={27} className={styles.lotusLeft} />
                                                     <Image src="/yoga-retreat/icon/lotusicon.svg" alt="" width={52} height={27} className={styles.lotusRight} />
                                                     <h3 className={styles.retreatTitle}>{retreat.title}</h3>
                                                    <p className={styles.retreatText}>
                                                        {retreat.description.length > 390 ? (
                                                            <>
                                                                {expandedRetreatId === retreat.id 
                                                                    ? retreat.description 
                                                                    : `${retreat.description.substring(0, 390)}... `}
                                                                <span 
                                                                    className={styles.readMore} 
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setExpandedRetreatId(
                                                                            expandedRetreatId === retreat.id ? null : retreat.id
                                                                        );
                                                                    }}
                                                                >
                                                                    {expandedRetreatId === retreat.id ? 'Read Less' : 'Read More'}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            retreat.description
                                                        )}
                                                    </p>
                                                </div>

                                                <div className={styles.datesSection}>
                                                    <h4 className={styles.sectionLabel}>Available Dates:</h4>
                                                    <div className={styles.datesContainer}>
                                                        {retreat.dates.slice(0, 3).map((date, idx) => (
                                                            <div key={idx} className={styles.dateRow}>{date}</div>
                                                        ))}
                                                    </div>
                                                    <span
                                                        className={styles.viewAllDates}
                                                        onClick={() => setSelectedRetreat(retreat)}
                                                    >
                                                        View all dates
                                                    </span>
                                                </div>

                                                <div className={styles.activitiesGroup}>
                                                    <h4 className={`${styles.sectionLabel} ${styles.activitiesLabel}`}>Activities:</h4>
                                                    <div className={styles.tagsRow}>
                                                        {retreat.activities.map((activity, idx) => (
                                                            <div key={idx} className={styles.activityTag}>{activity}</div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className={styles.detailsSummary}>
                                                    <div className={styles.detailItem}>
                                                        <div className={styles.detailIconLabel}>
                                                            <Image src="/yoga-retreat/icon/cost.svg" alt="Cost" width={14} height={14} />
                                                            <span className={styles.detailLabelText}>Cost:</span>
                                                        </div>
                                                        <span className={styles.detailValueText}>{retreat.cost}</span>
                                                    </div>
                                                    <div className={styles.detailItem}>
                                                        <div className={styles.detailIconLabel}>
                                                            <Image src="/yoga-retreat/icon/time.svg" alt="Time" width={14} height={14} />
                                                            <span className={styles.detailLabelText}>Time:</span>
                                                        </div>
                                                        <span className={styles.detailValueText}>{retreat.time}</span>
                                                    </div>
                                                    <div className={styles.detailItem}>
                                                        <div className={styles.detailIconLabel}>
                                                            <Image src="/yoga-retreat/icon/location.svg" alt="Location" width={14} height={14} />
                                                            <span className={styles.detailLabelText}>Location:</span>
                                                        </div>
                                                        <span className={styles.detailValueText}>{retreat.location}</span>
                                                    </div>
                                                </div>

                                                <div className={styles.cardActions}>
                                                    <a
                                                        href={`${BASE_URL_BOOK_BUTTON}enrollment/healthy-weightloss`}
                                                        className={styles.cardBookBtn}
                                                        style={{ textDecoration: 'none' }}
                                                    >
                                                        Book Now
                                                        <Image src="/yoga-retreat/icon/arrowupright.svg" alt="" width={16} height={16} />
                                                    </a>
                                                    <button
                                                        className={styles.cardScheduleBtn}
                                                        onClick={() => setSelectedScheduleRetreat(retreat)}
                                                    >
                                                        View Schedule
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {retreats.length > 1 ? (
                                <div className={`${styles.paginationDots} ${retreats.length > 2 ? styles.desktopVisible : ''}`}>
                                    {retreats.map((_, idx) => (
                                        <div
                                            key={idx}
                                            className={`${styles.dot} ${activeIndex === idx ? styles.dotActive : ''}`}
                                            onClick={() => {
                                                if (gridRef.current) {
                                                    const container = gridRef.current;
                                                    const firstChild = container.children[0] as HTMLElement;
                                                    const secondChild = container.children.length > 1 ? (container.children[1] as HTMLElement) : null;
                                                    const itemWidth = secondChild ? secondChild.offsetLeft - firstChild.offsetLeft : firstChild.offsetWidth;
                                                    container.scrollTo({
                                                        left: idx * itemWidth,
                                                        behavior: 'smooth'
                                                    });
                                                }
                                            }}
                                        />
                                    ))}
                                </div>
                            ) : null}
                        </>
                    )}
                </section>

                {/* Accommodation Section */}
                <section className={styles.accommodationSection}>
                    <div className={styles.accommodationHeader}>
                        <h2 className={styles.accommodationTitle}>Accommodation</h2>
                        <p className={styles.accommodationDesc}>
                            Lorem ipsum dolor sit amet consectetur. Aliquam gravida suspendisse tristique sit magna fusce dictumst eu. Malesuada vitae id netus accumsan.
                        </p>
                    </div>

                    <div className={styles.accommodationRows}>
                        {/* Row 1 */}
                        <div className={styles.accommodationRow}>
                            <div className={styles.accommodationImageBox}>
                                <Image
                                    src="/yoga-retreat/gardententedcottage.webp"
                                    alt="Garden Tented Cottage"
                                    fill
                                    className={styles.accommodationImage}
                                />
                                <div className={styles.imageOverlay} />
                            </div>
                            <div className={styles.accommodationContent}>
                                <div className={styles.accommodationTextGroup}>
                                    <h3 className={styles.accommodationHeading}>Garden Tented Cottage</h3>
                                    <p className={styles.accommodationPara}>
                                        Lorem ipsum dolor sit amet consectetur. Fringilla elementum porttitor curabitur mi risus arcu sapien. Fermentum pellentesque porttitor aenean malesuada sit mauris mi viverra faucibus. Nisl vitae viverra enim enim.
                                    </p>
                                </div>
                                <a href="/yogaretreat/garden-tented-cottage" className={styles.viewMoreLink}>
                                    View more about this Accommodation
                                </a>
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div className={`${styles.accommodationRow} ${styles.reverse}`}>
                            <div className={styles.accommodationImageBox}>
                                <Image
                                    src="/yoga-retreat/suitecottage.webp"
                                    alt="Suite Cottage"
                                    fill
                                    className={styles.accommodationImage}
                                />
                                <div className={styles.imageOverlay} />
                            </div>
                            <div className={styles.accommodationContent}>
                                <div className={styles.accommodationTextGroup}>
                                    <h3 className={styles.accommodationHeading}>Suite Cottage</h3>
                                    <p className={styles.accommodationPara}>
                                        Lorem ipsum dolor sit amet consectetur. Fringilla elementum porttitor curabitur mi risus arcu sapien. Fermentum pellentesque porttitor aenean malesuada sit mauris mi viverra faucibus. Nisl vitae viverra enim enim.
                                    </p>
                                </div>
                                <a href="/yogaretreat/garden-tented-cottage" className={styles.viewMoreLink}>
                                    View more about this Accommodation
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* World-Class Facilities Section */}
                <section className={styles.facilitiesSection}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}>World-Class Facilities</h2>
                        <p className={styles.sectionDesc}>
                            Every detail has been thoughtfully designed to enhance your retreat experience. From comfortable accommodations to nourishing meals, we provide everything needed for your transformative journey.
                        </p>
                    </div>

                    <div
                        className={styles.facilitiesGrid}
                        ref={facilitiesGridRef}
                        onScroll={handleFacilitiesScroll}
                    >
                        {facilities.map((facility, idx) => (
                            <div key={idx} className={styles.facilityCardContainer}>
                                <div className={styles.facilityCard}>
                                    <div className={styles.facilityImageWrapper}>
                                        <Image
                                            src={facility.image}
                                            alt={facility.title}
                                            fill
                                            className={styles.facilityImage}
                                        />
                                    </div>
                                     <div className={styles.facilityContent}>
                                         <Image src="/yoga-retreat/icon/lotusicon.svg" alt="" width={52} height={27} className={styles.lotusLeft} />
                                         <Image src="/yoga-retreat/icon/lotusicon.svg" alt="" width={52} height={27} className={styles.lotusRight} />
                                         <h3 className={styles.facilityTitle}>{facility.title}</h3>
                                        <p className={styles.facilityDesc}>{facility.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.paginationDots}>
                        {facilities.map((_, idx) => (
                            <div
                                key={idx}
                                className={`${styles.dot} ${facilitiesActiveIndex === idx ? styles.dotActive : ''}`}
                                onClick={() => {
                                    if (facilitiesGridRef.current) {
                                        const container = facilitiesGridRef.current;
                                        const firstChild = container.children[0] as HTMLElement;
                                        const secondChild = container.children.length > 1 ? (container.children[1] as HTMLElement) : null;
                                        const itemWidth = secondChild ? secondChild.offsetLeft - firstChild.offsetLeft : firstChild.offsetWidth;
                                        container.scrollTo({
                                            left: idx * itemWidth,
                                            behavior: 'smooth'
                                        });
                                    }
                                }}
                            />
                        ))}
                    </div>
                </section>

                {/* What Makes Us Special Section */}
                <section className={styles.specialSectionOuter}>
                    <div className={styles.specialSection}>
                        <div className={styles.specialSectionHeader}>
                            <h2 className={styles.specialTitle}>What Makes Us Special</h2>
                        </div>

                        <div className={styles.specialMainContainer}>
                            <div className={styles.specialMainContent}>
                                <div className={styles.highlightsList}>
                                    {specialHighlights.map((highlight, idx) => {
                                        const isActive = activeSpecialIndex === idx;
                                        return (
                                            <div
                                                key={idx}
                                                className={`${styles.highlightItem} ${isActive ? styles.active : ''} ${!isSpecialExpanded && idx >= 5 ? styles.hiddenOnMobile : ''}`}
                                                onClick={() => setActiveSpecialIndex(idx)}
                                            >
                                                {isActive && (
                                                    <div className={styles.mobileFeaturedWrapper}>
                                                        <Image
                                                            src={highlight.mobileImage}
                                                            alt={highlight.title}
                                                            fill
                                                            className={styles.featuredImage}
                                                        />
                                                    </div>
                                                )}
                                                <div className={styles.highlightTextWrapper}>
                                                    <div className={styles.highlightTop}>
                                                        <div className={styles.iconCircle} style={{ background: highlight.bgColor }}>
                                                            <Image src={highlight.icon} alt={highlight.title} width={24} height={24} />
                                                        </div>
                                                        <h3 className={styles.highlightTitle}>{highlight.title}</h3>
                                                    </div>
                                                    <p className={styles.highlightDesc}>
                                                        {highlight.desc}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {specialHighlights.length > 5 && (
                                    <div className={styles.viewMoreContainer}>
                                        <button
                                            type="button"
                                            className={styles.specialViewMoreLink}
                                            onClick={() => setIsSpecialExpanded(!isSpecialExpanded)}
                                            aria-expanded={isSpecialExpanded}
                                        >
                                            <span>{isSpecialExpanded ? "View less" : "View more"}</span>
                                            <svg
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                style={{
                                                    transform: isSpecialExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                    transition: 'transform 0.3s ease'
                                                }}
                                            >
                                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className={styles.desktopImageContainer}>
                                <div className={styles.desktopImageWrapper}>
                                    <Image
                                        src={specialHighlights[activeSpecialIndex].desktopImage}
                                        alt={specialHighlights[activeSpecialIndex].title}
                                        fill
                                        className={styles.specialImage}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className={styles.faqSection}>
                    <div className={styles.faqHeader}>
                        <h2 className={styles.faqTitle}>FAQ (Frequently asked question)</h2>
                        <p className={styles.faqSubtitle}>Find answers to the most common questions about us.</p>
                    </div>

                    <div className={styles.faqList}>
                        {faqs.map((faq, idx) => (
                            <div key={idx} className={styles.faqItemWrapper}>
                                <button
                                    className={styles.faqButton}
                                    onClick={() => toggleFaq(idx)}
                                >
                                    <span className={styles.questionText}>{faq.question}</span>
                                    <svg
                                        className={`${styles.chevronIcon} ${openFaqIndex === idx ? styles.open : ''}`}
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M4 6L8 10L12 6" stroke="#595959" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <div className={`${styles.answerWrapper} ${openFaqIndex === idx ? styles.open : ''}`}>
                                    <p className={styles.answerText}>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />

            {/* Booking Modal */}
            {selectedRetreat && (
                <BookingModal
                    retreat={selectedRetreat}
                    onClose={() => setSelectedRetreat(null)}
                    onBook={handleBookNow}
                />
            )}

            {/* Schedule Modal */}
            {selectedScheduleRetreat && (
                <ScheduleModal
                    retreat={selectedScheduleRetreat}
                    onClose={() => setSelectedScheduleRetreat(null)}
                />
            )}
        </div>
    );
};

export default YogaRetreatPage;
