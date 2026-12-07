"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import styles from "./Template4.module.css";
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

const DAY_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

function splitName(name: string): { first: string; rest: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return { first: parts[0], rest: "" };
  return { first: parts[0], rest: parts.slice(1).join(" ") };
}

export default function Template4({ restaurant }: { restaurant: Restaurant }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState<string>("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const revealRefs = useRef<HTMLElement[]>([]);

  // IntersectionObserver for scroll fade-in animations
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
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeMenuTab]);

  const addRevealRef = useCallback(
    (el: HTMLElement | null) => {
      if (el && !revealRefs.current.includes(el)) {
        revealRefs.current.push(el);
      }
    },
    []
  );

  // Close mobile nav on link click
  const closeMobileNav = () => setMobileNavOpen(false);

  // Menu filtering
  const filteredMenu: { category: string; items: MenuItem[] }[] =
    restaurant.menu || [];
  const categories = ["all", ...filteredMenu.map((c) => c.category.toLowerCase())];

  const visibleItems: (MenuItem & { cat: string })[] = [];
  if (activeMenuTab === "all") {
    filteredMenu.forEach((cat) => {
      cat.items.forEach((item) => {
        visibleItems.push({ ...item, cat: cat.category.toLowerCase() });
      });
    });
  } else {
    const match = filteredMenu.find(
      (c) => c.category.toLowerCase() === activeMenuTab
    );
    if (match) {
      match.items.forEach((item) => {
        visibleItems.push({ ...item, cat: match.category.toLowerCase() });
      });
    }
  }

  // Hours data
  const hoursEntries = restaurant.hours
    ? DAY_ORDER.map((day) => ({
        day,
        label: day.charAt(0).toUpperCase() + day.slice(1),
        value: restaurant.hours![day] || "Closed",
      }))
    : [];

  // Today detection for hours highlighting
  const todayName = new Date()
    .toLocaleDateString("en-US", { weekday: "long" })
    .toLowerCase();

  // Marquee text from highlights or fallback
  const marqueeText =
    restaurant.highlights && restaurant.highlights.length > 0
      ? restaurant.highlights.join(" • ") + " • "
      : `${restaurant.name} • ${restaurant.cuisine || "Great Food"} • Open Late •`;

  // Hero image
  const heroSrc = `https://source.unsplash.com/featured/800x600/?${
    restaurant.hero_image_keywords || "restaurant,food"
  }`;

  // Phone display
  const phoneDisplay = restaurant.phone ? maskPhone(restaurant.phone) : "";
  const phoneTelHref = restaurant.phone ? phoneHref(restaurant.phone) : "#";

  // Email display
  const emailDisplay = restaurant.email ? maskEmail(restaurant.email) : "";

  // Logo split for styling
  const logoParts = splitName(restaurant.name);

  return (
    <div className={styles.pageWrap}>
      <style dangerouslySetInnerHTML={{ __html: `:root{
  --bg:#141210;
  --bg2:#1d1915;
  --bg3:#241f1a;
  --red:#d42b1e;
  --red-dark:#a81f14;
  --cream:#f5efe6;
  --cream-dim:#cfc6b8;
  --muted:#9d9484;
  --line:rgba(245,239,230,.14);
  --radius:4px;
}` }} />
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      {/* ============ STICKY NAV ============ */}
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a className={styles.logo} href="#top">
            {logoParts.first}
            <span>{logoParts.rest}</span>
            {restaurant.cuisine && (
              <small>
                {restaurant.cuisine} ·{" "}
                {restaurant.address?.split(",").pop()?.trim() || ""}
              </small>
            )}
          </a>
          <nav aria-label="Main navigation">
            <ul className={styles.navLinks}>
              <li>
                <a href="#menu" onClick={closeMobileNav}>
                  Menu
                </a>
              </li>
              {restaurant.reviews && restaurant.reviews.length > 0 && (
                <li>
                  <a href="#reviews" onClick={closeMobileNav}>
                    Reviews
                  </a>
                </li>
              )}
              <li>
                <a href="#visit" onClick={closeMobileNav}>
                  Visit Us
                </a>
              </li>
            </ul>
          </nav>
          <div className={styles.navCta}>
            {restaurant.phone && (
              <a className={styles.navPhone} href={phoneTelHref}>
                {phoneDisplay}
              </a>
            )}
            <a className={styles.btn} href="#order">
              Order Now
            </a>
            {/* Mobile hamburger */}
            <button
              className={styles.hamburger}
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              aria-label="Toggle navigation"
              aria-expanded={mobileNavOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        {/* Mobile nav dropdown */}
        {mobileNavOpen && (
          <nav className={styles.mobileNav}>
            <ul className={styles.mobileNavLinks}>
              <li>
                <a href="#menu" onClick={closeMobileNav}>
                  Menu
                </a>
              </li>
              {restaurant.reviews && restaurant.reviews.length > 0 && (
                <li>
                  <a href="#reviews" onClick={closeMobileNav}>
                    Reviews
                  </a>
                </li>
              )}
              <li>
                <a href="#visit" onClick={closeMobileNav}>
                  Visit Us
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="top">
        {/* ============ HERO ============ */}
        <section className={styles.hero}>
          <div className={styles.heroMedia}>
            <img
              src={heroSrc}
              alt={`Shared plates at ${restaurant.name}`}
              fetchPriority="high"
            />
          </div>
          <div className={`${styles.wrap} ${styles.heroInner}`}>
            {restaurant.tagline && (
              <span className={styles.heroTag}>
                <span className={styles.dot} /> {restaurant.tagline}
              </span>
            )}
            <h1 className={styles.heroTitle}>
              {restaurant.cuisine ? (
                <>
                  <span className={styles.red}>{restaurant.name}</span>
                  <br />
                  <span className={styles.outline}>{restaurant.cuisine}</span>
                </>
              ) : (
                restaurant.name
              )}
            </h1>
            {restaurant.about && (
              <p className={`${styles.lede} ${styles.heroLede}`}>
                {restaurant.about.slice(0, 200)}
                {restaurant.about.length > 200 ? "…" : ""}
              </p>
            )}
            <div className={`${styles.heroActions} ${styles.heroCta}`}>
              <a className={styles.btn} href="#order">
                Order Pickup
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className={`${styles.btn} ${styles.ghost}`} href="#menu">
                See the Menu
              </a>
            </div>
            <div className={`${styles.heroMeta} ${styles.heroMetaRow}`}>
              {restaurant.address && (
                <div>
                  Find us<strong>{restaurant.address}</strong>
                </div>
              )}
              {restaurant.phone && (
                <div>
                  Call<strong>{phoneDisplay}</strong>
                </div>
              )}
              {restaurant.hours && restaurant.hours[todayName] && (
                <div>
                  Tonight<strong>{restaurant.hours[todayName]}</strong>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============ MARQUEE ============ */}
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            <span>
              {marqueeText.split("•").map((part, i) => (
                <React.Fragment key={i}>
                  {part.trim()}{" "}
                  {i < marqueeText.split("•").length - 1 && <i>•</i>}{" "}
                </React.Fragment>
              ))}
            </span>
            <span>
              {marqueeText.split("•").map((part, i) => (
                <React.Fragment key={i}>
                  {part.trim()}{" "}
                  {i < marqueeText.split("•").length - 1 && <i>•</i>}{" "}
                </React.Fragment>
              ))}
            </span>
          </div>
        </div>

        {/* ============ ABOUT ============ */}
        {restaurant.about && (
          <section className={styles.about}>
            <div className={`${styles.wrap} ${styles.aboutGrid}`}>
              <div ref={addRevealRef} className={styles.reveal}>
                <img
                  src={`https://source.unsplash.com/featured/800x600/?${
                    restaurant.hero_image_keywords || "restaurant,interior"
                  }`}
                  alt={`${restaurant.name} interior`}
                  loading="lazy"
                />
              </div>
              <div ref={addRevealRef} className={styles.reveal}>
                <span className={styles.eyebrow}>The Short Story</span>
                <h2 className={styles.sectionTitle}>
                  {restaurant.tagline || restaurant.name}
                </h2>
                <p className={styles.sectionSub}>{restaurant.about}</p>
                {restaurant.highlights && restaurant.highlights.length > 0 && (
                  <div className={styles.aboutStats}>
                    {restaurant.highlights.slice(0, 3).map((h, i) => (
                      <div key={i}>
                        <b>{h.split(" ")[0]}</b>
                        <span>
                          {h.split(" ").slice(1).join(" ") || h}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ============ MENU ============ */}
        {filteredMenu.length > 0 && (
          <section className={styles.menuSection} id="menu">
            <div className={styles.wrap}>
              <div ref={addRevealRef} className={`${styles.reveal} ${styles.menuHead}`}>
                <div>
                  <span className={styles.eyebrow}>Eat</span>
                  <h2 className={styles.sectionTitle}>The Menu</h2>
                  {restaurant.price_range && (
                    <p className={styles.sectionSub}>
                      Price range: {restaurant.price_range}
                    </p>
                  )}
                </div>
                <a className={`${styles.btn} ${styles.ghost}`} href="#order">
                  Order Pickup
                </a>
              </div>

              <div ref={addRevealRef} className={`${styles.reveal} ${styles.menuTabs}`}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`${styles.menuTab} ${
                      activeMenuTab === cat ? styles.active : ""
                    }`}
                    onClick={() => setActiveMenuTab(cat)}
                  >
                    {cat === "all"
                      ? "All"
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>

              <div className={styles.menuGrid}>
                {visibleItems.map((item, i) => (
                  <article key={`${item.name}-${i}`} ref={addRevealRef} className={`${styles.reveal} ${styles.menuCard}`}>
                    <div>
                      <h3>{item.name}</h3>
                      {item.description && <p>{item.description}</p>}
                      {item.price && (
                        <span className={styles.menuPrice}>{item.price}</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {restaurant.phone && (
                <p ref={addRevealRef} className={`${styles.reveal} ${styles.menuNote}`}>
                  For dietary accommodations, please ask your server. Call{" "}
                  <a href={phoneTelHref}>{phoneDisplay}</a> to order pickup or
                  for reservations.
                </p>
              )}
            </div>
          </section>
        )}

        {/* ============ REVIEWS ============ */}
        {restaurant.reviews && restaurant.reviews.length > 0 && (
          <section className={styles.reviewsSection} id="reviews">
            <div className={styles.wrap}>
              <span ref={addRevealRef} className={`${styles.eyebrow} ${styles.reveal}`}>
                Word on the Street
              </span>
              <h2 ref={addRevealRef} className={`${styles.sectionTitle} ${styles.reveal}`}>
                People Keep Coming Back
              </h2>
              <div className={styles.reviewsGrid}>
                {restaurant.reviews.map((review, i) => (
                  <article key={i} ref={addRevealRef} className={`${styles.reveal} ${styles.review}`}>
                    <div className={styles.stars} aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, si) => (
                        <svg
                          key={si}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#d42b1e"
                          aria-hidden="true"
                        >
                          <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7L5.8 21l1.6-7L2 9.2l7.1-.6z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
                    <footer>
                      <span>{review.author}</span>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============ ORDER CTA ============ */}
        <section className={styles.orderCta} id="order">
          <div className={styles.wrap}>
            <h2 ref={addRevealRef} className={`${styles.reveal} ${styles.orderTitle}`}>
              Hungry Right Now?
            </h2>
            <p ref={addRevealRef} className={`${styles.reveal} ${styles.orderDesc}`}>
              Order pickup or book a table for tonight. The kitchen is already
              steaming.
            </p>
            <div ref={addRevealRef} className={`${styles.reveal} ${styles.orderBtns}`}>
              {restaurant.phone && (
                <a className={styles.btn} href={phoneTelHref}>
                  Call to Order · {phoneDisplay}
                </a>
              )}
              <a className={`${styles.btn} ${styles.ghost}`} href="#visit">
                Book a Table
              </a>
            </div>
          </div>
        </section>

        {/* ============ HOURS & LOCATION ============ */}
        <section className={styles.visitSection} id="visit">
          <div className={`${styles.wrap} ${styles.infoGrid}`}>
            {hoursEntries.length > 0 && (
              <div ref={addRevealRef} className={`${styles.reveal} ${styles.infoBlock}`}>
                <span className={styles.eyebrow}>Hours</span>
                <h2 className={styles.sectionTitle}>Opening Hours</h2>
                <table className={styles.hoursTable}>
                  <tbody>
                    {hoursEntries.map((entry) => (
                      <tr
                        key={entry.day}
                        className={
                          entry.day === todayName ? styles.today : ""
                        }
                      >
                        <td>{entry.label}</td>
                        <td>{entry.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div ref={addRevealRef} className={`${styles.reveal} ${styles.infoBlock}`}>
              <span className={styles.eyebrow}>Find Us</span>
              {restaurant.address && (
                <>
                  <h2 className={styles.sectionTitle}>Location</h2>
                  <address>
                    <strong>{restaurant.name}</strong>
                    <br />
                    {restaurant.address}
                  </address>
                </>
              )}
              {(restaurant.phone || restaurant.email) && (
                <>
                  <h3>Contact</h3>
                  <p>
                    {restaurant.phone && (
                      <>
                        Phone:{" "}
                        <a href={phoneTelHref} className={styles.contactLink}>
                          {phoneDisplay}
                        </a>
                        <br />
                      </>
                    )}
                    {restaurant.email && (
                      <>
                        Email:{" "}
                        <a href={`mailto:${restaurant.email}`} className={styles.contactLink}>
                          {emailDisplay}
                        </a>
                        <br />
                      </>
                    )}
                  </p>
                </>
              )}
              {restaurant.address && (
                <a
                  className={styles.mapLink}
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    restaurant.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className={styles.faqSection} id="faq">
          <div className={styles.wrap}>
            <div style={{ textAlign: "center" }} ref={addRevealRef} className={styles.reveal}>
              <span className={styles.eyebrow}>Good to Know</span>
              <h2 className={styles.sectionTitle}>Questions, Answered</h2>
            </div>
            <div className={styles.faqList}>
              {[
                {
                  q: "Do I need a reservation?",
                  a: `Not usually — walk-ins are welcome at ${restaurant.name}. On busy nights we recommend booking ahead, and larger groups should always reserve.`,
                },
                {
                  q: "Do you have dietary options?",
                  a: "Yes. Please ask your server about vegetarian, vegan, and gluten-free options. The kitchen takes cross-contact seriously.",
                },
                {
                  q: "Can I order takeout or delivery?",
                  a: restaurant.phone
                    ? `Pickup is fastest — call ${phoneDisplay} and most orders are ready quickly.`
                    : "Please contact the restaurant directly for ordering options.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`${styles.faqItem} ${
                    openFaqIndex === i ? styles.open : ""
                  }`}
                  ref={addRevealRef}
                >
                  <button
                    className={styles.faqQ}
                    type="button"
                    aria-expanded={openFaqIndex === i}
                    onClick={() =>
                      setOpenFaqIndex(openFaqIndex === i ? null : i)
                    }
                  >
                    {item.q} <span className={styles.plus}>+</span>
                  </button>
                  <div
                    className={styles.faqA}
                    style={{
                      maxHeight: openFaqIndex === i ? "500px" : "0",
                    }}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.footerGrid}>
            <div>
              <a className={styles.logo} href="#top" style={{ fontSize: "1.5rem" }}>
                {logoParts.first}
                <span>{logoParts.rest}</span>
              </a>
              {restaurant.tagline && (
                <p className={styles.footerDesc}>{restaurant.tagline}</p>
              )}
              {(restaurant.address || restaurant.phone) && (
                <p className={styles.footerContact}>
                  {restaurant.address && (
                    <>
                      {restaurant.address}
                      <br />
                    </>
                  )}
                  {restaurant.phone && phoneDisplay}
                  {restaurant.email && ` · ${emailDisplay}`}
                </p>
              )}
            </div>
            <div>
              <h4>Explore</h4>
              <ul className={styles.footerList}>
                <li>
                  <a href="#menu">Menu</a>
                </li>
                {restaurant.reviews && restaurant.reviews.length > 0 && (
                  <li>
                    <a href="#reviews">Reviews</a>
                  </li>
                )}
                <li>
                  <a href="#visit">Visit Us</a>
                </li>
              </ul>
            </div>
            {hoursEntries.length > 0 && (
              <div>
                <h4>Hours</h4>
                <ul className={styles.footerList}>
                  {hoursEntries.slice(0, 7).map((entry) => (
                    <li key={entry.day}>
                      <a href="#visit">
                        {entry.label} · {entry.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className={styles.footerBottom}>
            <span>
              Concept demo website prepared by Elo Studio — not the
              restaurant&apos;s official site. Prices and hours are to be
              confirmed with the restaurant.
            </span>
            {restaurant.established && (
              <span>
                © {new Date().getFullYear()} {restaurant.name} · Est.{" "}
                {restaurant.established}
              </span>
            )}
          </div>
        </div>
      </footer>

      {/* ============ STICKY MOBILE ORDER BAR ============ */}
      <div className={styles.mobileBar}>
        {restaurant.phone && (
          <a className={`${styles.btn} ${styles.ghost}`} href={phoneTelHref}>
            Call
          </a>
        )}
        <a className={styles.btn} href="#order">
          Order Now
        </a>
      </div>
    </div>
  );
}
