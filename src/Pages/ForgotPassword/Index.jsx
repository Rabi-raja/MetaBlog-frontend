import React from 'react'
import forgotPass from '../../assets/forgotPass.png'
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Link } from 'react-router-dom';
import './Index.css'
import { FaAngleLeft } from "react-icons/fa";

const validationSchema = Yup.object().shape({
    
    email: Yup.string().email('Invalid email').required('Email is Required'),
});
const ForgotPassword = () => {
  return (
    <div className="password">
    <div className='forgotPas'>
<img src={forgotPass} alt="Forgot Password" />
<h1>Forgot Password?</h1>
<p>Enter your email and we will send you the link to reset your password.</p>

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
   <button type="submit" disabled={isSubmitting}> Submit </button>
                        </form>
                                        
                                     )}
                                    </Formik>
                                     <div className="loginLink">
                                                 <Link to ='/login'> <span><FaAngleLeft /></span> Back to Login</Link>
                                                 </div>
       </div>  
         </div>  
  )
}

export default ForgotPassword