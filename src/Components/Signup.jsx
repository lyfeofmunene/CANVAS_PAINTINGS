import React from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <div className='row justify-content-center'>
    <div className='col-md-6 card shadow m-2 p-4'>
      <h1 className='btn btn-success'>Signup</h1>
      {/* sgnup form*/}
      <form className='formheader'>
        <input 
        type="text"
        placeholder='Enter username'
        className='form-control btn btn-success' /><br /><br />
        <input 
        type='email'
         placeholder='Enter email' 
         className='form-control  btn btn-success' /><br /><br />
          <input 
          type='tel'
          placeholder='Enter phone' 
          className='form-control btn btn-success'/><br /><br />
          <input type='password' 
          placeholder='Enter password' 
          className='form-control btn btn-success' /><br /><br />
          <input type='submit' value="signup"
           className='btn btn-success w-70'/><br />

           {/* incase someone has already signed in*/}
          <Link to='/signin'>Already have an account? Signin</Link>

      </form>
    </div>
    </div>
  )
}
export default Signup