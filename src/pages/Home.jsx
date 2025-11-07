import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Home.css";
import { MdKeyboardArrowRight } from "react-icons/md";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-details">
            <p className="overline">NEW PRODUCT</p>
            <h1 className="hero-title">XX99 MARK II<br />HEADPHONES</h1>
            <p className="hero-desc">
              Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.
            </p>
            <button className="btn-primary">SEE PRODUCT</button>
          </div>

          <div className="hero image">
            <img src="src/assets/XX99MARK-II.jpg" alt="XX99 MARK II" />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories container">
        <div className="category">
          <img src="src/assets/xx99mark-1.jpg" alt="Headphones" />
          <h3>HEADPHONES</h3>
          <button className="btn-shop">SHOP <MdKeyboardArrowRight /></button>
        </div>
        <div className="category">
          <img src="src/assets/speaker-zx9.png" alt="Speakers" />
          <h3>SPEAKERS</h3>
          <button className="btn-shop">SHOP <MdKeyboardArrowRight /></button>
        </div>
        <div className="category">
          <img src="src/assets/earphone-product.jpg" alt="Earphones" />
          <h3>EARPHONES</h3>
          <button className="btn-shop">SHOP <MdKeyboardArrowRight /></button>
        </div>
      </section>

      {/* ZX9 SPEAKER */}
      <section className="featured-zx9 container">
        <div className="zx9-img">
          <img src="src/assets/home-speaker.png" alt="ZX9 Speaker" />
        </div>
        <div className="zx9-text">
          <h2>ZX9<br />SPEAKER</h2>
          <p>
            Upgrade to premium sound with the ZX9 speaker. Experience studio-quality audio in the comfort of your home.
          </p>
          <button className="btn-product">SEE PRODUCT</button>
        </div>
      </section>

      {/* ZX7 SPEAKER */}
      <section className="featured-zx7 container">
        <div className="zx7-text">
          <h2>ZX7 SPEAKER</h2>
          <button className="btn-product">SEE PRODUCT</button>
        </div>
        <div className="zx7-img">
          <img src="src/assets/speaker-zx7.jpg" alt="ZX7 Speaker" />
        </div>
      </section>

      {/* YX1 EARPHONES */}
      <section className="featured-yx1 container">
        <div className="yx1-img">
          <img src="src/assets/earphones-yx1.jpg" alt="YX1 Earphones" />
        </div>
        <div className="yx1-text">
          <h2>YX1 EARPHONES</h2>
          <button className="btn-product">SEE PRODUCT</button>
        </div>
      </section>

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