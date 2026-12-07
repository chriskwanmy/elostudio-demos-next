"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Template1.module.css";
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

export default function Template1({ restaurant }: { restaurant: Restaurant }) {
  const [navOpen, setNavOpen] = useState(false);
  const fadeRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.fadeIn);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    fadeRefs.current.forEach((el) => {
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const addFadeRef = (el: HTMLElement | null) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  const heroSrc = restaurant.hero_image_keywords
    ? `https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords}`
    : "";

  const brandParts = restaurant.name.split(" ");
  const brandFirst = brandParts.slice(0, -1).join(" ") || restaurant.name;
  const brandLast = brandParts[brandParts.length - 1];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&family=Inter:wght@400;500;600;700;800&display=swap');
:root{
    --paper:#faf7f2; --paper-2:#f3ede3; --ink:#1c1a17; --ink-soft:#5c564e; --ink-faint:#8a8175;
    --accent:#a93226; --accent-dark:#8c281e; --line:#e5ded2;
    --serif:"Source Serif 4",Georgia,serif; --sans:"Inter",system-ui,sans-serif;
  }` }} />

      <header className={styles.header}>
        <div className={styles.headInner}>
          <a className={styles.brand} href="#">
            {brandFirst} <span>{brandLast}</span>
          </a>
          <button
            className={styles.navToggle}
            aria-label="Menu"
            onClick={() => setNavOpen(!navOpen)}
          >
            Menu
          </button>
          <nav className={`${styles.mainNav} ${navOpen ? styles.open : ""}`}>
            {restaurant.menu && restaurant.menu.length > 0 && (
              <a href="#menu" onClick={() => setNavOpen(false)}>Menu</a>
            )}
            {restaurant.about && (
              <a href="#about" onClick={() => setNavOpen(false)}>About</a>
            )}
            <a href="#visit" onClick={() => setNavOpen(false)}>Hours &amp; Location</a>
          </nav>
          {restaurant.phone && (
            <a className={styles.headPhone} href={phoneHref(restaurant.phone)}>
              {maskPhone(restaurant.phone)}
            </a>
          )}
          {restaurant.phone && (
            <a className={`${styles.btn} ${styles.headOrder}`} href={phoneHref(restaurant.phone)}>
              Order Now
            </a>
          )}
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div ref={addFadeRef} className={styles.fade}>
              {restaurant.cuisine && (
                <p className={styles.eyebrow}>
                  {restaurant.tagline || `${restaurant.cuisine}${restaurant.price_range ? ` · ${restaurant.price_range}` : ""}`}
                </p>
              )}
              {!restaurant.cuisine && restaurant.tagline && (
                <p className={styles.eyebrow}>{restaurant.tagline}</p>
              )}
              <h1>
                {restaurant.established ? (
                  <>Good food, honest prices, <em>since {restaurant.established}.</em></>
                ) : (
                  restaurant.name
                )}
              </h1>
              {restaurant.about && (
                <p className={styles.lede}>
                  {restaurant.about.split("\n")[0]}
                </p>
              )}
              <div className={styles.heroActions}>
                {restaurant.phone && (
                  <a className={styles.btn} href={phoneHref(restaurant.phone)}>Call to Order</a>
                )}
                {restaurant.menu && restaurant.menu.length > 0 && (
                  <a className={`${styles.btn} ${styles.ghost}`} href="#menu">See the Menu</a>
                )}
              </div>
              {restaurant.address && (
                <p className={styles.heroMeta}>
                  <strong>{restaurant.name}</strong><br />
                  {restaurant.address}
                </p>
              )}
            </div>
            <div ref={addFadeRef} className={`${styles.fade} ${styles.heroImg}`}>
              {heroSrc && (
                <img src={heroSrc} alt={`Dining at ${restaurant.name}`} />
              )}
            </div>
          </div>
        </section>

        {/* Info strip */}
        {(restaurant.hours || restaurant.address || restaurant.phone) && (
          <div className={styles.infoStrip}>
            <div className={`${styles.wrap} ${styles.infoRow}`}>
              {restaurant.hours && Object.keys(restaurant.hours).length > 0 && (
                <div ref={addFadeRef} className={`${styles.infoCell} ${styles.fade}`}>
                  <p className={styles.lbl}>Hours</p>
                  <p className={styles.val}>
                    {Object.entries(restaurant.hours)
                      .slice(0, 2)
                      .map(([day, hrs]) => `${day}: ${hrs || "Closed"}`)
                      .join(" · ")}
                  </p>
                </div>
              )}
              {restaurant.address && (
                <div ref={addFadeRef} className={`${styles.infoCell} ${styles.fade}`}>
                  <p className={styles.lbl}>Address</p>
                  <p className={styles.val}>{restaurant.address}</p>
                </div>
              )}
              {restaurant.phone && (
                <div ref={addFadeRef} className={`${styles.infoCell} ${styles.fade}`}>
                  <p className={styles.lbl}>Phone</p>
                  <p className={styles.val}>{maskPhone(restaurant.phone)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Menu */}
        {restaurant.menu && restaurant.menu.length > 0 && (
          <section id="menu">
            <div className={styles.wrap}>
              <div ref={addFadeRef} className={`${styles.secHead} ${styles.fade}`}>
                <p className={styles.eyebrow}>Menu</p>
                <h2>What we cook</h2>
              </div>
              <div className={styles.menuCats}>
                {restaurant.menu.map((cat, ci) => (
                  <div key={ci} ref={addFadeRef} className={`${styles.menuCat} ${styles.fade}`}>
                    <h3>{cat.category}</h3>
                    {cat.items.map((item, ii) => (
                      <div key={ii} className={styles.menuItem}>
                        <div>
                          <p className={styles.name}>{item.name}</p>
                          {item.description && <p className={styles.desc}>{item.description}</p>}
                        </div>
                        {item.price && <p className={styles.price}>{item.price}</p>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About */}
        {restaurant.about && (
          <section className={styles.about} id="about">
            <div className={`${styles.wrap} ${styles.aboutGrid}`}>
              <div ref={addFadeRef} className={styles.fade}>
                {heroSrc && (
                  <img src={heroSrc} alt={`Inside ${restaurant.name}`} />
                )}
              </div>
              <div ref={addFadeRef} className={`${styles.aboutCopy} ${styles.fade}`}>
                <p className={styles.eyebrow}>Our Story</p>
                <h2>{restaurant.tagline || restaurant.name}</h2>
                {restaurant.about.split("\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Visit */}
        <section className={styles.visit} id="visit">
          <div className={styles.wrap}>
            <p className={styles.eyebrowLight}>Hours &amp; Location</p>
            <h2>Come and see us</h2>
            {restaurant.tagline && (
              <p className={styles.ledeDark}>{restaurant.tagline}</p>
            )}
            <div className={styles.visitGrid}>
              {restaurant.hours && Object.keys(restaurant.hours).length > 0 && (
                <div ref={addFadeRef} className={styles.fade}>
                  <h3>Opening Hours</h3>
                  <table className={styles.hoursTable}>
                    <tbody>
                      {Object.entries(restaurant.hours).map(([day, hrs]) => (
                        <tr key={day}>
                          <td>{day}</td>
                          <td>{hrs || "Closed"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div ref={addFadeRef} className={styles.fade}>
                <h3>Find Us</h3>
                {restaurant.address && (
                  <p><strong>{restaurant.name}</strong><br />{restaurant.address}</p>
                )}
                {(restaurant.phone || restaurant.email) && (
                  <p>
                    {restaurant.phone && <><strong>Phone:</strong> {maskPhone(restaurant.phone)}<br /></>}
                    {restaurant.email && <><strong>Email:</strong> {maskEmail(restaurant.email)}</>}
                  </p>
                )}
                {restaurant.highlights && restaurant.highlights.length > 0 && (
                  <ul className={styles.highlightList}>
                    {restaurant.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
                {restaurant.phone && (
                  <a className={styles.btn} href={phoneHref(restaurant.phone)}>
                    Call {maskPhone(restaurant.phone)}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        {restaurant.reviews && restaurant.reviews.length > 0 && (
          <section className={styles.reviews}>
            <div className={styles.wrap}>
              <div ref={addFadeRef} className={`${styles.secHead} ${styles.fade}`}>
                <p className={styles.eyebrow}>Reviews</p>
                <h2>What people say</h2>
              </div>
              <div className={styles.reviewsGrid}>
                {restaurant.reviews.map((review, i) => (
                  <blockquote key={i} ref={addFadeRef} className={`${styles.reviewCard} ${styles.fade}`}>
                    <p>&ldquo;{review.text}&rdquo;</p>
                    <footer>— {review.author}</footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footInner}`}>
          <p>
            <strong>{restaurant.name}</strong>
            {restaurant.address && <> · {restaurant.address}</>}
            {restaurant.phone && <> · {maskPhone(restaurant.phone)}</>}
          </p>
          <p>
            {restaurant.menu && restaurant.menu.length > 0 && (
              <a href="#menu">Menu</a>
            )}
            {restaurant.menu && restaurant.menu.length > 0 && <> &nbsp;·&nbsp; </>}
            <a href="#visit">Hours &amp; Location</a>
          </p>
        </div>
        <div className={styles.wrap}>
          <p className={styles.disclaimer}>
            Concept demo website prepared by Elo Studio — not the restaurant&apos;s official site. Prices and hours are to be confirmed with the restaurant.
          </p>
        </div>
      </footer>
    </>
  );
}
