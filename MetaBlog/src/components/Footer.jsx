import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineEmail } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "./FooterNew.css";

const Footer = () => {
  return (
    <footer className="footer-new">
      <div className="footer-top">
        <div className="footer-about">
          <h2>About Us</h2>
          <p>
            We are a team dedicated to delivering high-quality blog content on lifestyle,
            tech, business, and more.
          </p>
          <p>Email: <a href="mailto:info@yourblog.com">info@yourblog.com</a></p>
          <p>Phone: <a href="tel:+1234567890">+1 234 567 890</a></p>
        </div>

        <div className="footer-links">
          <h2>Quick Links</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/archive">Archive</Link></li>
            <li><Link to="/author">Author</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-categories">
          <h2>Categories</h2>
          <ul>
            <li><Link to="/category/lifestyle">Lifestyle</Link></li>
            <li><Link to="/category/technology">Technology</Link></li>
            <li><Link to="/category/travel">Travel</Link></li>
            <li><Link to="/category/business">Business</Link></li>
            <li><Link to="/category/economy">Economy</Link></li>
            <li><Link to="/category/sports">Sports</Link></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h2>Subscribe</h2>
          <p>Join our newsletter for weekly updates</p>
          <div className="newsletter-input">
            <input type="email" placeholder="Your email" />
           
          </div>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2023 YourBlog. All rights reserved.</p>
        <div className="footer-policies">
          <Link to="/terms">Terms of Use</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/cookies">Cookie Policy</Link>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
