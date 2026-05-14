import axios from 'axios';
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';

const MpesaPayment = () => {
  // declairing stae variables
  const{product} = useLocation().state|| {};
  const [phone,setPhone] =useState("")
  // status messages
  const[Loading,setLoading] =useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  // image url
  const img_url="https://georgefungo.alwaysdata.net/api/static/images/"
  // function to make payment
  const handlesubmit= async(e)=>{
    e.preventDefault()
    setLoading("Please wait as we process the transaction...")
    try{
      // retrieve user details
      const formData=new formData();
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)
      // adding base url to make request
      const response = await axios .post("https://georgefungo.alwaysdata.net/api/mpesa_payment",formData)
      setSuccess(response.data.message)
      setLoading("")
    }catch(error){
      setError(Error.message)
    }
  }
  return (
    <div className='row justify-content-center mt-2'>
      <h3>LIPA NA MPESA</h3>
      {phone}
      {success}
      {Error}
      {/* mpesa paymen body*/}
      <div className='col-md-6 card shadow mb-2 p-4'>
        <img src={img_url+product.product_photo} alt={product.product_photo} />
        <div>
          <h5>Product name:{product.product_name}</h5>
          <p>Product cost:{product.product_cost}</p>
         <form 
  className='formheader p-4'
  onSubmit={handlesubmit}
  style={{ backgroundColor: "#f8f9fa", borderRadius: "10px" }}
>
            <input 
            type="tel"
            placeholder='Enter phone number'
            className='form-control'
            onChange={(e)=> setPhone(e.target.value)}/><br></br>
            <button className='btn btn-dark m-2'>make payment</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default MpesaPayment