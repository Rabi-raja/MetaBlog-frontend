import React from 'react'
import './Author.css'
import BlogListing from '../BlogListing/BlogListing'
import AuthorBanner from '../../components/AuthorBanner.jsx'
import Home from '../Homepage/Home'

export default function Author () {
  return (
    <div className='Author'>


    <Home AuthorBanner={<AuthorBanner />} />
    </div>
  )
}

