"use client";

import React, { useState, useEffect, useRef, FormEvent } from "react";
import styles from "./Template5.module.css";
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

export default function Template5({ restaurant }: { restaurant: Restaurant }) {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [confirmRef, setConfirmRef] = useState("");

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll(`.${styles.reveal}`);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setConfirmRef(
      restaurant.name.substring(0, 2).toUpperCase() +
        "-" +
        Math.floor(1000 + Math.random() * 9000)
    );
    setFormSubmitted(true);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const heroSrc = `https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "fine-dining"}`;
  const nameParts = restaurant.name.split(" ");
  const brandFirst = nameParts.slice(0, -1).join(" ");
  const brandLast = nameParts[nameParts.length - 1];

  return (
    <div className={styles.wrapper}>
      {/* ===== STICKY NAV ===== */}
      <header
        className={`${styles.nav} ${navScrolled ? styles.scrolled : ""}`}
      >
        <div className={styles.navInner}>
          <a href="#top" className={styles.brand}>
            {brandFirst} <span>{brandLast}</span>
            <small>
              {restaurant.cuisine || "Fine Dining"} ·{" "}
              {restaurant.address?.split(",").pop()?.trim() || ""}
            </small>
          </a>
          <nav aria-label="Main navigation">
            <ul className={styles.navLinks}>
              {restaurant.menu && restaurant.menu.length > 0 && (
                <li>
                  <a href="#menu">Menu</a>
                </li>
              )}
              {restaurant.about && (
                <li>
                  <a href="#story">Our Story</a>
                </li>
              )}
              <li>
                <a href="#gallery">Gallery</a>
              </li>
              <li>
                <a href="#visit">Visit</a>
              </li>
            </ul>
          </nav>
          <div className={styles.navCta}>
            {restaurant.phone && (
              <a className={styles.navPhone} href={phoneHref(restaurant.phone)}>
                {maskPhone(restaurant.phone)}
              </a>
            )}
            <a className={styles.btn} href="#reserve">
              Reserve
            </a>
            <button
              className={styles.mobileToggle}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className={styles.mobileNav}>
            <ul className={styles.mobileNavLinks}>
              {restaurant.menu && restaurant.menu.length > 0 && (
                <li>
                  <a href="#menu" onClick={() => setMobileMenuOpen(false)}>
                    Menu
                  </a>
                </li>
              )}
              {restaurant.about && (
                <li>
                  <a href="#story" onClick={() => setMobileMenuOpen(false)}>
                    Our Story
                  </a>
                </li>
              )}
              <li>
                <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>
                  Gallery
                </a>
              </li>
              <li>
                <a href="#visit" onClick={() => setMobileMenuOpen(false)}>
                  Visit
                </a>
              </li>
              <li>
                <a href="#reserve" onClick={() => setMobileMenuOpen(false)}>
                  Reserve
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* ===== HERO ===== */}
      <section className={styles.hero} id="top">
        <div className={styles.heroBg}>
          <img src={heroSrc} alt={`${restaurant.name} dining`} fetchPriority="high" />
        </div>
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <p className={`${styles.eyebrow} ${styles.reveal}`}>
            {restaurant.cuisine || "Fine Dining"} ·{" "}
            {restaurant.address?.split(",").pop()?.trim() || ""}
          </p>
          <h1 className={styles.reveal}>
            {restaurant.tagline ? (
              <>
                {restaurant.tagline.split(".")[0]}.
                <br />
                <span className={styles.gold}>
                  {restaurant.tagline.split(".").slice(1).join(".") || ""}
                </span>
              </>
            ) : (
              restaurant.name
            )}
          </h1>
          {restaurant.about && (
            <p className={styles.reveal}>{restaurant.about}</p>
          )}
          <div className={`${styles.heroActions} ${styles.reveal}`}>
            <a className={styles.btn} href="#reserve">
              Reserve a Table
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {restaurant.menu && restaurant.menu.length > 0 && (
              <a className={`${styles.btn} ${styles.ghost}`} href="#menu">
                View the Menu
              </a>
            )}
          </div>
          <div className={`${styles.heroMeta} ${styles.reveal}`}>
            {restaurant.hours && Object.keys(restaurant.hours).length > 0 && (
              <span>
                <b>{Object.keys(restaurant.hours)[0]} – {Object.keys(restaurant.hours)[1] || ""}</b>{" "}
                · {Object.values(restaurant.hours)[0] || ""}
              </span>
            )}
            {restaurant.address && (
              <span>
                <b>{restaurant.address.split(",")[0]}</b> ·{" "}
                {restaurant.address.split(",").slice(1).join(",").trim()}
              </span>
            )}
            {restaurant.price_range && (
              <span>
                <b>{restaurant.price_range}</b> per guest
              </span>
            )}
          </div>
        </div>
        <span className={styles.heroScroll}>Scroll</span>
      </section>

      {/* ===== PRESS STRIP ===== */}
      {restaurant.highlights && restaurant.highlights.length > 0 && (
        <div className={styles.press}>
          <div className={styles.wrap}>
            <ul className={styles.pressList}>
              {restaurant.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ===== MENU ===== */}
      {restaurant.menu && restaurant.menu.length > 0 && (
        <section id="menu">
          <div className={styles.wrap}>
            <div className={`${styles.menuIntro} ${styles.reveal}`}>
              <div>
                <p className={styles.eyebrow}>The Menu</p>
                <h2 className={styles.sectionTitle}>
                  Our Selection
                </h2>
              </div>
              {restaurant.price_range && (
                <p className={styles.menuPrice}>
                  {restaurant.price_range}
                </p>
              )}
            </div>

            <div className={styles.courses}>
              {restaurant.menu.map((cat, ci) => (
                <div key={ci} className={`${styles.course} ${styles.reveal}`}>
                  <h3>{cat.category}</h3>
                  {cat.items.map((item, ii) => (
                    <div key={ii} className={styles.dish}>
                      <div className={styles.dishHead}>
                        <span className={styles.dishName}>{item.name}</span>
                        {item.price && (
                          <span className={styles.dishPrice}>{item.price}</span>
                        )}
                      </div>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {restaurant.menu.length > 0 && (
              <div className={`${styles.menuFoot} ${styles.reveal}`}>
                <p>
                  <b>Dietary notes:</b> please inform us of allergies when you
                  book. Dishes may contain shellfish, nuts, gluten and sesame.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ===== STORY ===== */}
      {restaurant.about && (
        <section className={styles.story} id="story">
          <div className={`${styles.wrap} ${styles.storyGrid}`}>
            <div className={`${styles.storyImg} ${styles.reveal}`}>
              <img
                src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "restaurant-interior"}`}
                alt={`${restaurant.name} interior`}
                loading="lazy"
              />
            </div>
            <div className={styles.reveal}>
              <p className={styles.eyebrow}>Our Story</p>
              <h2 className={styles.sectionTitle}>{restaurant.name}</h2>
              <hr className={styles.goldRule} />
              <p>{restaurant.about}</p>
              {restaurant.established && (
                <div className={styles.storyStats}>
                  <div>
                    <b>{restaurant.established}</b>
                    <span>Founded</span>
                  </div>
                  {restaurant.menu && (
                    <div>
                      <b>
                        {restaurant.menu.reduce(
                          (acc, cat) => acc + cat.items.length,
                          0
                        )}
                      </b>
                      <span>Dishes</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ===== GALLERY ===== */}
      <section id="gallery" className={styles.gallerySection}>
        <div className={styles.wrap}>
          <div className={`${styles.center} ${styles.reveal}`} style={{ marginBottom: "3rem" }}>
            <p className={styles.eyebrow}>The Room</p>
            <h2 className={styles.sectionTitle}>{restaurant.name}</h2>
            <hr className={`${styles.goldRule} ${styles.center}`} />
          </div>
          <div className={styles.galleryGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <figure key={i} className={styles.reveal}>
                <img
                  src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "food"},${i}`}
                  alt={`${restaurant.name} gallery image ${i}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOURS & LOCATION ===== */}
      <section id="visit">
        <div className={styles.wrap}>
          <div className={`${styles.center} ${styles.reveal}`} style={{ marginBottom: "3.2rem" }}>
            <p className={styles.eyebrow}>Visit Us</p>
            <h2 className={styles.sectionTitle}>Hours &amp; Location</h2>
            <hr className={`${styles.goldRule} ${styles.center}`} />
          </div>
          <div className={styles.infoGrid}>
            {restaurant.hours && Object.keys(restaurant.hours).length > 0 && (
              <div className={`${styles.infoBlock} ${styles.reveal}`}>
                <h3>Hours</h3>
                {Object.entries(restaurant.hours).map(([day, hrs]) => (
                  <div key={day} className={styles.hoursRow}>
                    <span>{day}</span>
                    <span>{hrs || "Closed"}</span>
                  </div>
                ))}
              </div>
            )}
            {restaurant.address && (
              <div className={`${styles.infoBlock} ${styles.reveal}`}>
                <h3>Find Us</h3>
                <p><b>{restaurant.address}</b></p>
                <a
                  className={styles.infoLink}
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </div>
            )}
            {(restaurant.phone || restaurant.email) && (
              <div className={`${styles.infoBlock} ${styles.reveal}`}>
                <h3>Contact</h3>
                {restaurant.phone && (
                  <p>
                    <b>Phone</b>
                    <br />
                    <a href={phoneHref(restaurant.phone)}>
                      {maskPhone(restaurant.phone)}
                    </a>
                  </p>
                )}
                {restaurant.email && (
                  <p>
                    <b>Email</b>
                    <br />
                    <a href={`mailto:${restaurant.email}`}>
                      {maskEmail(restaurant.email)}
                    </a>
                  </p>
                )}
                <a className={styles.infoLink} href="#reserve">
                  Book a Table
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== RESERVATION ===== */}
      <section className={styles.reserve} id="reserve">
        <div className={`${styles.wrap} ${styles.reserveGrid}`}>
          <div className={styles.reveal}>
            <p className={styles.eyebrow}>Reservations</p>
            <h2 className={styles.sectionTitle}>Book your table.</h2>
            <hr className={styles.goldRule} />
            {restaurant.phone && (
              <p className={styles.reserveNote}>
                Prefer to talk? Call{" "}
                <a href={phoneHref(restaurant.phone)}>
                  {maskPhone(restaurant.phone)}
                </a>
              </p>
            )}
          </div>
          {!formSubmitted ? (
            <form className={`${styles.form} ${styles.reveal}`} onSubmit={handleFormSubmit}>
              <div>
                <label htmlFor="fName">Full name</label>
                <input id="fName" name="name" type="text" placeholder="Your name" required autoComplete="name" />
              </div>
              <div>
                <label htmlFor="fPhone">Phone</label>
                <input id="fPhone" name="phone" type="tel" placeholder="(000) 000-0000" required autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="fDate">Date</label>
                <input id="fDate" name="date" type="date" required min={new Date().toISOString().split("T")[0]} />
              </div>
              <div>
                <label htmlFor="fTime">Time</label>
                <select id="fTime" name="time" required defaultValue="">
                  <option value="" disabled>Choose a time</option>
                  <option>5:00 PM</option>
                  <option>6:00 PM</option>
                  <option>7:00 PM</option>
                  <option>8:00 PM</option>
                  <option>9:00 PM</option>
                </select>
              </div>
              <div>
                <label htmlFor="fGuests">Guests</label>
                <select id="fGuests" name="guests" required defaultValue="">
                  <option value="" disabled>How many?</option>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n}>{n} guest{n > 1 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="fOccasion">Occasion</label>
                <select id="fOccasion" name="occasion" defaultValue="">
                  <option value="">None</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Business dinner</option>
                </select>
              </div>
              <div className={styles.full}>
                <label htmlFor="fNotes">Notes</label>
                <textarea id="fNotes" name="notes" placeholder="Allergies, requests…" />
              </div>
              <div className={styles.full}>
                <button className={styles.btn} type="submit" style={{ width: "100%" }}>
                  Request This Table
                </button>
              </div>
            </form>
          ) : (
            <div className={`${styles.formConfirm} ${styles.reveal}`} role="status">
              <h3>Request received.</h3>
              <p>Thank you — your table request has been noted. Our team will confirm by phone within one business day.</p>
              <p style={{ marginTop: "0.8rem" }}>
                Reference: <span className={styles.ref}>{confirmRef}</span>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.footGrid}>
            <div>
              <p className={styles.footBrand}>
                {brandFirst} <span>{brandLast}</span>
              </p>
              <p style={{ marginTop: "1rem" }}>
                {restaurant.cuisine && <>Fine dining · {restaurant.address?.split(",").pop()?.trim()}</>}
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                {restaurant.menu && restaurant.menu.length > 0 && (
                  <li><a href="#menu">Menu</a></li>
                )}
                {restaurant.about && (
                  <li><a href="#story">Our Story</a></li>
                )}
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#reserve">Reservations</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                {restaurant.phone && (
                  <li>
                    <a href={phoneHref(restaurant.phone)}>
                      {maskPhone(restaurant.phone)}
                    </a>
                  </li>
                )}
                {restaurant.email && (
                  <li>
                    <a href={`mailto:${restaurant.email}`}>
                      {maskEmail(restaurant.email)}
                    </a>
                  </li>
                )}
                {restaurant.address && <li>{restaurant.address}</li>}
              </ul>
            </div>
          </div>
          <p className={styles.footDisclaimer}>
            Concept demo website prepared by Elo Studio — not the restaurant&apos;s official site. Prices and hours are to be confirmed with the restaurant.
          </p>
        </div>
      </footer>

      {/* ===== STICKY MOBILE BAR ===== */}
      <div className={styles.mobileBar}>
        {restaurant.phone && (
          <a className={styles.callBtn} href={phoneHref(restaurant.phone)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />
            </svg>
            Call
          </a>
        )}
        <a className={styles.reserveBtn} href="#reserve">Reserve a Table</a>
      </div>
    </div>
  );
}