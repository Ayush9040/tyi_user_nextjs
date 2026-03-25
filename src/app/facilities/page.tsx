"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './styles.module.scss';
import Image from 'next/image';



const tabs = [
    ["All", "Hostels", "Conference Room", "Library", "Book Store", "Yoga Halls", "Rooftop Space"],
    ["Dinning Hall", "Nature Trail", "Gazebo", "Kailashpati Tree", "Museum"]
];

const FacilitiesPage = () => {
    const [activeTab, setActiveTab] = useState("All");


    return (
        <div className={styles.pageWrapper}>
            <Header />

            <main>
                {/* Hero Section */}
                <section className={styles.heroSection}>
                    <div className={styles.heroBackground}>
                        <div className={styles.contentFrame}>
                            <div className={styles.textGroup}>
                                <h1 className={styles.title}>Facilities</h1>
                                <p className={styles.description}>
                                    To ensure a fulfilling and memorable learning experience for our students and sadhakas, 
                                    we offer a host of facilities. You can avail accommodation services, relax at the gazebo, 
                                    meditate peacefully in the pods, shop merchandise at the Book Store, eat sattvic meals 
                                    at Naivedyam and a lot more. All our facilities have been specially designed to give 
                                    you a blissful and tranquil experience. Explore below!
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Filter Section */}
                <section className={styles.filterSection}>
                    <div className={styles.tabsContainer}>
                        {tabs.map((row, rowIndex) => (
                            <div key={rowIndex} className={styles.tabsRow}>
                                {row.map((tab) => (
                                    <button
                                        key={tab}
                                        className={`${styles.tabButton} ${activeTab === tab ? styles.active : ''}`}
                                        onClick={() => setActiveTab(tab)}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Hostels Detail View - Show in "All" or "Hostels" tab */}
                {(activeTab === "All" || activeTab === "Hostels") && (
                    <section className={styles.hostelDetailSection}>
                        {/* Show header in both 'All' and specific tab */}
                        {(activeTab === "Hostels" || activeTab === "All") && (
                            <div className={styles.mainHeader}>
                                <h2 className={styles.hostelTitle}>Hostels</h2>
                                <p className={styles.hostelSubtitle}>Comfortable and disciplined living designed to support your yogic journey.</p>
                            </div>
                        )}

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/hostels.webp"
                                    alt="Hostel Experience"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Peaceful Yogic Living Experience</h3>
                                <p className={styles.featureDesc}>
                                    Our hostel provides spacious, well-ventilated rooms within a peaceful campus environment. 
                                    Designed in alignment with yogic values of simplicity and mindfulness, the accommodation 
                                    ensures comfort, safety, and focus throughout your stay.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { 
                                            title: "Spacious & Ventilated Rooms", 
                                            text: "Well-lit rooms designed for comfort and restful living.",
                                            icon: "/facilities/icon/ventilatedrooms.svg"
                                        },
                                        { 
                                            title: "Safe & Secure Campus", 
                                            text: "24/7 monitored hostel premises ensuring student safety.",
                                            icon: "/facilities/icon/safeandsecure.svg"
                                        },
                                        { 
                                            title: "Satvik Vegetarian Meals", 
                                            text: "Nourishing, hygienically prepared meals designed for detoxification.",
                                            icon: "/facilities/icon/vegmeals.svg"
                                        },
                                        { 
                                            title: "Basic Amenities", 
                                            text: "Wi-Fi access, study areas, and essential utilities provided.",
                                            icon: "/facilities/icon/wifi.svg"
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.rulesSectionInner}>
                            <div className={styles.rulesHeader}>
                                <h2 className={styles.rulesTitle}>Rules & Regulations</h2>
                                <p className={styles.rulesSubtitle}>To maintain discipline, harmony, and safety within the Institute premises, residents are expected to follow the guidelines below.</p>
                            </div>

                            <div className={styles.rulesGrid}>
                                {[
                                    {
                                        title: "Accomodation",
                                        rules: ["Separate accommodation for men and women", "Triple-sharing rooms with attached bathroom", "24-hour hot and cold water", "Lockable wardrobe & storage space"]
                                    },
                                    {
                                        title: "Timings",
                                        rules: ["Entry & exit between 7:00 a.m. – 7:00 p.m.", "Lights off at 10:30 p.m.", "Silence to be observed after 9:30 p.m.", "No overnight stay outside the Institute"]
                                    },
                                    {
                                        title: "Restrictions",
                                        rules: ["No washing clothes inside rooms", "No non-veg or alcohol", "Smoking & drugs strictly prohibited", "Institute dress code to be followed"]
                                    },
                                    {
                                        title: "Dining & Facilities",
                                        rules: ["4 meals served daily at fixed timings", "Healthy, hygienic vegetarian food", "Shared computer with LAN", "UV-filtered drinking water available"]
                                    }
                                ].map((card, i) => (
                                    <div key={i} className={styles.rulesCard}>
                                        <div className={styles.iconWrapper}>
                                            <Image src="/facilities/icon/rulesandregulations.svg" alt="Rules" width={60} height={60} />
                                        </div>
                                        <h3 className={styles.cardHeading}>{card.title}</h3>
                                        <ul className={styles.rulesList}>
                                            {card.rules.map((rule, j) => (
                                                <li key={j}>{rule}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Conference Room Detail View - Show in "All" or "Conference Room" tab */}
                {(activeTab === "All" || activeTab === "Conference Room") && (
                    <section className={styles.hostelDetailSection}> {/* Reusing the detail section container */}
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Conference Room</h2>
                            <p className={styles.hostelSubtitle}>
                                A spacious and well-equipped conference facility designed to host meetings, workshops, seminars, and collaborative discussions in a calm and focused environment.
                            </p>
                        </div>

                        <div className={`${styles.featureLayout} ${styles.reversed}`}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/conference.webp"
                                    alt="Conference Room"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>Designed for Meaningful Discussions</h3>
                                <p className={styles.featureDesc}>
                                    Our conference room provides a professional and comfortable space for academic meetings, 
                                    institutional gatherings, workshops, and collaborative sessions. The environment supports 
                                    focused dialogue and productive engagement.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { 
                                            title: "Modern Audio-Visual Setup", 
                                            text: "Projector, screen, and sound system available.",
                                            icon: "/facilities/icon/audio-vediosetup.svg"
                                        },
                                        { 
                                            title: "Quiet & Focused Environment", 
                                            text: "Designed for distraction-free discussions.",
                                            icon: "/facilities/icon/quietfocused.svg"
                                        },
                                        { 
                                            title: "Power & Connectivity Support", 
                                            text: "Charging points and essential utilities provided.",
                                            icon: "/facilities/icon/powerconnectivity.svg"
                                        },
                                        { 
                                            title: "Air-Conditioned Facility", 
                                            text: "Ensures comfort during long sessions.",
                                            icon: "/facilities/icon/ac.svg"
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}


                {/* Library Detail View - Show in "All" or "Library" tab */}
                {(activeTab === "All" || activeTab === "Library") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Library</h2>
                            <p className={styles.hostelSubtitle}>
                                Our newly renovated library is a thoughtfully designed knowledge space housing an extensive collection of books on Yoga, Spirituality, and Indian Philosophy. With over 6,000 volumes across multiple disciplines, it provides the perfect atmosphere for deep study and reflection.
                            </p>
                        </div>

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/hostels.webp"
                                    alt="Library Sanctuary"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Sanctuary for Learning & Reflection</h3>
                                <p className={styles.featureDesc}>
                                    The library offers a rich collection of texts covering Samkhya philosophy, Ashtanga Yoga, 
                                    Bhakti Yoga, Karma Yoga, Tantra Yoga, psychology, encyclopedias, and more. Designed to 
                                    support focused study, the space encourages intellectual growth and spiritual understanding.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { 
                                            title: "6,000+ Books Collection", 
                                            text: "Extensive volumes across yoga and philosophy.",
                                            icon: "/facilities/icon/ventilatedrooms.svg"
                                        },
                                        { 
                                            title: "Yoga Philosophy Section", 
                                            text: "Dedicated collection on Samkhya, Vedanta, and classical yoga.",
                                            icon: "/facilities/icon/safeandsecure.svg"
                                        },
                                        { 
                                            title: "Research & Reference Material", 
                                            text: "Encyclopedias, journals, and academic resources.",
                                            icon: "/facilities/icon/vegmeals.svg"
                                        },
                                        { 
                                            title: "Quiet Study Environment", 
                                            text: "Designed for concentration and reflective learning.",
                                            icon: "/facilities/icon/wifi.svg"
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Book Store Detail View - Show in "All" or "Book Store" tab */}
                {(activeTab === "All" || activeTab === "Book Store") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Book Store</h2>
                            <p className={styles.hostelSubtitle}>
                                Discover our book store, a storehouse of authentic publications by The Yoga Institute. Explore books on yoga, nutrition, self-development, and spiritual growth, along with yogic essentials and merchandise.
                            </p>
                        </div>

                        <div className={`${styles.featureLayout} ${styles.reversed}`}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/bookstore.webp"
                                    alt="Book Store"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>Authentic Knowledge & Yogic Essentials</h3>
                                <p className={styles.featureDesc}>
                                    Our bookstore is a dedicated space offering a curated selection of literature and 
                                    supportive tools for your yogic journey. From classical texts to modern practical 
                                    guides, as well as essential practice tools, we provide resources to deepen your understanding.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Yoga Publications", text: "Learn from traditional wisdom combined with modern.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Self-Help & Motivation", text: "Learn from traditional wisdom combined with modern.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Yoga Mats & Accessories", text: "Learn from traditional wisdom combined with modern.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "Souvenirs & Merchandise", text: "Learn from traditional wisdom combined with modern.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Yoga Halls Detail View */}
                {(activeTab === "All" || activeTab === "Yoga Halls") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Yogic Halls</h2>
                            <p className={styles.hostelSubtitle}>
                                Our expansive yogic halls have been a space of dedicated practice and spiritual growth for over a century. Experience the calm, discipline, and transformative energy that defines our tradition.
                            </p>
                        </div>

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/hostels.webp"
                                    alt="Yoga Halls"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Space for Practice & Transformation</h3>
                                <p className={styles.featureDesc}>
                                    Designed to support focused sadhana, meditation, and group sessions, our halls provide a serene and disciplined environment. With a legacy of over 100 years, the space carries a tradition of authentic yogic learning and inner development.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Spacious Practice Areas", text: "Large halls designed for group sessions and workshops.", icon: "/facilities/icon/ventilatedrooms.svg" },
                                        { title: "Natural Lighting & Ventilation", text: "Open, airy spaces that enhance comfort and focus.", icon: "/facilities/icon/safeandsecure.svg" },
                                        { title: "Clean & Maintained Space", text: "Hygienic and well-organized practice areas.", icon: "/facilities/icon/vegmeals.svg" },
                                        { title: "Peaceful Ambience", text: "Environment that supports meditation and introspection.", icon: "/facilities/icon/wifi.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Rooftop Space Detail View */}
                {(activeTab === "All" || activeTab === "Rooftop Space") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Rooftop Space</h2>
                            <p className={styles.hostelSubtitle}>
                                An open and peaceful rooftop space surrounded by greenery, offering a calm atmosphere for meditation, reflection, and mindful breathing.
                            </p>
                        </div>

                        <div className={`${styles.featureLayout} ${styles.reversed}`}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/rooftop.webp"
                                    alt="Rooftop Space"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>Open Sky. Quiet Mind.</h3>
                                <p className={styles.featureDesc}>
                                    Designed as a tranquil retreat within the campus, the rooftop provides a refreshing environment 
                                    to practice meditation, pranayama, or simply experience stillness under the open sky. 
                                    A calm space for reflection, mindful breathing, and inner stillness.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Natural Surroundings", text: "Surrounded by plants and open air.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Ideal for Meditation", text: "Peaceful setting for personal practice.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Open Sky Experience", text: "Space to reflect and reconnect with nature.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "Peaceful Ambience", text: "A quiet atmosphere that supports inner balance.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Dinning Hall Detail View */}
                {(activeTab === "All" || activeTab === "Dinning Hall") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Dining Hall – Naivedyam</h2>
                            <p className={styles.hostelSubtitle}>
                                Wholesome sattvik meals thoughtfully prepared to nourish the body and support yogic living.
                            </p>
                        </div>

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/dininghall.webp"
                                    alt="Dining Hall"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>Nourishment Aligned with Yogic Principles</h3>
                                <p className={styles.featureDesc}>
                                    At Naivedyam, balanced vegetarian meals are served four times daily at regular intervals. 
                                    The food emphasizes simplicity, nutrition, and traditional Indian flavors that complement 
                                    yogic discipline and daily practice.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Four Meals Daily", text: "Served at regular, structured intervals.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Sattvik Vegetarian Food", text: "Prepared in alignment with yogic values.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Healthy & Hygienic Preparation", text: "Cooked with minimal oil and spices.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "UV-Filtered Drinking Water", text: "Clean drinking water available throughout the day.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Nature Trail Detail View */}
                {(activeTab === "All" || activeTab === "Nature Trail") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Nature Trail</h2>
                            <p className={styles.hostelSubtitle}>
                                Serene walking paths surrounded by rich greenery, offering a peaceful experience amidst the Institute’s vibrant flora.
                            </p>
                        </div>

                        <div className={`${styles.featureLayout} ${styles.reversed}`}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/nature.webp"
                                    alt="Nature Trail"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>Walk, Reflect & Reconnect</h3>
                                <p className={styles.featureDesc}>
                                    The Nature Trail features over 1,000 species of plants, trees, and flowers, creating a calm 
                                    and refreshing setting. It’s perfect for mindful walks, quiet reflection, and enjoying 
                                    the soothing sounds of nature.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "1,000+ Plant Species", text: "Rich biodiversity across the campus.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Mindful Walking Paths", text: "Ideal for peaceful strolls and reflection.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Floral & Green Surroundings", text: "Immersed in vibrant natural beauty.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "Refreshing Open Environment", text: "Calm atmosphere supporting inner balance.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Gazebo Detail View */}
                {(activeTab === "All" || activeTab === "Gazebo") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Gazebo</h2>
                            <p className={styles.hostelSubtitle}>
                                A serene outdoor space designed for meditation, quiet study, and reflective practice amidst nature.
                            </p>
                        </div>

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/gazebo.webp"
                                    alt="Gazebo"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Peaceful Retreat Within the Campus</h3>
                                <p className={styles.featureDesc}>
                                    The gazebo provides a tranquil environment for meditation, pranayama, asana practice, 
                                    and group discussions. Surrounded by soothing natural elements and overlooked by 
                                    the Kailashpati tree, it creates an atmosphere of calm.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Ideal for Meditation", text: "Peaceful space for deep practice.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Group Study Area", text: "Suitable for discussion and learning.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Soothing Natural Sounds", text: "Flowing water enhances calmness.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "Overlooked by Kailashpati Tree", text: "A spiritually significant setting.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Kailashpati Tree Detail View */}
                {(activeTab === "All" || activeTab === "Kailashpati Tree") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Kailashpati Tree</h2>
                            <p className={styles.hostelSubtitle}>
                                A cherished and spiritually significant tree on campus, offering a serene space for meditation and reflection.
                            </p>
                        </div>

                        <div className={`${styles.featureLayout} ${styles.reversed}`}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/kailashpati.webp"
                                    alt="Kailashpati Tree"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Symbol of Serenity & Stillness</h3>
                                <p className={styles.featureDesc}>
                                    Nestled within lush greenery, our Kailashpati Tree stands as a symbol of endurance and peace. 
                                    Its spreading branches and unique blossoms provide a naturally shaded area perfect for 
                                    quiet contemplation and connecting with the stillness of nature.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Spiritual Significance", text: "A revered landmark within the campus.", icon: "/facilities/icon/audio-vediosetup.svg" },
                                        { title: "Ideal for Meditation", text: "Quiet setting for deep reflection.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Fragrant Blossoms", text: "Natural aroma enhancing calmness.", icon: "/facilities/icon/powerconnectivity.svg" },
                                        { title: "Peaceful Ambience", text: "Supports inner stillness and balance.", icon: "/facilities/icon/ac.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )}


                {/* Museum Detail View - Show in "All" or "Museum" tab */}
                {/* {(activeTab === "All" || activeTab === "Museum") && (
                    <section className={styles.hostelDetailSection}>
                        <div className={styles.mainHeader}>
                            <h2 className={styles.hostelTitle} style={{ color: '#FF6347' }}>Museum of Yoga</h2>
                            <p className={styles.hostelSubtitle}>
                                Experience the rich heritage and 100-year legacy of The Yoga Institute through rare artifacts, historical documents, and interactive exhibits.
                            </p>
                        </div>

                        <div className={styles.featureLayout}>
                            <div className={styles.featureImageWrapper}>
                                <Image
                                    src="/facilities/herobg.webp"
                                    alt="Yoga Museum"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.featureContent}>
                                <h3 className={styles.featureTitle}>A Legacy Preserved for Generations</h3>
                                <p className={styles.featureDesc}>
                                    The museum showcases the evolution of modern yoga through the life and works of our founders. 
                                    Visitors can explore authentic yogic literature, vintage photographs, and scientific 
                                    research that helped bridge traditional wisdom with modern understanding.
                                </p>
                                <div className={styles.featureGrid}>
                                    {[
                                        { title: "Historical Artifacts", text: "Rare items from the Institute's 100+ year journey.", icon: "/facilities/icon/quietfocused.svg" },
                                        { title: "Rare Manuscripts", text: "Traditional yogic texts and founder's original writings.", icon: "/facilities/icon/ventilatedrooms.svg" },
                                        { title: "Scientific Evolution", text: "Exhibits on yoga research and medical validation.", icon: "/facilities/icon/safeandsecure.svg" },
                                        { title: "Interactive Exhibits", text: "Educational displays on yogic practices and philosophy.", icon: "/facilities/icon/wifi.svg" }
                                    ].map((item, i) => (
                                        <div key={i} className={styles.gridBox}>
                                            <div className={styles.iconCircle}>
                                                <Image src={item.icon} alt={item.title} width={32} height={32} />
                                            </div>
                                            <h4 className={styles.boxTitle}>{item.title}</h4>
                                            <p className={styles.boxText}>{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                )} */}

                {/* Category Fallback - only show for specialized tabs that aren't built yet */}
                {activeTab !== "Hostels" && activeTab !== "Conference Room" && activeTab !== "Library" && 
                 activeTab !== "Book Store" && activeTab !== "Yoga Halls" && activeTab !== "Rooftop Space" && 
                 activeTab !== "Dinning Hall" && activeTab !== "Nature Trail" && activeTab !== "Gazebo" && 
                 activeTab !== "Kailashpati Tree" && activeTab !== "All" && (
                    <div style={{ textAlign: 'center', padding: '100px 0', color: '#595959' }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '16px' }}>{activeTab}</h2>
                        <p>Detailed information for {activeTab} is currently being updated. Please check back soon!</p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default FacilitiesPage;
