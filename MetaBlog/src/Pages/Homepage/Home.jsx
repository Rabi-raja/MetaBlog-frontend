import React from 'react'
import Banner from '../../components/Banner.jsx'
import Header from '../../components/Header.jsx';
import Layout from '../../components/Layout.jsx';
import Posts from '../../components/Posts.jsx';
import posts1 from '../../assets/posts1.jpg';
import posts2 from '../../assets/posts2.jpg';
import posts3 from '../../assets/posts3.jpg';
import posts4 from '../../assets/posts4.jpg';
import posts5 from '../../assets/posts5.jpg';
import posts6 from '../../assets/posts6.jpg';
import posts7 from '../../assets/posts7.jpg';
import posts8 from '../../assets/posts8.jpg';
import posts9 from '../../assets/posts9.jpg';
import Elizabeth from '../../assets/Elizabeth.jpg';
import Eric from '../../assets/Eric.jpg';
import Ernie from '../../assets/Ernie.jpg';
import jason from '../../assets/jason.jpg';
import Tracey from '../../assets/Tracey.jpg';
import './Home.css'
import Footer from '../../components/Footer.jsx';


export default function Home ({ bannerauthor = jason, bannerName = "Jason Francisco", AuthorBanner }) {
    const BlogArray =
  [
    {id: 1, image: posts1,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Tracey, Autname:"Tracey Wilson", date: "August 20, 2022" },

     {id: 2, image: posts2,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : jason, Autname:"Jason Francisco", date: "August 20, 2022" },

       {id: 3, image: posts3,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Elizabeth, Autname:"Elizabeth Slavin", date: "August 20, 2022" },

        {id: 4, image: posts4,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Ernie, Autname:"Ernie Smith", date: "August 20, 2022" },

        {id: 5, image: posts5,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Eric, Autname:"Eric Smith", date: "August 20, 2022" },

         {id: 6, image: posts6,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Tracey, Autname:"Tracey Wilson", date: "August 20, 2022" },

         {id: 7, image: posts7,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : jason, Autname:"Jason Francisco", date: "August 20, 2022" },

         {id: 8, image: posts8,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Elizabeth, Autname:"Elizabeth Slavin", date: "August 20, 2022" },

           {id: 9, image: posts9,  badge: "Technology", contentHeading:"The Impact of Technology on the Workplace: How Technology is Changing", author : Ernie, Autname:"Ernie Smith", date: "August 20, 2022" },

   
  ]
  return (
    <div className='latestPosts'>
    


      <Layout>
      <Header />
      {AuthorBanner ? 
      (AuthorBanner) : (
    
    
      <Banner author={bannerauthor || jason} Autname={bannerName ||"Jason Francisco"} />
)}
      <div className="advertisement">

        <p>Advertisement</p>
        <h4>You can place ads</h4>
        <p>750 * 100</p>
      </div>
       <div className="heading">
        <h1>Latest Posts</h1>
    </div>
 <div className="eachBlog">
      {BlogArray && BlogArray?.map ((eachBlog) =>
(
   
<Posts key={eachBlog.id} image={eachBlog.image} badge={eachBlog.badge} contentHeading= {eachBlog.contentHeading} author= {eachBlog.author} 
Autname= {eachBlog.Autname} date= {eachBlog.date}/>



  

))}
</div>

      <button className='view'>View All Posts</button>
       <div className="advertisement">

        <p>Advertisement</p>
        <h4>You can place ads</h4>
        <p>750 * 100</p>
      </div>
      <Footer />
      </Layout>

    </div>
  )
}

