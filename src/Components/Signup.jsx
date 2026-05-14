import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")

  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault() // 🚨 THIS stops the blinking

    setLoading("Please wait...")
    setError("")
    setSuccess("")

    try {
      const response = await axios.post(
        "https://georgefungo.alwaysdata.net/api/signup",
        {
          username,
          email,
          phone,
          password
        }
      )

      if (response.data.message) {
        setSuccess(response.data.message)

        // redirect after success
        setTimeout(() => {
          navigate("/signin")
        }, 2000)
      }

    } catch (error) {
      console.log(error)

      if (error.response) {
        setError(error.response.data?.message || "Server error")
      } else {
        setError("Something went wrong")
      }
    } finally {
      setLoading("")
    }
  }

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4'>
        <h1 className='color-green'>Signup</h1>

        {/* messages */}
        {loading && <p className='text-warning'>{loading}</p>}
        {error && <p className='text-danger'>{error}</p>}
        {success && <p className='text-success'>{success}</p>}

      <form 
  className='formheader p-4'
  onSubmit={handleSignup}
  style={{ backgroundColor: "#026d0bff", borderRadius: "10px" }}
>
          <input 
            type="text"
            placeholder='Enter username'
            className='form-control bgcolor-green'
            onChange={(e) => setUsername(e.target.value)}
          /><br />

          <input 
            type='email'
            placeholder='Enter email'
            className='form-control'
            onChange={(e) => setEmail(e.target.value)}
          /><br />

          <input 
            type='tel'
            placeholder='Enter phone'
            className='form-control'
            onChange={(e) => setPhone(e.target.value)}
          /><br />

          <input 
            type='password'
            placeholder='Enter password'
            className='form-control'
            onChange={(e) => setPassword(e.target.value)}
          /><br />

          <input 
            type='submit'
            value="Signup"
            className='btn btn-success w-10'
          /><br /><br />

          <Link to='/signin'>Already have an account? Signin</Link>
        </form>
      </div>
    </div>
  )
}

export default Signup