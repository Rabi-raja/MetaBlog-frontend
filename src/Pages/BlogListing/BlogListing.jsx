import React from 'react'
import './BlogListing.css'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Posts from '../../components/Posts'
import Home from '../Homepage/Home'
import unknown from '../../assets/unknown.png'

export default function BlogListing  ( {BannerComponent}) 

{
  return (
    <div className='blogListing'>

  <Home bannerauthor={unknown} bannerName="Tracey Wilson"/>
    </div>

  )
}

