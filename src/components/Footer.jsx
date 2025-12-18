import React from 'react'
import './Footer.css'
import footerLogo from '../assets/footerLogo.png'
import { MdOutlineEmail } from "react-icons/md";
import {Link} from 'react-router-dom'
import MetaBlog from '../assets/MetaBlog.png'

const Footer = () => {
  return (
    <div className='footer'>
<div className="mainfooter">
    <div className="about">
<h1>About</h1>
<p className='details'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam</p>
<p className='email'>Email :<span>info@jstemplate.net</span></p>
<p className='phone'>Phone : <span>880 123 456 789</span></p>
    </div>


    <div className="quick">
<h1>Quick Links</h1>

<ul className='quickLinks'>
    <li>Home</li>
    <li>About</li>
    <li>Blog</li>
    <li>Archived</li>
    <li>Author</li>
     <li>Contact</li>
</ul>
    </div>
   
    <div className="category">
<h1>Category</h1>
<ul className='catLinks'>
    <li>Lifestyle</li>
    <li>Technology</li>
    <li>Travel</li>
    <li>Business</li>
    <li>Economy</li>
     <li>Sports</li>
</ul>
</div>
    
    <div className="newsletter">
<h4>Weekly Newsletter</h4>
<p>Get blog articles and offers via email.</p>
<div className="emailIcon">
<input type="email" name="email" id="email" placeholder='Your Email' />
 < MdOutlineEmail className='iconE' /> 
 </div> 
 <button className='subscribed'>Subscribed</button> 
 </div>
</div>

<div className="subfooter">

<div className="footerLogo">
    <div className="fooImg">
    <img src={footerLogo} alt="MetaBlog"  />
    </div>

<div className="copyright">
    <img src={MetaBlog} alt=" MetaBlog" />
    <p> &copy;JS Template 2023. All Rights Reserved. </p>
</div>

</div>
<div className="policy">
<Link to = "/">Term of Use</Link>
<Link to = "/">Privacy Policy</Link>
<Link to = "/">Cookie Policy</Link>
</div>
</div>

    </div>
  )
}

export default Footer