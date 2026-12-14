# Ex05 Image Carousel
## Date:8.12.26

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.jsx
```
import { useEffect, useState } from 'react'
import './App.css'

const products = [
  {
    name: 'Daybreak Blend',
    notes: 'Milk chocolate · orange · honey',
    price: '$18',
    roast: 'MEDIUM ROAST',
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1200&q=85',
    alt: 'Freshly roasted coffee beans spilling from a bag',
  },
  {
    name: 'Slow Sunday',
    notes: 'Blueberry · caramel · cocoa',
    price: '$20',
    roast: 'LIGHT ROAST',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',
    alt: 'A slow pour of freshly brewed coffee',
  },
  {
    name: 'Golden Hour',
    notes: 'Almond · plum · brown sugar',
    price: '$19',
    roast: 'MEDIUM ROAST',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
    alt: 'A cup of coffee ready to enjoy',
  },
]

const categories = [
  {
    name: 'Coffee beans',
    detail: 'Find your new daily ritual',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=85',
    alt: 'Roasted coffee beans',
  },
  {
    name: 'Brew gear',
    detail: 'Good tools, better coffee',
    image:
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=85',
    alt: 'Coffee brewing equipment on a counter',
  },
]

function ArrowIcon({ direction = 'right' }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M4.5 12h15m-6-6 6 6-6 6" />
    </svg>
  )
}

function App() {
  const [activeProduct, setActiveProduct] = useState(0)
  const [bagCount, setBagCount] = useState(0)
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const product = products[activeProduct]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProduct((current) => (current + 1) % products.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  function showPreviousProduct() {
    setActiveProduct((current) => (current - 1 + products.length) % products.length)
  }

  function showNextProduct() {
    setActiveProduct((current) => (current + 1) % products.length)
  }

  return (
    <div className="storefront">
      <div className="announcement">
        A little something for your morning — free shipping over $45
      </div>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Morrow Coffee home">
          morrow<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#story">Our story</a>
          <a href="#newsletter">Journal</a>
        </nav>
        <a className="bag-link" href="#shop" aria-label={`Shopping bag, ${bagCount} items`}>
          Bag <span className="bag-count">{bagCount}</span>
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> GOOD DAYS START SLOW</p>
            <h1>Make room<br />for <em>morrow.</em></h1>
            <p className="hero-description">
              Thoughtfully sourced coffee for the moments that make an ordinary
              day feel like yours.
            </p>
            <a className="button button--dark" href="#shop">
              Find your morning <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-stars" aria-label="5 out of 5 stars">★★★★★</span>
              <span>Loved by 2,000+ slow mornings</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=1600&q=90"
              alt="A warm, sunlit cup of coffee on a quiet morning"
            />
            <div className="hero-sticker" aria-label="Good coffee, better mornings">
              <span>GOOD COFFEE</span>
              <span className="sticker-star">✳</span>
              <span>BETTER MORNINGS</span>
            </div>
            <div className="image-caption">
              <span>01 / THE EVERYDAY RITUAL</span>
              <span>Made for the in-between</span>
            </div>
          </div>
          <span className="hero-side-note">SOURCED WITH CARE · ROASTED WITH INTENTION</span>
        </section>

        <section className="shop-section section-wrap" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
              <h2>Your next <em>favorite.</em></h2>
            </div>
            <div className="carousel-controls">
              <span className="carousel-counter">
                0{activeProduct + 1}<span> / 0{products.length}</span>
              </span>
              <button
                className="icon-button"
                type="button"
                onClick={showPreviousProduct}
                aria-label="Previous coffee"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                className="icon-button"
                type="button"
                onClick={showNextProduct}
                aria-label="Next coffee"
              >
                <ArrowIcon />
              </button>
            </div>
          </div>

          <article className="featured-product" aria-live="polite">
            <div className="product-image">
              <img src={product.image} alt={product.alt} key={product.image} />
              <span className="product-tag">{product.roast}</span>
              <span className="image-index">MORROW / 0{activeProduct + 1}</span>
            </div>
            <div className="product-info">
              <span className="product-kicker">THE HOUSE FAVORITE</span>
              <h3>{product.name}</h3>
              <p className="tasting-notes">{product.notes}</p>
              <p className="product-description">
                A considered little pick-me-up. Sweet, balanced, and always
                better when you take your time.
              </p>
              <div className="product-buy-row">
                <span className="product-price">{product.price}<small> / 250g</small></span>
                <button
                  className="button button--dark"
                  type="button"
                  onClick={() => setBagCount((count) => count + 1)}
                >
                  Add to bag <ArrowIcon />
                </button>
              </div>
              <div className="carousel-dots" aria-label="Choose a coffee">
                {products.map((item, index) => (
                  <button
                    className={`carousel-dot${index === activeProduct ? ' is-active' : ''}`}
                    type="button"
                    key={item.name}
                    onClick={() => setActiveProduct(index)}
                    aria-label={`Show ${item.name}`}
                    aria-current={index === activeProduct ? 'true' : undefined}
                  />
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="category-section section-wrap" aria-labelledby="category-title">
          <div className="section-heading category-heading">
            <div>
              <p className="eyebrow">A FEW THINGS WE LOVE</p>
              <h2 id="category-title">The little <em>essentials.</em></h2>
            </div>
            <a className="text-link" href="#shop">Explore everything <ArrowIcon /></a>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a className="category-card" href="#shop" key={category.name}>
                <img src={category.image} alt={category.alt} />
                <span className="category-number">0{index + 1} — MORROW GOODS</span>
                <span className="category-card-copy">
                  <span><strong>{category.name}</strong><small>{category.detail}</small></span>
                  <span className="category-arrow"><ArrowIcon /></span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="story-section" id="story">
          <span className="story-sparkle" aria-hidden="true">✳</span>
          <p className="eyebrow">A NOTE FROM US</p>
          <h2>Not everything needs to be a rush.<br />Especially your <em>coffee.</em></h2>
          <p className="story-copy">
            We partner with people who care about every step, from the first
            picked cherry to your first quiet sip. That&apos;s the Morrow way.
          </p>
          <a className="text-link" href="#newsletter">A little more about us <ArrowIcon /></a>
        </section>

        <section className="newsletter section-wrap" id="newsletter">
          <div>
            <p className="eyebrow">LETTERS FROM MORROW</p>
            <h2>A softer start<br />to your <em>inbox.</em></h2>
          </div>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault()
              setNewsletterMessage('Demo only — this form does not send or store email addresses.')
            }}
          >
            <label htmlFor="email">Good notes, brewing tips, and 10% off your first order.</label>
            <div className="email-field">
              <input id="email" type="email" placeholder="Your email address" required />
              <button type="submit" aria-label="Subscribe to the newsletter">
                <ArrowIcon />
              </button>
            </div>
            <p aria-live="polite">
              {newsletterMessage || 'By subscribing, you agree to receive the occasional note from us. No noise.'}
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">morrow<span>.</span></a>
        <p>Take it slow. See you tomorrow.</p>
        <div className="student-details">
          <span>Aathishwaran K</span>
          <span>Register No. 212225040006</span>
        </div>
        <span className="copyright">© 2026 MORROW COFFEE</span>
      </footer>
    </div>
  )
}

export default App
```
App.css:
```
.storefront {
  --ink: #20362e;
  --muted: #66746b;
  --olive: #657652;
  --cream: #f5f2e9;
  --paper: #fbfaf6;
  --line: #dedfd4;
  --serif: Georgia, 'Times New Roman', serif;
  overflow: hidden;
  background: var(--paper);
  color: var(--ink);
}

.announcement {
  min-height: 34px;
  display: grid;
  place-items: center;
  padding: 5px 16px;
  background: var(--ink);
  color: #f8f6ed;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-align: center;
}

.site-header {
  height: 82px;
  padding: 0 max(6.7vw, 28px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--paper);
}

.wordmark {
  color: var(--ink);
  font-family: var(--serif);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.08em;
  text-decoration: none;
}

.wordmark span {
  color: var(--olive);
}

.main-nav {
  display: flex;
  gap: 42px;
  margin-left: 46px;
}

.main-nav a,
.bag-link {
  color: var(--ink);
  font-size: 11px;
  letter-spacing: 0.07em;
  text-decoration: none;
  transition: color 160ms ease;
}

.main-nav a:hover,
.bag-link:hover {
  color: var(--olive);
}

.bag-link {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.bag-count {
  width: 23px;
  height: 23px;
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  font-size: 10px;
}

.hero {
  position: relative;
  min-height: 598px;
  display: grid;
  grid-template-columns: 0.94fr 1.06fr;
  background: var(--cream);
}

.hero-copy {
  align-self: center;
  padding: 58px 8.5% 66px 14%;
}

.eyebrow {
  margin: 0 0 22px;
  color: var(--olive);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.16em;
}

.hero .eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
}

.hero .eyebrow span {
  width: 20px;
  height: 1px;
  background: var(--olive);
}

.hero h1 {
  margin: 0;
  color: var(--ink);
  font-family: var(--serif);
  font-size: clamp(58px, 6.3vw, 92px);
  font-weight: 400;
  letter-spacing: -0.065em;
  line-height: 0.98;
}

.hero h1 em,
.section-heading h2 em,
.story-section h2 em,
.newsletter h2 em {
  color: var(--olive);
  font-weight: 400;
}

.hero-description {
  max-width: 355px;
  margin: 24px 0 29px;
  color: #626c62;
  font-size: 13px;
  line-height: 1.9;
}

.button {
  min-height: 47px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 27px;
  padding: 0 19px;
  border: 0;
  font: inherit;
  font-size: 10px;
  letter-spacing: 0.06em;
  text-decoration: none;
  transition: background 160ms ease, transform 160ms ease;
  cursor: pointer;
}

.button:hover {
  transform: translateY(-2px);
}

.button--dark {
  background: var(--ink);
  color: white;
}

.button--dark:hover {
  background: #344c40;
}

.arrow-icon {
  width: 17px;
  height: 17px;
  flex: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.35;
}

.arrow-icon--left {
  transform: rotate(180deg);
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 40px;
  color: var(--muted);
  font-size: 9px;
  letter-spacing: 0.03em;
}

.note-stars {
  color: #bb8b52;
  font-size: 11px;
  letter-spacing: 0.08em;
}

.hero-visual {
  position: relative;
  min-height: 598px;
  margin: 20px 20px 20px 0;
  overflow: hidden;
  background: #d3c7b1;
}

.hero-visual > img,
.product-image > img,
.category-card > img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.hero-visual > img {
  position: absolute;
  inset: 0;
  object-position: center 54%;
}

.hero-visual::after {
  position: absolute;
  inset: 48% 0 0;
  background: linear-gradient(transparent, rgb(31 35 27 / 42%));
  content: '';
}

.hero-sticker {
  position: absolute;
  z-index: 1;
  top: 30px;
  right: 29px;
  width: 91px;
  height: 91px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #e4e6d7;
  color: var(--ink);
  font-size: 7px;
  letter-spacing: 0.11em;
  transform: rotate(8deg);
}

.sticker-star {
  margin: 1px 0;
  color: var(--olive);
  font-size: 24px;
  line-height: 1;
}

.image-caption {
  position: absolute;
  z-index: 1;
  right: 26px;
  bottom: 23px;
  left: 26px;
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-size: 8px;
  letter-spacing: 0.11em;
}

.hero-side-note {
  position: absolute;
  top: 50%;
  right: 5px;
  color: #748075;
  font-size: 7px;
  letter-spacing: 0.15em;
  writing-mode: vertical-rl;
  transform: translateY(-50%);
}

.section-wrap {
  width: min(1050px, 84%);
  margin-inline: auto;
}

.shop-section {
  padding-top: 112px;
  padding-bottom: 104px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 35px;
}

.section-heading .eyebrow {
  margin-bottom: 13px;
}

.section-heading h2,
.newsletter h2 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(37px, 4vw, 53px);
  font-weight: 400;
  letter-spacing: -0.055em;
  line-height: 1.08;
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-bottom: 3px;
}

.carousel-counter {
  margin-right: 11px;
  color: var(--ink);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.carousel-counter span {
  color: #9da196;
}

.icon-button {
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition: color 160ms ease, background 160ms ease, border-color 160ms ease;
}

.icon-button:hover {
  border-color: var(--ink);
  background: var(--ink);
  color: white;
}

.featured-product {
  min-height: 410px;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  background: #f1efe6;
}

.product-image {
  position: relative;
  min-height: 410px;
  overflow: hidden;
  background: #d7d0bf;
}

.product-image > img {
  position: absolute;
  inset: 0;
  animation: image-reveal 500ms ease both;
}

@keyframes image-reveal {
  from {
    opacity: 0.65;
    transform: scale(1.025);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

.product-tag {
  position: absolute;
  top: 20px;
  left: 20px;
  padding: 8px 11px;
  background: var(--paper);
  color: var(--ink);
  font-size: 8px;
  letter-spacing: 0.13em;
}

.image-index {
  position: absolute;
  right: 18px;
  bottom: 18px;
  color: white;
  font-size: 8px;
  letter-spacing: 0.13em;
  text-shadow: 0 1px 5px rgb(0 0 0 / 35%);
}

.product-info {
  align-self: center;
  padding: 42px clamp(28px, 5vw, 72px);
}

.product-kicker {
  color: var(--olive);
  font-size: 8px;
  letter-spacing: 0.16em;
}

.product-info h3 {
  margin: 19px 0 9px;
  font-family: var(--serif);
  font-size: clamp(34px, 3.5vw, 46px);
  font-weight: 400;
  letter-spacing: -0.045em;
}

.tasting-notes {
  color: #657066;
  font-size: 10px;
}

.product-description {
  max-width: 290px;
  margin: 24px 0 29px;
  color: #70786f;
  font-size: 11px;
  line-height: 1.9;
}

.product-buy-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.product-price {
  font-family: var(--serif);
  font-size: 22px;
}

.product-price small {
  color: #7d827a;
  font-family: var(--sans);
  font-size: 9px;
}

.carousel-dots {
  display: flex;
  gap: 7px;
  margin-top: 28px;
}

.carousel-dot {
  width: 18px;
  height: 3px;
  padding: 0;
  border: 0;
  background: #c9cbbf;
  cursor: pointer;
  transition: width 180ms ease, background 180ms ease;
}

.carousel-dot.is-active {
  width: 33px;
  background: var(--olive);
}

.category-section {
  padding-top: 8px;
  padding-bottom: 112px;
}

.category-heading {
  margin-bottom: 31px;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 15px;
  padding-bottom: 7px;
  border-bottom: 1px solid #aeb3a4;
  color: var(--ink);
  font-size: 9px;
  letter-spacing: 0.04em;
  text-decoration: none;
}

.text-link .arrow-icon {
  width: 14px;
}

.category-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 19px;
}

.category-card {
  position: relative;
  height: 340px;
  overflow: hidden;
  background: #d4d0c3;
  color: white;
  text-decoration: none;
}

.category-card::after {
  position: absolute;
  inset: 35% 0 0;
  background: linear-gradient(transparent, rgb(21 31 25 / 70%));
  content: '';
  transition: inset 250ms ease;
}

.category-card:hover::after {
  inset: 20% 0 0;
}

.category-card > img {
  transition: transform 450ms ease;
}

.category-card:hover > img {
  transform: scale(1.035);
}

.category-number {
  position: absolute;
  z-index: 1;
  top: 20px;
  left: 20px;
  font-size: 8px;
  letter-spacing: 0.14em;
}

.category-card-copy {
  position: absolute;
  z-index: 1;
  right: 22px;
  bottom: 21px;
  left: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.category-card-copy > span:first-child {
  display: grid;
  gap: 6px;
}

.category-card-copy strong {
  font-family: var(--serif);
  font-size: 27px;
  font-weight: 400;
}

.category-card-copy small {
  font-size: 9px;
  letter-spacing: 0.04em;
}

.category-arrow {
  width: 37px;
  height: 37px;
  display: grid;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 70%);
  border-radius: 50%;
  transition: background 180ms ease, color 180ms ease;
}

.category-card:hover .category-arrow {
  background: white;
  color: var(--ink);
}

.story-section {
  position: relative;
  padding: 86px 24px 91px;
  background: #e9ebdf;
  text-align: center;
}

.story-sparkle {
  display: block;
  margin-bottom: 23px;
  color: var(--olive);
  font-size: 23px;
}

.story-section .eyebrow {
  margin-bottom: 18px;
}

.story-section h2 {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(35px, 4.1vw, 54px);
  font-weight: 400;
  letter-spacing: -0.05em;
  line-height: 1.14;
}

.story-copy {
  max-width: 448px;
  margin: 19px auto 23px;
  color: #697269;
  font-size: 11px;
  line-height: 1.9;
}

.newsletter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 42px;
  padding-top: 92px;
  padding-bottom: 92px;
}

.newsletter .eyebrow {
  margin-bottom: 14px;
}

.newsletter-form {
  width: min(410px, 48%);
}

.newsletter-form label {
  display: block;
  margin-bottom: 15px;
  color: #626d63;
  font-size: 10px;
}

.email-field {
  display: flex;
  border-bottom: 1px solid #9fa597;
}

.email-field input {
  width: 100%;
  min-width: 0;
  padding: 13px 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 10px;
}

.email-field input::placeholder {
  color: #959b91;
}

.email-field button {
  width: 42px;
  display: grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.newsletter-form > p {
  margin-top: 10px;
  color: #92988d;
  font-size: 8px;
  line-height: 1.6;
}

.site-footer {
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px max(6.7vw, 28px);
  background: var(--ink);
  color: #e5e7db;
}

.footer-wordmark {
  color: #f5f2e9;
  font-size: 27px;
}

.footer-wordmark span {
  color: #bdc39e;
}

.site-footer > p,
.copyright,
.student-details {
  color: #c4cbbd;
  font-size: 8px;
  letter-spacing: 0.08em;
}

.student-details {
  display: grid;
  gap: 5px;
  text-align: center;
}

.copyright {
  font-size: 7px;
}

@media (min-width: 1500px) {
  .hero {
    min-height: 660px;
  }

  .hero-visual {
    min-height: 620px;
  }
}

@media (max-width: 900px) {
  .hero {
    min-height: 510px;
  }

  .hero-copy {
    padding-left: 9%;
  }

  .hero-visual {
    min-height: 470px;
    margin-block: 20px;
  }

  .hero-side-note {
    display: none;
  }

  .section-wrap {
    width: 88%;
  }

  .featured-product {
    min-height: 360px;
    grid-template-columns: 1fr 1fr;
  }

  .product-image {
    min-height: 360px;
  }

  .product-info {
    padding: 32px;
  }

  .category-card {
    height: 290px;
  }

  .site-footer {
    flex-wrap: wrap;
  }
}

@media (max-width: 640px) {
  .announcement {
    min-height: 32px;
    font-size: 8px;
  }

  .site-header {
    height: 66px;
    padding-inline: 21px;
  }

  .wordmark {
    font-size: 28px;
  }

  .main-nav {
    gap: 17px;
    margin-left: 0;
  }

  .main-nav a,
  .bag-link {
    font-size: 9px;
  }

  .main-nav a:nth-child(3) {
    display: none;
  }

  .bag-link {
    gap: 5px;
  }

  .bag-count {
    width: 20px;
    height: 20px;
  }

  .hero {
    display: flex;
    flex-direction: column;
  }

  .hero-copy {
    padding: 57px 8% 36px;
  }

  .eyebrow {
    margin-bottom: 17px;
    font-size: 8px;
  }

  .hero h1 {
    font-size: clamp(59px, 14vw, 79px);
  }

  .hero-description {
    max-width: 330px;
    margin: 17px 0 22px;
    font-size: 12px;
  }

  .hero-note {
    margin-top: 24px;
  }

  .hero-visual {
    min-height: 390px;
    margin: 0 12px 12px;
  }

  .hero-sticker {
    top: 17px;
    right: 17px;
    width: 79px;
    height: 79px;
    font-size: 6px;
  }

  .section-wrap {
    width: 86%;
  }

  .shop-section {
    padding-top: 73px;
    padding-bottom: 72px;
  }

  .section-heading {
    align-items: end;
    gap: 12px;
    margin-bottom: 23px;
  }

  .section-heading h2,
  .newsletter h2 {
    font-size: 37px;
  }

  .carousel-controls {
    gap: 5px;
  }

  .carousel-counter {
    margin-right: 3px;
    font-size: 8px;
  }

  .icon-button {
    width: 32px;
    height: 32px;
  }

  .featured-product {
    grid-template-columns: 1fr;
  }

  .product-image {
    min-height: 290px;
  }

  .product-info {
    padding: 31px 25px 28px;
  }

  .product-info h3 {
    margin-top: 13px;
    font-size: 38px;
  }

  .product-description {
    margin: 17px 0 23px;
  }

  .carousel-dots {
    margin-top: 23px;
  }

  .category-section {
    padding-bottom: 75px;
  }

  .category-heading {
    align-items: start;
    flex-direction: column;
  }

  .category-grid {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .category-card {
    height: 300px;
  }

  .story-section {
    padding: 68px 23px 72px;
  }

  .story-section h2 {
    font-size: 38px;
  }

  .story-copy {
    max-width: 355px;
    font-size: 10px;
  }

  .newsletter {
    align-items: start;
    flex-direction: column;
    gap: 25px;
    padding-top: 70px;
    padding-bottom: 73px;
  }

  .newsletter-form {
    width: 100%;
  }

  .site-footer {
    justify-content: space-between;
    gap: 15px;
    padding: 24px 7%;
  }

  .site-footer > p {
    display: none;
  }

  .student-details {
    text-align: right;
  }

  .copyright {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

```

## OUTPUT
![alt text](<Screenshot 2026-12-14 130705.png>)
![alt text](<Screenshot 2026-12-14 130746-1.png>)
![alt text](<Screenshot 2026-12-14 130750.png>)


## RESULT
The program for creating Image Carousel using React is executed successfully.

## GitHub Repository
https://github.com/aathishwarank948/carousel