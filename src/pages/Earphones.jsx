import { Link } from "react-router-dom";
import React from 'react';
import '../styles/Earphones.css';
import { FaShoppingCart } from "react-icons/fa";
import Footer from "../components/Footer";

export default function Earphones() {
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
          <h1 className="hero-title">EARPHONES</h1>
        </div>
        <hr className="divider" />
      </header>

      {/* Hero */}
      {/* <section className="hero">
        <div className="container">
          <h1 className="hero-title">EARPHONES</h1>
        </div>
      </section> */}

      {/* Products */}
      <section className="products">
        <div className="container grid">
          {/* YX1 Wireless Earphones */}
          <article className="product-card new">
            <img
              src="src/assets/earphone-product.jpg"
              alt="YX1 Wireless Earphones"
              className="product-img"
            />
            <div className="product-info">
              <span className="badge">NEW PRODUCT</span>
              <h3 className="product-title">YX1 WIRELESS EARPHONES</h3>
              <p className="product-desc">
                Tailor your listening experience with bespoke dynamic drivers from the new YX1. Enjoy premium sound quality and freedom of movement with these ultra-light earphones.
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