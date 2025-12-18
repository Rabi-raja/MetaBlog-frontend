import React from 'react'
import './Posts.css'


const Posts = ({image, badge, contentHeading, author, Autname, date}) => {
  return (
    <div className='posts'>


<div className="blog">
   
    <div className="laPosts">
     <img src={image} alt="Blog" />
     <div className="mainHead"> 
     <p>{badge}</p> 
     <h3>{contentHeading}</h3> 
     </div>
     <div className="subImg">
     <img src={author} alt="" />
     <p className='name'>{Autname}</p>
     <p className='date'>{date}</p>
     </div>
    </div>

</div>

    </div>
  )
}

export default Posts