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
    }catch (error) {
  console.log("FULL ERROR:", error)

  if (error.response) {
    // Server responded (like 500)
    setError(error.response.data?.message || "Server error")
  } else if (error.request) {
    // No response
    setError("No response from server")
  } else {
    // Other errors
    setError(error.message)
  }

  setLoading("")
}
  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow ms-2 p-4'> 
        <h1>Signin</h1>
         {/* binding variables */}
       
       {Error && <p className="text-danger">{Error}</p>}
        {success && <p className="text-success">{success}</p>}
        {loading && <p className="text-warning">{loading}</p>}
        {/* signin form*/}
       <form 
  className='formheader p-4'
  onSubmit={handleSignin}
  style={{ backgroundColor: "#066330ff", borderRadius: "10px" }}
>
          <input type="email" placeholder='Enter Email' className='form-control' onChange={(e=>setEmail(e.target.value))}/><br /><br />
          <input type='password' placeholder='Enter password' className='form-control'onChange={(e=>setPassword(e.target.value))}/><br /><br/>
          <input type="submit" value="signin" className='btn btn-outline-danger w-70'/><br />
          {/* incase if you dont have an account*/}
          <Link to ='/signin'>Dont have an account? signup</Link>
        </form>
      </div>
    </div>
  )
}

export default Signin
