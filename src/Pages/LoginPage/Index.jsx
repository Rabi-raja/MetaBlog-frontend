import React from 'react'
import './Index.css'
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import ForgotPassword from '../ForgotPassword/Index';



const validationSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is Required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is Required'),
    checkbox : Yup.boolean(),
});
const LoginForm = () => {
  return (
    <div className=' login'>

<h1>Login Form</h1>
<div className="loginForm">
    <h1>Welcome Back!</h1>
<Formik
                initialValues={{ email: '', password: '', checkbox: false }}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                    setTimeout(() => {
                        alert(JSON.stringify(values, null, 2));
                        setSubmitting(false);
                    }, 400);
                }}
            >
                {({
                    values,
                    errors,
                    touched,
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    isSubmitting,
                    handleReset
                    /* and other goodies */
                }) => (
<form onSubmit={handleSubmit}>
                        
                        <div className="">
                            
                            <input
                                type="email"
                                name="email"
                                placeholder='Enter Email'
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.email}
                                className='form-control form_input'
                            />
                            <p className='form_error' >
                                {errors.email && touched.email && errors.email}
                            </p>
                   
                        </div>
                        <div className="">
                            
                            <input
                                type="password"
                                name="password"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder='Enter Password'
                                className='form-control form_input'
                                value={values.password}
                            />
                            <div className="forgotpass">
                                <Link to= '/forgot_password'> Forgot Password?</Link>
                            </div>
                            <p className='form_error' >
                                {errors.password && touched.password && errors.password}
                            </p>
                        </div>
     
                        <div className="">
            <div className="checkbox">              
<label htmlFor="checkbox"> Remember me</label>
                     <input type='checkbox'
                     name="checkbox" 
                     id="checkbox" 
                     onChange={handleChange}
                     onBlur={handleBlur}
                     
                     checked={values.checkbox}
                     
                     className='form-control fomr_input'
                     
                     />
                    </div>  
                      <p className='form_error' >
                                {errors.checkbox && touched.checkbox && errors.checkbox}
                            </p>
                        
</div>
                        <button type="submit" disabled={isSubmitting}>
                            Login
                        </button>
                    
                    </form>
                
             )}

           
            </Formik>
               <div className="signup">
                <Link to = '/Register'>Sign Up</Link>
             </div> 
            </div>
    </div>
  )
}

export default LoginForm;