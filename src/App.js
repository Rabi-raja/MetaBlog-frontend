
import './App.css';
import Layout from './components/Layout.jsx';
import BlogListing from './Pages/BlogListing/BlogListing.jsx';
import Home from './Pages/Homepage/Home.jsx'
import SinglePost from './Pages/SinglePost/SinglePost.jsx';
import Author from './Pages/AuthorPage/Author.jsx';
import Register from './Pages/RegisterPage/Index.jsx';
import {Router, Routes, Route} from 'react-router-dom'
import LoginForm from './Pages/LoginPage/Index.jsx';
import ForgotPassword from './Pages/ForgotPassword/Index.jsx';


function App() { 

  
  return (
    <div className="App">

<Layout>
  <Routes>
    <Route path='/' exact element= {<Home />}/>
    <Route path='/single-post' exact element= {<SinglePost />}/>
    <Route path='/blog' exact element= {<BlogListing />}/>   
    <Route path='/author' exact element= {<Author />}/> 
    <Route path='/login'  exact element = {<LoginForm />}  />
    <Route path='/register' exact element = {<Register />} />
    <Route path='/forgot_password' exact element = {<ForgotPassword />} />
  </Routes>
</Layout>
    </div>
  );
}

export default App;
