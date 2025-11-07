 import React from 'react';
import '../styles/Headphones.css';
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { MdKeyboardArrowRight } from "react-icons/md";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";


export default function Headphones() {
  return (
    <main className="headphones-page">
      {/* Header */}
      <section className="category-header">
        
        <Navbar />
        <h1>HEADPHONES</h1>
      </section>

      {/* Product 1 */}
      <section className="category-product">
        <div className="product-image">
          <img
            src="src/assets/XX99MARK-II.jpg"
            alt="XX99 Mark II Headphones"
          />
        </div>
        <div className="product-info">
          <p className="overline">NEW PRODUCT</p>
          <h2>XX99 MARK II HEADPHONES</h2>
          <p className="info-1">
            The new XX99 Mark II headphones are the pinnacle of pristine audio.
            Redefining your premium headphone experience by reproducing the
            balanced depth and precision of studio-quality sound.
          </p>
          <Link to="/XX99MarkII" className="btn-p">
            SEE PRODUCT
          </Link>
        </div>
      </section>

      {/* Product 2 */}
      <section className="category-product reverse">
        <div className="product-image mid-image">
          <img
            src="src/assets/xx99mark-1.jpg"
            alt="XX99 Mark I Headphones"
          />
        </div>
        <div className="product-info mid-text">
          <h2>XX99 MARK I HEADPHONES</h2>
          <p className="info-2">
            As the gold standard for headphones, the classic XX99 Mark I offers
            detailed and accurate audio reproduction for audiophiles, mixing
            engineers, and music enthusiasts alike.
          </p>
          <Link to="/XX99MarkI" className="btn-p">
            SEE PRODUCT
          </Link>
        </div>
      </section>

      {/* Product 3 */}
      <section className="category-product">
        <div className="product-image">
          <img
            src="/src/assets/xx59.jpg"
            alt="XX59 Headphones"
          />
        </div>
        <div className="product-info">
          <h2>XX59 HEADPHONES</h2>
          <p className="info-1">
            Enjoy your audio almost anywhere with the stylish XX59 headphones.
            Lightweight and comfortable, they deliver remarkable sound quality
            wherever you go.
          </p>
          <Link to="/XX59" className="btn-p">
            SEE PRODUCT
          </Link>
        </div>
      </section>

      {/* Shop Categories */}
      <section className="shop-categories">
        <div className="category-card">
          <img
            src="/src/assets/xx99mark-1.jpg"
            alt="Headphones"
          />
          <h3>HEADPHONES</h3>
          <Link to="/headphones" className="shop-link">
            SHOP<MdKeyboardArrowRight />
          </Link>
        </div>

        <div className="category-card">
          <img
            src="src/assets/speaker-zx7.jpg"
            alt="Speakers"
          />
          <h3>SPEAKERS</h3>
          <Link to="/speakers" className="shop-link">
            SHOP <MdKeyboardArrowRight />
          </Link>
        </div>

        <div className="category-card">
          <img
            src="src/assets/earphone-product.jpg"
            alt="Earphones"
          />
          <h3>EARPHONES</h3>
          <Link to="/earphones" className="shop-link">
            SHOP <MdKeyboardArrowRight />
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-text">
          <h2>
            BRINGING YOU THE <span>BEST</span> AUDIO GEAR
          </h2>
          <p>
            Located at the heart of New York City, Audiophile is the premier
            store for high-end headphones, earphones, speakers, and audio
            accessories. We have a large showroom and luxury demonstration
            rooms available for you to browse and experience a wide range of our
            products. Stop by our store to meet some of the fantastic people who
            make Audiophile the best place to buy your portable audio equipment.
          </p>
        </div>
        <div className="about-image">
          <img
            src="src/assets/best-gear.jpg"
            alt="Man wearing headphones"
          />
        </div>
      </section>
      <Footer />
    </main>
  );
}
