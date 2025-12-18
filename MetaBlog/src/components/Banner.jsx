import React from 'react'
import BannerImg from '../assets/BannerImg.png'
import jason from '../assets/jason.jpg'
import './Banner.css'


const Banner = ({author= "", Autname=""}) => {
  return (
    <div className='banner'>

<div className="banImg">
<img src={BannerImg} alt="Banner"  />
</div>
<div className="banText">
    <div className="badge">
<h3>Technology</h3>
</div>
<div className="impact">
<h1>The Impact of Technology on the Workspace:How Technology Is Changing.</h1>
</div>
<div className="shortInfo">
<img className='jason' src={author} alt="Jason" />
<p>{Autname}</p>
<p>August 20, 2022</p>
</div>
</div>

    </div>
  )
}

export default Banner