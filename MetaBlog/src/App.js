
import './App.css';
// import Layout from './components/Layout.jsx';
import BlogListing from './Pages/BlogListing/BlogListing.jsx';
import Home from './Pages/Homepage/Home.jsx'
import SinglePost from './Pages/SinglePost/SinglePost.jsx';
import Author from './Pages/AuthorPage/Author.jsx';

import {Router, Routes, Route} from 'react-router-dom'
function App() { 

  
  return (
    <div className="App">

{/* <Layout> */}
  <Routes>
    <Route path='/' exact element= {<Home />}/>
    <Route path='/single-post' exact element= {<SinglePost />}/>
    <Route path='/blog-listing' exact element= {<BlogListing />}/>   
    <Route path='/Author' exact element= {<Author />}/>   
  </Routes>
{/* </Layout> */}
    </div>
  );
}

export default App;
