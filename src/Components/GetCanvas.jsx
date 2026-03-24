import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const GetCanvas = () => {
  // declaring state varibales
  const[products, setProducts] = useState([]);
  const[Loading,setLoading]= useState("");
  const[Error,setError]= useState("")

  // image url
  const img_url="https://georgefungo.alwaysdata.net/api/static/images/"
  // navigtion
  const navigete=useNavigate()
  // function to get products from database
const getproducts= async()=>{
  setLoading("please wait we are retrieving the products")
  try {
    const response= await axios.get("https://georgefungo.alwaysdata.net/api/get_product_details")
    setProducts(response.data)
    setLoading("")
  }catch (Error){
    setError(Error.message)
}
}

useEffect(()=>{
  getproducts()
},[]);

   return (
    <div className='row'>
      <h3 >Available canvases</h3>
      {/* binding variables*/}
   
      {Loading}
      {Error}

     
      {/* canvas card design */}
      {products.map((product)=>(
      <div className='col-md-3 justify-content-center mb-4'>
        <div className='card shadow card-margin'>
        <img src={img_url+product.product_photo} alt={product.product_photo}/>
         
        {/* canvas details */}
        <div className='card-body'>
          <h5 className='mt-2'>{product.product_name}</h5>
          <p className='text-muted'>{product.product_description}</p>
          <b className='text-warning'>{product.product_cost}</b><br/>
          <button 
          className='btn btn-dark mt-2 w-100'
          onClick={()=>navigete("/makepayment",{state:{product}})}>Purchase now</button>
        </div>

        </div>
      </div>
      ))}
    </div>
  )
}


export default GetCanvas