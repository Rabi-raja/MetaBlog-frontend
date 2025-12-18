import React, { useState } from 'react'
import Logo from '../assets/Logo.png'
import './Header.css'
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import { FaToggleOn } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import SinglePost from '../Pages/SinglePost/SinglePost.jsx'


const Header = () => {
const [openHeader, setopenHeader] = useState(false);


  return (
    
<div className="mainHeader">
    <div className='Header'>
<div className="logo">
<img src={Logo} alt="MetaBlog"  />
</div>

<div className="links">

<Link to ='/'>Home</Link>
<Link to ='/'>Blog</Link>
<Link to= '/'>SinglePost</Link>
<Link to= '/'>Pages</Link>
<Link to= '/'>Contact</Link>

</div>
<div className="icons">
    <div className="searchbar">
<input type="search" name="search" id="search" placeholder='Search' />
<FaSearch className='sIcon' />
</div>
<div className="toggle">
<FaToggleOn className='tog' />
</div>
</div>

    </div>
    <div className="mobHeader">
  <img src={Logo} alt="MetaBlog" className='mobLogo' />
< GiHamburgerMenu onClick={()=>setopenHeader(!openHeader)} />
{
openHeader &&
(
<div className=' moblinks'>


<Link to ='/'>Home</Link>
<Link to ='/blog'>Blog</Link>
<Link to= '/single-post'>SinglePost</Link>
<Link to= '/author'>Pages</Link>
<Link to= '/login'>Login</Link>
<input type="search" name="search" id="search" placeholder='Search' />


</div>

)}
</div>
    </div>
  )
}

export default Header