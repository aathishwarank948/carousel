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
