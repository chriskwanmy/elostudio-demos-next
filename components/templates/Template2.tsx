"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Template2.module.css";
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

export default function Template2({ restaurant }: { restaurant: Restaurant }) {
  const [navOpen, setNavOpen] = useState(false);
  const fadeRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.fadeUpVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    fadeRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const addFadeRef = (el: HTMLElement | null) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };

  const heroSrc = restaurant.hero_image_keywords
    ? `https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords}`
    : "https://source.unsplash.com/featured/800x600/?restaurant";

  const brandParts = restaurant.name.split(/(&|and)/i);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap');
      
:root{
    --cream:#f7f0e6;
    --cream-2:#efe4d2;
    --cream-3:#fbf7ef;
    --terra:#c0562f;
    --terra-dark:#9c4526;
    --wood:#3d2b1f;
    --wood-soft:#5c4634;
    --olive:#6b7250;
    --olive-dark:#565d3f;
    --line:rgba(61,43,31,.16);
    --shadow:0 10px 30px rgba(61,43,31,.12);
  }`}} />

      {/* STICKY NAV */}
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main navigation">
          <a className={styles.brand} href="#top">
            {brandParts.map((part, i) =>
              part === "&" || part.toLowerCase() === "and" ? (
                <span key={i}>{part}</span>
              ) : (
                <React.Fragment key={i}>{part}</React.Fragment>
              )
            )}
          </a>
          <div className={`${styles.navLinks} ${navOpen ? styles.navLinksOpen : ""}`}>
            <a href="#fire" onClick={() => setNavOpen(false)}>From the Fire</a>
            <a href="#menu" onClick={() => setNavOpen(false)}>Menu</a>
            <a href="#gallery" onClick={() => setNavOpen(false)}>Gallery</a>
            <a href="#events" onClick={() => setNavOpen(false)}>Events</a>
            <a href="#visit" onClick={() => setNavOpen(false)}>Hours &amp; Location</a>
            <a href="#faq" onClick={() => setNavOpen(false)}>FAQ</a>
          </div>
          <button
            className={styles.hamburger}
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Toggle navigation"
          >
            <span></span><span></span><span></span>
          </button>
          <div className={styles.navCta}>
            <a className={styles.btn} href="#reserve">Reserve</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className={styles.hero} id="top">
        <img
          className={styles.heroBg}
          src={heroSrc}
          alt={`${restaurant.name} dining room`}
          fetchPriority="high"
        />
        <div className={styles.heroInner}>
          <p className={`${styles.eyebrow} ${styles.heroEyebrow}`}>
            {restaurant.cuisine || "Restaurant"}{restaurant.address ? ` · ${restaurant.address.split(",").slice(-1)[0].trim()}` : ""}
          </p>
          <h1>{restaurant.tagline || restaurant.name}</h1>
          <p className={styles.heroDesc}>{restaurant.about?.split(".")[0] + "." || ""}</p>
          <div className={styles.heroActions}>
            <a className={styles.btn} href="#reserve">Reserve a table</a>
            <a className={`${styles.btnGhost} ${styles.btnGhostHero}`} href="#menu">See the menu</a>
          </div>
          {restaurant.hours && (
            <div className={styles.heroMeta}>
              {Object.entries(restaurant.hours).slice(0, 3).map(([day, hrs]) => (
                <span key={day}><strong>{day}</strong> · {hrs || "Closed"}</span>
              ))}
              {restaurant.address && <span>{restaurant.address}</span>}
              {restaurant.phone && (
                <span><a href={phoneHref(restaurant.phone)} style={{ color: "#fff" }}>{maskPhone(restaurant.phone)}</a></span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* FROM THE FIRE */}
      <section className={`${styles.section} ${styles.fire}`} id="fire">
        <div className={`${styles.wrap} ${styles.fireGrid}`}>
          <div ref={addFadeRef} className={styles.fadeUp}>
            <p className={styles.eyebrowFire}>From the fire</p>
            <h2>{restaurant.highlights?.[0] || "One oven. One grill."}<br />No shortcuts.</h2>
            {restaurant.about && restaurant.about.split(".").slice(0, 3).map((sentence, i) => (
              <p key={i}>{sentence.trim()}{i < Math.min(3, restaurant.about!.split(".").length - 1) ? "." : ""}</p>
            ))}
            {restaurant.highlights && (
              <div className={styles.fireStats}>
                {restaurant.highlights.slice(0, 3).map((h, i) => (
                  <div key={i}><b>{h.split(" ")[0]}</b><span>{h.split(" ").slice(1).join(" ")}</span></div>
                ))}
              </div>
            )}
          </div>
          <div ref={addFadeRef} className={styles.fadeUp}>
            <div className={styles.fireImg}>
              <img
                src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "grill"}`}
                alt="Grilled food from the wood-fired grill"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className={styles.section} id="menu">
        <div className={styles.wrap}>
          <div ref={addFadeRef} className={`${styles.menuHead} ${styles.fadeUp}`}>
            <div>
              <p className={styles.eyebrow}>The menu</p>
              <h2>Dinner, from the fire</h2>
              {restaurant.price_range && (
                <p className={styles.lead}>Price range: {restaurant.price_range}. The menu changes with the seasons and the market.</p>
              )}
            </div>
            <a className={styles.btnGhost} href="#reserve">Book a table</a>
          </div>

          <div className={styles.menuGrid}>
            {restaurant.menu?.map((cat, ci) => (
              <div key={ci} ref={addFadeRef} className={`${styles.menuCat} ${styles.fadeUp}`}>
                <h3>{cat.category}</h3>
                {cat.items.map((item, ii) => (
                  <div key={ii} className={styles.dish}>
                    <div>
                      <div className={styles.dishName}>{item.name}</div>
                      {item.description && <div className={styles.dishDesc}>{item.description}</div>}
                    </div>
                    {item.price && <div className={styles.dishPrice}>{item.price}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div ref={addFadeRef} className={`${styles.menuFeature} ${styles.fadeUp}`}>
            <img
              src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "pizza"}`}
              alt="Featured dish"
              loading="lazy"
            />
            <div className={styles.menuFeatureText}>
              <p className={styles.eyebrowFire}>Signature</p>
              <h3>{restaurant.highlights?.[0] || "A specialty from the kitchen"}</h3>
              <p>{restaurant.about?.split(".")[1]?.trim() || ""}.</p>
              <a className={`${styles.btn} ${styles.btnLight}`} href="#reserve">Reserve for tonight</a>
            </div>
          </div>

          {restaurant.highlights && (
            <p ref={addFadeRef} className={`${styles.menuNote} ${styles.fadeUp}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c0562f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
              {restaurant.highlights.join(" · ")}
            </p>
          )}
        </div>
      </section>

      {/* CHEF */}
      <section className={`${styles.section} ${styles.chef}`} id="chef">
        <div ref={addFadeRef} className={`${styles.chefGrid} ${styles.fadeUp}`}>
          <div className={styles.chefMark} aria-hidden="true">
            <b>{restaurant.name.split(" ").map(w => w[0]).join("").slice(0, 3)}</b>
            {restaurant.established && <span>Est. {restaurant.established}</span>}
          </div>
          <div>
            <p className={styles.eyebrow}>The chef</p>
            <blockquote>&ldquo;{restaurant.about?.split(".")[0] || "Good food, real fire."}&rdquo;</blockquote>
            {restaurant.about && <p>{restaurant.about}</p>}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className={styles.section} id="gallery">
        <div className={styles.wrap}>
          <p ref={addFadeRef} className={`${styles.eyebrow} ${styles.fadeUp}`}>Gallery</p>
          <h2 ref={addFadeRef} className={styles.fadeUp}>The room, the fire, the table</h2>
          <div className={styles.galleryGrid}>
            {[...Array(6)].map((_, i) => (
              <figure key={i} ref={addFadeRef} className={styles.fadeUp}>
                <img
                  src={`https://source.unsplash.com/featured/800x600/?${restaurant.hero_image_keywords || "food"}&sig=${i}`}
                  alt={`${restaurant.name} gallery image ${i + 1}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className={styles.section} id="events" style={{ background: "var(--cream-2)" }}>
        <div className={styles.wrap}>
          <p ref={addFadeRef} className={`${styles.eyebrow} ${styles.fadeUp}`}>Gatherings</p>
          <h2 ref={addFadeRef} className={styles.fadeUp}>Events, catering &amp; private dining</h2>
          <div className={styles.twoCol}>
            <div ref={addFadeRef} className={`${styles.card} ${styles.fadeUp}`}>
              <h3>Events &amp; catering</h3>
              <p>We bring the fire to you, or we feed your crowd in the dining room.</p>
              <ul>
                {restaurant.highlights?.slice(0, 4).map((h, i) => (
                  <li key={i}>{h}</li>
                )) || <>
                  <li>Full buyouts available</li>
                  <li>Off-site catering for 20 to 200</li>
                  <li>Family-style feasts</li>
                  <li>Wine and cocktail packages</li>
                </>}
              </ul>
              <a className={styles.btn} href="#reserve">Ask about your date</a>
            </div>
            <div ref={addFadeRef} className={`${styles.card} ${styles.fadeUp}`}>
              <h3>Private dining</h3>
              <p>A dedicated room for intimate gatherings and celebrations.</p>
              <ul>
                <li>Seats 12–18, one long table</li>
                <li>Three-course set menu available</li>
                <li>Chef&apos;s counter experience</li>
                <li>Book at least two weeks ahead for weekends</li>
              </ul>
              <a className={styles.btn} href="#reserve">Reserve private dining</a>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      {restaurant.reviews && restaurant.reviews.length > 0 && (
        <section className={`${styles.section} ${styles.reviews}`} id="reviews">
          <div className={styles.wrap}>
            <p ref={addFadeRef} className={`${styles.eyebrowReviews} ${styles.fadeUp}`}>What people say</p>
            <h2 ref={addFadeRef} className={styles.fadeUp}>Worth the wait for a table</h2>
            <div className={styles.reviewGrid}>
              {restaurant.reviews.map((review, i) => (
                <div key={i} ref={addFadeRef} className={`${styles.review} ${styles.fadeUp}`}>
                  <div className={styles.stars}>&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                  <p>&ldquo;{review.text}&rdquo;</p>
                  <cite>&mdash; {review.author}</cite>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* HOURS & LOCATION */}
      <section className={styles.section} id="visit">
        <div className={styles.wrap}>
          <p ref={addFadeRef} className={`${styles.eyebrow} ${styles.fadeUp}`}>Visit us</p>
          <h2 ref={addFadeRef} className={styles.fadeUp}>Hours &amp; location</h2>
          <div className={styles.hoursGrid}>
            <div ref={addFadeRef} className={styles.fadeUp}>
              <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>Opening hours</h3>
              {restaurant.hours && (
                <table className={styles.hoursTable}>
                  <tbody>
                    {Object.entries(restaurant.hours).map(([day, hrs]) => (
                      <tr key={day}>
                        <td>{day}</td>
                        <td className={!hrs ? styles.closed : undefined}>{hrs || "Closed"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div ref={addFadeRef} className={`${styles.loc} ${styles.fadeUp}`}>
              <h3 style={{ fontSize: "1.35rem", marginBottom: 6 }}>Find us</h3>
              {restaurant.address && (
                <p><strong>{restaurant.name}</strong><br />{restaurant.address}</p>
              )}
              {(restaurant.phone || restaurant.email) && (
                <p>
                  {restaurant.phone && <><strong>Phone:</strong> <a href={phoneHref(restaurant.phone)}>{maskPhone(restaurant.phone)}</a><br /></>}
                  {restaurant.email && <><strong>Email:</strong> <a href={`mailto:${restaurant.email}`}>{maskEmail(restaurant.email)}</a></>}
                </p>
              )}
              <div className={styles.locActions}>
                <a className={styles.btn} href="#reserve">Reserve a table</a>
                {restaurant.address && (
                  <a className={styles.btnGhost} href={`https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}`} target="_blank" rel="noopener">Get directions</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESERVATION */}
      <section className={`${styles.section} ${styles.reserve}`} id="reserve">
        <div className={`${styles.wrap} ${styles.reserveGrid}`}>
          <div ref={addFadeRef} className={styles.fadeUp}>
            <p className={styles.eyebrowFire}>Reservations</p>
            <h2>Book a table by the fire</h2>
            {restaurant.phone && (
              <p>Parties of 7 or more, please call <a href={phoneHref(restaurant.phone)} style={{ color: "#fff" }}>{maskPhone(restaurant.phone)}</a>.</p>
            )}
          </div>
          <div ref={addFadeRef} className={styles.fadeUp}>
            <form className={styles.form} noValidate onSubmit={(e) => e.preventDefault()}>
              <div className={`${styles.formRow} ${styles.formRowTwo}`}>
                <div className={styles.field}>
                  <label htmlFor="bk-name">Your name</label>
                  <input id="bk-name" name="name" type="text" placeholder="Full name" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="bk-phone">Phone</label>
                  <input id="bk-phone" name="phone" type="tel" placeholder="(000) 000-0000" required />
                </div>
              </div>
              <div className={`${styles.formRow} ${styles.formRowTwo}`}>
                <div className={styles.field}>
                  <label htmlFor="bk-date">Date</label>
                  <input id="bk-date" name="date" type="date" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="bk-time">Time</label>
                  <select id="bk-time" name="time" required>
                    <option value="">Choose a time</option>
                    {["4:00 pm","5:00 pm","6:00 pm","7:00 pm","8:00 pm","9:00 pm"].map(t => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={`${styles.formRow} ${styles.formRowTwo}`}>
                <div className={styles.field}>
                  <label htmlFor="bk-party">Party size</label>
                  <select id="bk-party" name="party" required>
                    <option value="">How many guests?</option>
                    {[1,2,3,4,5,6].map(n => <option key={n}>{n} guest{n > 1 ? "s" : ""}</option>)}
                    <option>7+ (we will call you)</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="bk-occasion">Occasion</label>
                  <select id="bk-occasion" name="occasion">
                    <option value="">Just dinner</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Date night</option>
                    <option>Private dining</option>
                  </select>
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="bk-notes">Anything we should know? (optional)</label>
                <textarea id="bk-notes" name="notes" placeholder="Allergies, a high chair — tell us here." />
              </div>
              <button className={`${styles.btn} ${styles.formBtn}`} type="submit">Request this table</button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} id="faq">
        <div className={styles.wrap}>
          <p ref={addFadeRef} className={`${styles.eyebrow} ${styles.fadeUp}`}>Good to know</p>
          <h2 ref={addFadeRef} className={styles.fadeUp}>Frequently asked questions</h2>
          <div className={styles.faqList}>
            {[
              { q: "Do I need a reservation?", a: "Walk-ins are welcome at the bar and communal table, but reservations are recommended for Friday and Saturday." },
              { q: "Do you have dietary options?", a: "Yes — vegetarian, vegan and gluten-free options are available. Tell us when you book." },
              { q: "Is it kid-friendly?", a: "Families are welcome until 8 pm. High chairs are available; mention it in the booking notes." },
              { q: "Can I book the whole restaurant?", a: "Yes, for private events. Use the reservation form and choose your occasion." },
            ].map((item, i) => (
              <div key={i} ref={addFadeRef} className={`${styles.faqItem} ${styles.fadeUp}`}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footWrap}>
          <div>
            <h4>{restaurant.name}</h4>
            <p>
              {restaurant.cuisine || "Restaurant"}<br />
              {restaurant.address && <>{restaurant.address}<br /></>}
              {restaurant.phone && <a href={phoneHref(restaurant.phone)}>{maskPhone(restaurant.phone)}</a>}
              {restaurant.phone && restaurant.email && <br />}
              {restaurant.email && <a href={`mailto:${restaurant.email}`}>{maskEmail(restaurant.email)}</a>}
            </p>
          </div>
          <div>
            <h4>Hours</h4>
            <ul>
              {restaurant.hours && Object.entries(restaurant.hours).map(([day, hrs]) => (
                <li key={day}>{day}: {hrs || "Closed"}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#events">Events &amp; private dining</a></li>
              <li><a href="#reserve">Reserve a table</a></li>
            </ul>
          </div>
          <p className={styles.footNote}>Concept demo website prepared by Elo Studio — not the restaurant&apos;s official site. Prices and hours are to be confirmed with the restaurant.</p>
        </div>
      </footer>

      {/* MOBILE BAR */}
      <div className={styles.mobileBar} role="navigation" aria-label="Quick actions">
        {restaurant.phone && (
          <a href={phoneHref(restaurant.phone)}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Call
          </a>
        )}
        <a className={styles.mobileBarReserve} href="#reserve">Reserve a table</a>
      </div>
    </>
  );
}
