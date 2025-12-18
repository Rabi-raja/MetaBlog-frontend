import React from 'react'
import jason from '../assets/jason.jpg'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import './AuthorBanner.css';

const AuthorBanner = () => {
  return (
    <div className='AuthorBanner'>


        <div className="title">
            <div className="image">
<img src={jason} alt="Jason" />
</div>
<div className="detail">
    <h1>Jonathan Doe</h1>
    <p>Collaborator & Editor</p>
</div>
        </div>
        <div className="description">
<p>Meet Jonathan Doe, a passionate writer and blogger with a love for technology and travel. Jonathan holds a degree in Computer Science and has spent years working in the tech industry, gaining a deep understanding of the impact technology has on our lives.</p>
        </div>
        <div className="socialIcons">
<FaFacebook />
<FaTwitter />
<FaInstagram />
<FaYoutube />
        </div>
    </div>
  )
}

export default AuthorBanner