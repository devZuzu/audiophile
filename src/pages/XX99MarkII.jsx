import React, { useState } from "react";
import "../styles/XX99MarkII.css";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const XX99MarkIIPage = () => {
  const [quantity, setQuantity] = useState(1);

  const galleryImages = [
    "src/assets/image-gallery-1.jpg",
    "src/assets/image-gallery-2.jpg",
    "src/assets/image-gallery-3.jpg",
  ];

  const relatedProducts = [
    { name: "XX99 MARK I", img: "src/assets/xx99mark-1.jpg" },
    { name: "XX59", img: "src/assets/xx59.jpg" },
    { name: "ZX9 SPEAKER", img: "src/assets/speaker-zx9.png" },
  ];

  return (
    <main className="xx99-page">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-image">
          <img src="src/assets/XX99MARK-II.jpg" alt="XX99 Mark II" />
        </div>
        <div className="hero-content">
          <p className="overline">NEW PRODUCT</p>
          <h1>XX99 MARK II<br /> HEADPHONES</h1>
          <p className="description">
            The new XX99 Mark II headphones is the pinnacle of pristine audio.
            It redefines your premium headphone experience by reproducing the
            balanced depth and precision of studio-quality sound.
          </p>
          <p className="price">$2,999</p>

          <div className="cart-controls">
            <div className="quantity-box">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button className="btn-cart">ADD TO CART</button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div>
          <h2 className="section-title">FEATURES</h2>
          <p>
            Featuring a genuine leather head strap and premium earcups, these headphones deliver superior comfort for those who like to enjoy endless listening. It includes intuitive controls designed for any situation. Whether you’re taking a business call or just in your own personal space, the auto on/off and pause features ensure that you’ll never miss a beat.
          </p>
          <p>
            The advanced Active Noise Cancellation with built-in equalizer allow you to experience your audio world on your terms. It lets you enjoy your audio in peace, but quickly interact with your surroundings when you need to. Combined with Bluetooth 5. 0 compliant connectivity and 17 hour battery life, the XX99 Mark II headphones gives you superior sound, cutting-edge technology, and a modern design aesthetic.
          </p>
        </div>
        <div>
          <h2>IN THE BOX</h2>
          <ul className="in-the-box-list">
            <li><span>1x</span> Headphone Unit</li>
            <li><span>2x</span> Replacement Earcups</li>
            <li><span>1x</span> User Manual</li>
            <li><span>1x</span> 3.5mm 5m Audio Cable</li>
            <li><span>1x</span> Travel Bag</li>
          </ul>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery">
        <div className="gallery-left">
          <img src={galleryImages[0]} alt="" />
          <img src={galleryImages[1]} alt="" />
        </div>
        <div className="gallery-right">
          <img src={galleryImages[2]} alt="" />
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="related">
        <h2>YOU MAY ALSO LIKE</h2>
        <div className="related-grid">
          {relatedProducts.map((p) => (
            <div key={p.name} className="related-item">
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <button className="see-product">SEE PRODUCT</button>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container categories">
        {[
          { title: "HEADPHONES", img: "src/assets/xx99mark-1.jpg" },
          { title: "SPEAKERS", img: "src/assets/speaker-zx9.png" },
          { title: "EARPHONES", img: "src/assets/earphone-product.jpg" },
        ].map((c, i) => (
          <div key={i} className="cat-card">
            <img src={c.img} alt={c.title} className="cat-img" />
            <h4 className="cat-title">{c.title}</h4>
            <a href="#" className="shop-link">
              SHOP <span className="arrow">&gt;</span>
            </a>
          </div>
        ))}
      </section>

      {/* BEST GEAR */}
      <section className="best-gear container">
        <div className="best-text">
          <h2>
            BRINGING YOU THE <span>BEST</span> AUDIO GEAR
          </h2>
          <p>
            Located at the heart of New York City, Audiophile is the premier
            store for high end headphones, earphones, speakers, and audio
            accessories. We have a large showroom and luxury demonstration rooms
            available for you to browse and experience a wide range of our
            products. Stop by our store to meet some of the fantastic people who
            make Audiophile the best place to buy your portable audio equipment.
          </p>
        </div>
        <div className="best-img">
          <img src="src/assets/best-gear.jpg" alt="Best Gear" />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default XX99MarkIIPage;
