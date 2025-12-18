import React from 'react'
import './Index.css'
import { Formik } from 'formik';
import * as Yup from 'yup';
import loginimg from '../../assets/loginimg.png'
import { Link } from 'react-router-dom';

import  LoginForm from '../LoginPage/Index.jsx';


const validationSchema = Yup.object().shape({
    first_name: Yup.string().required('First Name is Required').min(2, 'First Name must be at least 2 characters').max(50, 'First Name must be less than 50 characters').matches(/^[aA-zZ\s]+$/, 'Only alphabets are allowed for this field '),
    last_name: Yup.string().required('Last Name is Required').min(2, 'Last Name must be at least 2 characters').max(50, 'Last Name must be less than 50 characters').matches(/^[aA-zZ\s]+$/, 'Only alphabets are allowed for this field '),
    email: Yup.string().email('Invalid email').required('Email is Required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is Required'),
    age:Yup.number().required().positive().integer(),
});
const Register = () => {
  return (
    <div className='Register'>
<h1>Join  The Blog Community</h1>
<div className="RegisterForm">
    <img src={loginimg} alt="Register-Now" />
    <div className="fields">
<Formik
                initialValues={{ first_name: '', email: '', password: '', confirmPassword:'' }}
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
                                type="text"
                                name="first_name"
                                placeholder='Enter Name'
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.first_name}
                                className='form-control fomr_input'
                            />
                            <p className='form_error' >
                                {errors.first_name && touched.first_name && errors.first_name}
                            </p>

                        </div>
                 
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
                            <p className='form_error' >
                                {errors.password && touched.password && errors.password}
                            </p>
                        </div>
                               <div className="">
                            <input
                                type="password"
                                name="confirmPassword"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder='Confirm Password'
                                className='form-control form_input'
                                value={values.confirmPasswordpassword}
                            />
                            <p className='form_error' >
                                {errors.confirmPassword && touched.confirmPassword && errors.confirmPassword}
                            </p>
                        </div>
   
                        <button type="submit" disabled={isSubmitting}>
                            Sign Up
                        </button>
                        
                    </form>
                
             )}
            </Formik>
            </div>
            </div>
            <div className="loginLink">
             <Link to ='/login'> Already have an account? Login</Link>
             </div>
    </div>
  )
}

export default Register