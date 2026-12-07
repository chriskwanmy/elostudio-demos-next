"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Template3.module.css";
import { maskPhone, maskEmail, phoneHref } from "@/lib/restaurants";

interface MenuItem {
  name: string;
  description?: string | null;
  price?: string | null;
}
interface MenuCategory {
  category: string;
  items: MenuItem[];
}
interface Review {
  text: string;
  author: string;
}
interface Hours {
  [day: string]: string | undefined;
}
interface Restaurant {
  slug: string;
  name: string;
  cuisine?: string | null;
  price_range?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  website?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  tagline?: string | null;
  about?: string | null;
  hero_image_keywords?: string | null;
  hours?: Hours | null;
  menu?: MenuCategory[] | null;
  highlights?: string[] | null;
  reviews?: Review[] | null;
  established?: number | null;
}

export default function Template3({ restaurant }: { restaurant: Restaurant }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const heroImageUrl = restaurant.hero_image_keywords
    ? `https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords}`
    : "https://source.unsplash.com/featured/800x600/?bakery";

  const todayHours = (() => {
    if (!restaurant.hours) return null;
    const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const todayKey = days[new Date().getDay()];
    return restaurant.hours[todayKey] || null;
  })();

  const brandParts = restaurant.name.split(/(\s*(?:&|and)\s*)/i);

  return (
    <div className={styles.pageWrap}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap');
      
:root{
    --bg:#faf8f4;
    --ink:#1a1a1a;
    --ink-soft:#4a4a45;
    --ink-faint:#8a867e;
    --sage:#7a8b6f;
    --sage-dark:#5f7055;
    --sage-soft:#eef0ea;
    --line:#e6e1d8;
    --white:#ffffff;
    --serif:'Cormorant Garamond', Georgia, serif;
    --sans:'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif;
    --max:1120px;
    --pad:clamp(20px, 5vw, 48px);
  }`}} />

      {/* STICKY NAV */}
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <a className={styles.brand} href="#top">
            {brandParts.map((part, i) =>
              /^\s*(?:&|and)\s*$/i.test(part) ? (
                <span key={i}>{part}</span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              )
            )}
          </a>
          <ul className={`${styles.navLinks} ${mobileNavOpen ? styles.navLinksOpen : ""}`}>
            <li><a href="#story" onClick={() => setMobileNavOpen(false)}>Our Story</a></li>
            <li><a href="#menu" onClick={() => setMobileNavOpen(false)}>Menu</a></li>
            <li><a href="#gallery" onClick={() => setMobileNavOpen(false)}>Gallery</a></li>
            <li><a href="#order" onClick={() => setMobileNavOpen(false)}>Order</a></li>
            <li><a href="#visit" onClick={() => setMobileNavOpen(false)}>Visit</a></li>
          </ul>
          <div className={styles.navRight}>
            <a className={styles.navCta} href="#order">Order Ahead</a>
            <button
              className={styles.mobileToggle}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle navigation"
              aria-expanded={mobileNavOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className={styles.hero} aria-label="Introduction">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={`${styles.eyebrow} ${styles.heroEl}`}>
                {restaurant.cuisine || "Restaurant"}{restaurant.price_range ? ` — ${restaurant.price_range}` : ""}
              </span>
              <h1 className={styles.heroEl}>{restaurant.tagline || restaurant.name}</h1>
              {restaurant.about && (
                <p className={`${styles.lede} ${styles.heroEl}`}>
                  {restaurant.about.split("\n")[0]}
                </p>
              )}
              <div className={styles.heroButtons} style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <a className={`${styles.btn} ${styles.sage}`} href="#order">Order Ahead</a>
                <a className={`${styles.btn} ${styles.ghost}`} href="#visit">Visit Us</a>
              </div>
              <div className={`${styles.heroMeta} ${styles.heroEl}`}>
                {todayHours && (
                  <div><strong>Open Today</strong>{todayHours}</div>
                )}
                {restaurant.address && (
                  <div><strong>Find Us</strong>{restaurant.address}</div>
                )}
                {restaurant.phone && (
                  <div><strong>Call</strong>{maskPhone(restaurant.phone)}</div>
                )}
              </div>
            </div>
            <figure className={styles.heroImg}>
              <img src={heroImageUrl} alt={restaurant.name} />
              {restaurant.tagline && (
                <figcaption>{restaurant.tagline}</figcaption>
              )}
            </figure>
          </div>
        </section>

        {/* STORY */}
        {restaurant.about && (
          <section id="story" aria-label="Our story">
            <div className={styles.wrap}>
              <div className={styles.storyGrid}>
                <figure ref={addRevealRef} className={`${styles.storyImg} ${styles.reveal}`}>
                  <img
                    src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "restaurant interior"}`}
                    alt="Interior"
                    loading="lazy"
                  />
                </figure>
                <div ref={addRevealRef} className={`${styles.storyCopy} ${styles.reveal}`}>
                  <span className={styles.eyebrow}>Our Story</span>
                  <h2>{restaurant.tagline || `About ${restaurant.name}`}</h2>
                  {restaurant.about?.split("\n").map((para, i) => (
                    <p key={i} style={{ marginTop: i === 0 ? 24 : undefined }}>{para}</p>
                  ))}
                  {restaurant.highlights && restaurant.highlights.length > 0 && (
                    <div className={styles.storyStats}>
                      {restaurant.highlights.slice(0, 3).map((h, i) => (
                        <div key={i}>
                          <div className={styles.num}>{h}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* MENU */}
        {restaurant.menu && restaurant.menu.length > 0 && (
          <section id="menu" className={styles.menuSection} aria-label="Menu">
            <div className={styles.wrap}>
              <div ref={addRevealRef} className={`${styles.menuHead} ${styles.reveal}`}>
                <div>
                  <span className={styles.eyebrow}>The Menu</span>
                  <h2>{restaurant.name}</h2>
                </div>
                {restaurant.price_range && (
                  <p className={styles.menuNote}>{restaurant.price_range}</p>
                )}
              </div>

              <div className={styles.menuCats}>
                {restaurant.menu.map((cat, ci) => (
                  <div key={ci} ref={addRevealRef} className={`${styles.menuCat} ${styles.reveal}`}>
                    <h3>
                      {cat.category}{" "}
                      <span className={styles.count}>{cat.items.length} items</span>
                    </h3>
                    {cat.items.map((item, ii) => (
                      <div key={ii} className={styles.menuItem}>
                        <div>
                          <div className={styles.itemName}>{item.name}</div>
                          {item.description && (
                            <div className={styles.itemDesc}>{item.description}</div>
                          )}
                        </div>
                        {item.price && (
                          <div className={styles.itemPrice}>{item.price}</div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* GALLERY */}
        <section id="gallery" aria-label="Gallery">
          <div className={styles.wrap}>
            <div ref={addRevealRef} className={`${styles.menuHead} ${styles.reveal}`}>
              <div>
                <span className={styles.eyebrow}>Gallery</span>
                <h2>{restaurant.name}</h2>
              </div>
            </div>
            <div className={styles.galleryGrid}>
              {[0, 1, 2, 3, 4].map((i) => (
                <figure key={i} ref={addRevealRef} className={styles.reveal}>
                  <img
                    src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "food"}&sig=${i}`}
                    alt={`${restaurant.name} — photo ${i + 1}`}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ORDER */}
        <section id="order" className={styles.shopSection} aria-label="Order ahead">
          <div className={styles.wrap}>
            <div className={styles.shopGrid}>
              <div ref={addRevealRef} className={`${styles.shopCopy} ${styles.reveal}`}>
                <span className={styles.eyebrow}>Order Ahead</span>
                <h2>Your table, waiting for you.</h2>
                {restaurant.about && (
                  <p>{restaurant.about.split("\n")[0]}</p>
                )}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                  {restaurant.phone && (
                    <a className={styles.btn} href={phoneHref(restaurant.phone)}>
                      Call to Order — {maskPhone(restaurant.phone)}
                    </a>
                  )}
                  <a className={`${styles.btn} ${styles.ghost}`} href="#visit">Pickup Details</a>
                </div>
              </div>
              <figure ref={addRevealRef} className={`${styles.shopImg} ${styles.reveal}`}>
                <img
                  src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "dining"}`}
                  alt="Dining"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* LOCATIONS & HOURS */}
        <section id="visit" aria-label="Locations and hours">
          <div className={styles.wrap}>
            <div ref={addRevealRef} className={`${styles.menuHead} ${styles.reveal}`}>
              <div>
                <span className={styles.eyebrow}>Visit Us</span>
                <h2>Find us.</h2>
              </div>
            </div>
            <div className={styles.locGrid}>
              <article ref={addRevealRef} className={`${styles.locCard} ${styles.reveal}`}>
                {restaurant.cuisine && (
                  <span className={styles.kind}>{restaurant.cuisine}</span>
                )}
                <h3>{restaurant.name}</h3>
                {restaurant.address && <address>{restaurant.address}</address>}
                {restaurant.phone && (
                  <a className={styles.phone} href={phoneHref(restaurant.phone)}>
                    {maskPhone(restaurant.phone)}
                  </a>
                )}
                {restaurant.hours && (
                  <div className={styles.hours}>
                    {Object.entries(restaurant.hours).map(([day, time]) => (
                      <div key={day} className={styles.hoursRow}>
                        <span className={styles.day}>{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                        <span className={styles.time}>{time || "Closed"}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className={styles.locLinks}>
                  {restaurant.website && (
                    <a href={restaurant.website} target="_blank" rel="noopener noreferrer">Website</a>
                  )}
                  {restaurant.instagram && (
                    <a href={`https://instagram.com/${restaurant.instagram}`} target="_blank" rel="noopener noreferrer">Instagram</a>
                  )}
                  {restaurant.facebook && (
                    <a href={`https://facebook.com/${restaurant.facebook}`} target="_blank" rel="noopener noreferrer">Facebook</a>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        {restaurant.reviews && restaurant.reviews.length > 0 && (
          <section className={styles.reviewsSection} aria-label="Reviews">
            <div className={styles.wrap}>
              <div className={styles.reviewsGrid}>
                {restaurant.reviews.map((review, i) => (
                  <article key={i} ref={addRevealRef} className={`${styles.review} ${styles.reveal}`}>
                    <div className={styles.stars} aria-label="Five stars" role="img">
                      {[...Array(5)].map((_, si) => (
                        <svg key={si} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#5f7055" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
                          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
                    <cite><strong>{review.author}</strong></cite>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" aria-label="Frequently asked questions">
          <div className={styles.wrap}>
            <div ref={addRevealRef} className={`${styles.faqHead} ${styles.reveal}`}>
              <span className={styles.eyebrow}>Good to Know</span>
              <h2>Questions, answered.</h2>
              {restaurant.phone && (
                <p className={styles.lede}>Anything else, call us at {maskPhone(restaurant.phone)}.</p>
              )}
            </div>
            <div className={styles.faqList}>
              <details ref={addRevealRef} className={styles.reveal}>
                <summary>Do I need to order ahead?<span className={styles.plus}>+</span></summary>
                <p>No — walk-ins are always welcome. Popular items may sell out, so ordering ahead is recommended for larger groups.</p>
              </details>
              <details ref={addRevealRef} className={styles.reveal}>
                <summary>Do you have dietary options?<span className={styles.plus}>+</span></summary>
                <p>Please ask our staff about gluten-free and vegan options — they change with the season.</p>
              </details>
              <details ref={addRevealRef} className={styles.reveal}>
                <summary>Do you cater events?<span className={styles.plus}>+</span></summary>
                <p>Yes. Please contact us at least a week ahead for large orders so we can plan accordingly.</p>
              </details>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.footGrid}>
            <div>
              <a className={styles.brand} href="#top">
                {brandParts.map((part, i) =>
                  /^\s*(?:&|and)\s*$/i.test(part) ? (
                    <span key={i}>{part}</span>
                  ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                  )
                )}
              </a>
              {restaurant.about && (
                <p style={{ marginTop: 18, maxWidth: 340 }}>
                  {restaurant.about.split("\n")[0]}
                </p>
              )}
            </div>
            <div>
              <h4>Visit</h4>
              <ul>
                {restaurant.address && <li>{restaurant.address}</li>}
                {restaurant.phone && <li>{maskPhone(restaurant.phone)}</li>}
                {restaurant.hours && Object.entries(restaurant.hours).slice(0, 3).map(([day, time]) => (
                  <li key={day}>{day.charAt(0).toUpperCase() + day.slice(1)}: {time || "Closed"}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="#story">Our Story</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#order">Order Ahead</a></li>
                <li><a href="#visit">Visit</a></li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                {restaurant.instagram && (
                  <li><a href={`https://instagram.com/${restaurant.instagram}`} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                )}
                {restaurant.facebook && (
                  <li><a href={`https://facebook.com/${restaurant.facebook}`} target="_blank" rel="noopener noreferrer">Facebook</a></li>
                )}
                {restaurant.website && (
                  <li><a href={restaurant.website} target="_blank" rel="noopener noreferrer">Website</a></li>
                )}
              </ul>
            </div>
          </div>
          <div className={styles.footLegal}>
            <p>Concept demo website prepared by Elo Studio — not the restaurant&apos;s official site. Prices and hours are to be confirmed with the restaurant.</p>
          </div>
        </div>
      </footer>

      {/* MOBILE ORDER BAR */}
      <div className={styles.mobileOrderBar} role="navigation" aria-label="Quick actions">
        <a className={`${styles.btn} ${styles.sage}`} href="#order">Order Ahead</a>
        {restaurant.phone && (
          <a className={`${styles.btn} ${styles.ghost}`} href={phoneHref(restaurant.phone)}>Call</a>
        )}
      </div>
    </div>
  );
}
