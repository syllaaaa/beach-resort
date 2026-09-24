"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

const image = (name: string) => `/images/${name}`;

const stays = [
  { name: "Couples Room", detail: "A quiet little retreat for two", image: "Couples Room.png" },
  { name: "Family Room", detail: "More room for your favorite people", image: "Family Room.webp" },
  { name: "Glamping Pods", detail: "Sleep close to nature, comfortably", image: "Glamping Pods (4 pax).webp" },
  { name: "Standard Room", detail: "An easy stay for sun-filled days", image: "Standard Room.png.webp" },
  { name: "Standard Twin Bed Room", detail: "Two beds, plenty of breathing room", image: "Standard Twin Bed Room.png.webp" },
  { name: "Deluxe Room", detail: "A little more space to settle in", image: "Deluxe Room.png.webp" },
  { name: "Exclusive Room", detail: "A private escape by the water", image: "Exclusive Room.png" },
  { name: "Barkada Room 10 pax", detail: "Room for the whole crew", image: "barkada-room-new-2.jpg" },
  { name: "Barkada Room 12 pax", detail: "Bring twelve of your favorite people", image: "barkada-room-new-1.jpg" },
  { name: "Barkada Room 14 pax", detail: "The big group getaway", image: "Barkada Room (14 pax).webp" },
  { name: "Old Barkada Room", detail: "A classic group stay with room to gather", image: "Old Barkada Room (10 pax).png" },
  { name: "Glamping Pods", detail: "A larger pod for shared adventures", image: "Glamping Pods (8pax).webp" },
  { name: "Pavilion", detail: "Open-air space for good gatherings", image: "Pavilion.webp" }
];

const experiences = [
  { title: "Sun, sand & slow mornings", category: "The beach", image: "741648800_122105310675329823_4635752320800183072_n.jpg" },
  { title: "Gather, celebrate, remember", category: "Events", image: "event area.webp" },
  { title: "Good food, no rush", category: "Dining", image: "cafe.webp" }
];

const gallery = [
  { image: "700762737_122097206019329823_6461090616769083366_n.jpg", label: "Beach days" },
  { image: "711720907_122100711729329823_4336737836145824623_n.jpg", label: "By the sea" },
  { image: "736601057_122104956195329823_6742730290635501632_n.jpg", label: "Slow mornings" },
  { image: "736921464_122104956105329823_3633027393317875268_n.jpg", label: "Sunny afternoons" },
  { image: "737730531_122104956123329823_138265780716954340_n.jpg", label: "Good company" },
  { image: "741464600_122105310657329823_1100264058794054240_n.jpg", label: "Ocean air" },
  { image: "741648800_122105310675329823_4635752320800183072_n.jpg", label: "The shoreline" },
  { image: "Barkada Room (10 pax).png", label: "Barkada Room" },
  { image: "barkada-room-new-1.jpg", label: "Barkada Room" },
  { image: "Barkada Room (14 pax).webp", label: "Barkada Room" },
  { image: "barkada-room-new-2.jpg", label: "Barkada Room" },
  { image: "br10-new-2.webp", label: "Barkada Room" },
  { image: "br14-new-1.webp", label: "Barkada Room" },
  { image: "br14-new-2.webp", label: "Barkada Room" },
  { image: "br14-new-4.webp", label: "Barkada Room" },
  { image: "cafe.webp", label: "Dining" },
  { image: "Couples Room.png", label: "Couples Room" },
  { image: "cr-2.webp", label: "Couples Room" },
  { image: "Deluxe Room.png.webp", label: "Deluxe Room" },
  { image: "dr-1.webp", label: "Deluxe Room" },
  { image: "dr-2.webp", label: "Deluxe Room" },
  { image: "dr-3.webp", label: "Deluxe Room" },
  { image: "er-new-1.webp", label: "Exclusive Room" },
  { image: "er-new-4.webp", label: "Exclusive Room" },
  { image: "event area.webp", label: "Events" },
  { image: "Exclusive Room.png", label: "Exclusive Room" },
  { image: "Family Room.webp", label: "Family Room" },
  { image: "fr-new-2.webp", label: "Family Room" },
  { image: "fr-new-4.webp", label: "Family Room" },
  { image: "Function Hall.webp", label: "Function Hall" },
  { image: "Glamping Pods (4 pax).webp", label: "Glamping Pods" },
  { image: "Glamping Pods (8pax).webp", label: "Glamping Pods" },
  { image: "gp4-1.webp", label: "Glamping Pods" },
  { image: "gp4-2.webp", label: "Glamping Pods" },
  { image: "gp4-3.webp", label: "Glamping Pods" },
  { image: "gp8-1.webp", label: "Glamping Pods" },
  { image: "gp8-3.webp", label: "Glamping Pods" },
  { image: "gp8-4.webp", label: "Glamping Pods" },
  { image: "obr-new-3.webp", label: "Old Barkada Room" },
  { image: "obr-new-4.webp", label: "Old Barkada Room" },
  { image: "obr-new-6.png", label: "Old Barkada Room" },
  { image: "Barkada Room (16 pax).webp", label: "Barkada Room 16 pax" },
  { image: "Old Barkada Room (10 pax).png", label: "Old Barkada Room" },
  { image: "Pavilion.webp", label: "Pavilion" },
  { image: "Standard Room.png.webp", label: "Standard Room" },
  { image: "Standard Twin Bed Room.png.webp", label: "Standard Twin Bed Room" },
];

const galleryGroups = [
  { title: "Rooms", label: "01 / Stay awhile", items: gallery.filter((item) => item.label.includes("Room") || item.label.includes("Pods")) },
  { title: "Events", label: "02 / Make a memory", items: gallery.filter((item) => ["Events", "Function Hall", "Pavilion"].includes(item.label)) },
  { title: "Cafe", label: "03 / Good food", items: gallery.filter((item) => ["Dining", "Slow mornings", "Sunny afternoons", "Good company"].includes(item.label)) },
  { title: "Pool & Bar", label: "04 / By the water", description: "Your getaway, your happy place, your unforgettable moments. Welcome to Funtasea Hotel and Resort! Thank you for choosing to stay with us. We’re grateful to be part of your journey and hope every moment here is filled with relaxation, laughter, comfort, and memories worth keeping. We can’t wait to welcome you back!", items: gallery.filter((item) => ["Beach days", "By the sea", "Ocean air", "The shoreline"].includes(item.label)) }
];

const eventDetails: Record<string, string> = {
  Events: "A bright setting for birthdays, reunions, and celebrations.",
  "Function Hall": "A flexible indoor space for bigger gatherings and shared meals.",
  Pavilion: "An open-air spot made for long lunches and easy conversations."
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form))
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({ error: "Unable to save booking inquiry." }));
      setError(result.error || "Unable to save booking inquiry.");
      return;
    }
    setSent(true);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Funtasea Beach Resort home">
          <Image src={image("Funtasea-Logo-footer.webp")} alt="Funtasea Beach Resort" width={118} height={55} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#rooms">Rooms</a><a href="#events">Events</a><a href="#place">The place</a><a href="#contact">Contact</a>
        </nav>
        <button className="nav-book" onClick={() => setBookingOpen(true)}>Book now <Arrow /></button>
      </header>

      <main className="min-h-screen">
        <section className="hero" id="home">
          <Image className="hero-image" src={image("700762737_122097206019329823_6461090616769083366_n.jpg")} alt="A calm blue day at Funtasea Beach Resort" fill priority sizes="100vw" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow light">Zambales · Philippines</p>
            <h1>Find your<br /><em>happy place.</em></h1>
            <p className="hero-intro">A sunny little corner by the sea for big weekends, long lunches, and the people you love most.</p>
            <button className="button button-light" onClick={() => setBookingOpen(true)}>Plan your stay <Arrow /></button>
          </div>
          <p className="hero-note">Good days start here <span>↓</span></p>
        </section>

        <section className="welcome section-shell" id="place">
          <div className="section-label">01 / The place</div>
          <div className="welcome-content">
            <div><p className="eyebrow">A little more <span>fun</span></p><h2>Where the sea<br />feels like home.</h2></div>
            <div className="welcome-text"><p>Funtasea is a relaxed beachfront resort in Iba, Zambales. Come for the clear water and stay for the kind of moments that turn into stories.</p><a className="text-link" href="#experiences">Discover Funtasea <Arrow /></a></div>
          </div>
        </section>

        <section className="stays section-shell" id="rooms">
          <div className="section-top"><div><div className="section-label">02 / Stay awhile</div><h2>Make yourself<br /><em>at home.</em></h2></div><a className="text-link desktop-only" href="#rooms">View all rooms <Arrow /></a></div>
          <div className="stay-grid">{stays.map((stay, index) => <article className="stay-card" key={`${stay.name}-${stay.image}-${index}`}><div className="image-wrap"><Image src={image(stay.image)} alt={stay.name} fill sizes="(max-width: 768px) 100vw, 33vw" /><span className="card-number">0{index + 1}</span></div><div className="card-copy"><div><h3>{stay.name}</h3><p>{stay.detail}</p></div><Arrow /></div></article>)}</div>
        </section>

        <section className="blue-band" id="events">
          <div className="section-shell"><div className="section-label light">03 / Make a memory</div><div className="band-content"><h2>Bring your<br /><em>whole world.</em></h2><div><p>From intimate birthdays to full-house getaways, our spaces are made for gathering.</p><a className="button button-light" href="#contact">Talk to our events team <Arrow /></a></div></div><div className="memory-images">{gallery.filter((item) => ["Events", "Function Hall", "Pavilion"].includes(item.label)).map((item) => <figure className="memory-image" key={item.image}><div className="memory-image-frame"><Image src={image(item.image)} alt={item.label} fill sizes="(max-width: 700px) 100vw, 30vw" /></div><figcaption><strong>{item.label}</strong><span>{eventDetails[item.label]}</span></figcaption></figure>)}</div></div>
        </section>

        <section className="experiences section-shell" id="experiences">
          <div className="section-top"><div><div className="section-label">04 / Around here</div><h2>There’s always<br />something <em>good.</em></h2></div></div>
          <div className="experience-grid">{experiences.map((item) => <article className="experience-card" key={item.title}><div className="image-wrap"><Image src={image(item.image)} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" /></div><p className="eyebrow">{item.category}</p><h3>{item.title}</h3></article>)}</div>
        </section>

        <section className="gallery section-shell" aria-labelledby="gallery-title">
          <div className="section-label">05 / Take a look around</div>
          <div className="section-top gallery-heading"><div><h2 id="gallery-title">A little bit<br /><em>of everything.</em></h2></div><p>Rooms, spaces, food, and all the small details that make a Funtasea stay feel like yours.</p></div>
          <div className="gallery-groups">{galleryGroups.map((group) => <div className="gallery-group" key={group.title}><div className="gallery-group-heading"><p className="eyebrow">{group.label}</p><h3>{group.title}</h3></div><div className="gallery-grid">{group.items.map((item, index) => <figure className="gallery-item" key={`${item.image}-${index}`}><div className="image-wrap"><Image src={image(item.image)} alt={item.label} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" /></div><figcaption>{item.label}</figcaption></figure>)}</div>{group.description && <p className="gallery-group-description">{group.description}</p>}</div>)}</div>
        </section>

        <section className="contact section-shell" id="contact">
          <div className="section-label">06 / Say hello</div><div className="contact-content"><h2>Ready when<br /><em>you are.</em></h2><div><p>Questions, plans, or just want to say hi? We’re here.</p><a className="text-link" href="mailto:hello@funtasea.com">hello@funtasea.com <Arrow /></a><p className="address">Iba, Zambales<br />Philippines</p></div></div>
          <div className="map-block"><div className="map-heading"><div><p className="eyebrow">Find us here</p><h3>Come say hello<br /><em>by the sea.</em></h3></div><a className="text-link" href="https://www.google.com/maps/place/Funtasea+Hotel+and+Beach+Resort/@15.3256209,119.9640553,17z/data=!4m9!3m8!1s0x3394250a9041cb79:0x4d6ab8a3859ded0!5m2!4m1!1i2!8m2!3d15.3256209!4d119.9666302!16s%2Fg%2F11hds0_mtb?entry=ttu&amp;g_ep=EgoyMDI2MDkyMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a></div><div className="map-frame"><iframe title="Funtasea Hotel and Beach Resort location map" src="https://www.google.com/maps?q=15.3256209,119.9666302&amp;z=17&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div>
          <div className="footer-brands" aria-label="Funtasea brands">
            <Image src={image("Funtasea-Logo-footer.webp")} alt="Funtasea Beach Resort" width={150} height={70} />
            <Image src={image("cafe-logo-new.webp")} alt="Funtasea Cafe" width={110} height={70} />
            <Image src={image("restaurant-logo.webp")} alt="Funtasea Restaurant" width={130} height={70} />
            <Image src={image("souvenir-logo.webp")} alt="Funtasea Souvenir Shop" width={130} height={70} />
            <Image src={image("wellness-spa-logo.png.webp")} alt="Funtasea Wellness Spa" width={130} height={70} />
          </div>
          <div className="footer-row"><p>© 2025 Funtasea Beach Resort</p><div className="socials"><a href="https://www.facebook.com/funtaseabeachresortzambales" target="_blank" rel="noreferrer" aria-label="Facebook">f</a><a href="https://www.instagram.com/funtaseabeachresortph/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a></div><p>Made for sunny days</p></div>
        </section>
      </main>

      {bookingOpen && <div className="modal-backdrop" role="presentation" onClick={() => setBookingOpen(false)}><div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close booking form">×</button>{sent ? <div className="success"><p className="eyebrow">You’re all set</p><h2>We’ll be in touch<br /><em>very soon.</em></h2><p>Thanks for reaching out. Our team will confirm your stay shortly.</p><button className="button button-dark" onClick={() => setBookingOpen(false)}>Done</button></div> : <><p className="eyebrow">Start planning</p><h2 id="booking-title">Book your <em>escape.</em></h2><form onSubmit={submitBooking}><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input type="email" name="email" required placeholder="you@email.com" /></label><div className="form-row"><label>Check in<input type="date" name="checkIn" required /></label><label>Check out<input type="date" name="checkOut" required /></label></div><label>Guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4+</option></select></label>{error && <p className="form-error">{error}</p>}<button className="button button-dark" type="submit">Send inquiry <Arrow /></button></form></>}</div></div>}
    </>
  );
}
