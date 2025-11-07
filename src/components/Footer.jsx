import "../styles/Footer.css";
import { RiFacebookBoxFill } from "react-icons/ri";
import { IoLogoTwitter } from "react-icons/io";
import { FaInstagram } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="accent-bar"></div>

        <div className="footer-top">
          <h3>audiophile</h3>
          <nav className="footer-nav">
            <a href="/" className="footer-link">HOME</a>
            <a href="/headphones" className="footer-link">HEADPHONES</a>
            <a href="/speakers" className="footer-link">SPEAKERS</a>
            <a href="/earphones" className="footer-link">EARPHONES</a>
          </nav>
        </div>

        <p className="footer-text">
          Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility in NYC, USA.
        </p>

        <div className="footer-bottom">
          <p className="copyright">Copyright 2025. All Rights Reserved</p>
          <div className="social">
            <a href="#"><RiFacebookBoxFill /></a>
            <a href="#"><IoLogoTwitter /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}