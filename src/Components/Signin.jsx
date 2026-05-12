import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
  // declairing state variables
  const[Email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  // status messages
  const [loading,setLoading] = useState("")
  const [success,setSuccess] = useState("")
  const[Error,setError] = useState("")
  // navigation
  const navigate = useNavigate();
  {/* function to signin*/}
  const handleSignin = async(e) =>{
    e.preventDefault()
    setLoading("please wait...")
    try{
      // fetching user details
      const formData = new FormData()
      formData.append("email",Email)
      formData.append("password",password)
      //adding url
      const response = await axios.post("https://georgefungo.alwaysdata.net/api/signin", formData);
      if (response.data.user){
        setSuccess(response.data.message)
        // saving user in local storage
        localStorage.setItem("user",JSON.stringify(response.data.user))
        window.location.href='/'
        setLoading("")
      }else{
        setError(Error.message)
      }
    }catch (error){
      setError(Error.message)

    }
    }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow ms-2 p-4'> 
        <h1>Signin</h1>
         {/* binding variables */}
       
        {success}
        {loading}
        {Error}
        
        {/* signin form*/}
        <form action="" onSubmit={handleSignin}>
          <input type="email" placeholder='Enter Email' className='form-control btn btn-success' onChange={(e=>setEmail(e.target.value))}/><br /><br />
          <input type='password' placeholder='Enter password' className='form-control btn btn-success'onChange={(e=>setPassword(e.target.value))}/><br /><br/>
          <input type="submit" value="signin" className='btn btn-outline-success w-70'/><br />
          {/* incase if you dont have an account*/}
          <Link to ='/signin'>Dont have an account? signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin
