import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import React from 'react';
import '../styles/Speakers.css';
import Footer from "../components/Footer";

export default function Speakers() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container nav">
          <div className="logo">audiophile</div>
          <nav className="nav-links">
            {['HOME', 'HEADPHONES', 'SPEAKERS', 'EARPHONES'].map((item) => (
              <Link key={item} to={`/${item.toLowerCase()}`} className="nav-link">
                {item}
              </Link>
            ))}
          </nav>
          <span className="cart"><FaShoppingCart size={20} /></span>
        </div>

        <div className="container">
          <h1 className="hero-title">SPEAKERS</h1>
        </div>
        <hr className="divider" />
      </header>

      {/* Hero */}
      {/* <section className="hero">
        <div className="container">
          <h1 className="hero-title">SPEAKERS</h1>
        </div>
      </section> */}

      {/* Products */}
      <section className="products">
        <div className="container grid">
          {/* ZX9 Speaker */}
          <article className="product-card new">
            <img
              src="src/assets/speaker-zx9.png"
              alt="ZX9 Speaker"
              className="product-img"
            />
            <div className="product-info">
              <span className="badge">NEW PRODUCT</span>
              <h3 className="product-title">ZX9 SPEAKER</h3>
              <p className="product-desc">
                Upgrade your sound system with the all new ZX9 active speaker. It's a bookshelf speaker that offers truly wireless connectivity — designed for the modern age.
              </p>
              <a href="#" className="btn">SEE PRODUCT</a>
            </div>
          </article>

          {/* ZX7 Speaker */}
          <article className="product-card">
            <img
              src="src/assets/image-product-zx7.jpg"
              alt="ZX7 Speaker"
              className="product-img"
            />
            <div className="product-info">
              <h3 className="product-title">ZX7 SPEAKER</h3>
              <p className="product-desc">
                Stream high-quality audio wirelessly with the ZX7 bookshelf speaker. With premium components and Bluetooth 5.0, it delivers crystal-clear sound in a compact design.
              </p>
              <a href="#" className="btn">SEE PRODUCT</a>
            </div>
          </article>
        </div>
      </section>

      {/* Categories */}
      <div className="container categories">
        {[
          { title: 'HEADPHONES', img: 'src/assets/xx99mark-1.jpg' },
          { title: 'SPEAKERS', img: 'src/assets/speaker-zx9.png' },
          { title: 'EARPHONES', img: 'src/assets/earphone-product.jpg' },
        ].map((c, i) => (
          <div key={i} className="cat-card">
            <img src={c.img} alt={c.title} className="cat-img" />
            <h4 className="cat-title">{c.title}</h4>
            <a href="#" className="shop-link">
              SHOP <span className="arrow">&gt;</span>
            </a>
          </div>
        ))}
      </div>

     {/* BEST GEAR */}
      <section className="best-gear container">
        <div className="best-text">
          <h2>BRINGING YOU THE <span>BEST</span> AUDIO GEAR</h2>
          <p>
            Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.
          </p>
        </div>
        <div className="best-img">
          <img src="src/assets/best-gear.jpg" alt="Best Gear" />
        </div>
      </section>

      <Footer />
    </>
  );
}