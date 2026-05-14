import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ExploreCanvas = () => {
  // STATE VARIABLES
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])

  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")

  const [search, setSearch] = useState("")
  const [sortOption, setSortOption] = useState("")
  const [maxPrice, setMaxPrice] = useState("")

  const [cart, setCart] = useState([])

  // IMAGE URL
  const img_url =
    "https://georgefungo.alwaysdata.net/static/images/"

  const navigate = useNavigate()

  //  LOAD PRODUCTS
  const getproducts = async () => {
    setLoading("Please wait, retrieving products...")

    try {
      const response = await axios.get(
        "https://georgefungo.alwaysdata.net/api/get_product_details"
      )

      setProducts(response.data)
      setFilteredProducts(response.data)
      setLoading("")

    } catch (error) {
      setError(error.message)
    }
  }

  useEffect(() => {
    getproducts()
  }, [])

  //  LOAD CART FROM LOCALSTORAGE
  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || []
    setCart(savedCart)
  }, [])

  //  ADD TO CART FUNCTION
  const addToCart = (product) => {
    let existingCart =
      JSON.parse(localStorage.getItem("cart")) || []

    const index = existingCart.findIndex(
      (item) =>
        item.product_id === product.product_id
    )

    if (index !== -1) {
      existingCart[index].quantity += 1
    } else {
      existingCart.push({ ...product, quantity: 1 })
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    )

    setCart(existingCart)
    alert("Added product:",product)
  }

  //  FILTER + SORT
  useEffect(() => {
    let updatedProducts = [...products]

    if (search) {
      updatedProducts = updatedProducts.filter(
        (p) =>
          p.product_name
            .toLowerCase()
            .includes(search.toLowerCase())
      )
    }

    if (maxPrice) {
      updatedProducts = updatedProducts.filter(
        (p) =>
          Number(p.product_cost) <= Number(maxPrice)
      )
    }

    if (sortOption === "low-high") {
      updatedProducts.sort(
        (a, b) =>
          a.product_cost - b.product_cost
      )
    }

    if (sortOption === "high-low") {
      updatedProducts.sort(
        (a, b) =>
          b.product_cost - a.product_cost
      )
    }

    if (sortOption === "a-z") {
      updatedProducts.sort((a, b) =>
        a.product_name.localeCompare(
          b.product_name
        )
      )
    }

    setFilteredProducts(updatedProducts)
  }, [search, sortOption, maxPrice, products])

  return (
    <div className='row'>

      {/* VIEW CART BUTTON */}
      <div className="col-12 mb-3">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/cart")}
        >
          View Cart ({cart.length})
        </button>
      </div>

      <h3 className='text-light'>Available Canvases</h3>

      {/* FILTERS */}
      <div className='row mb-4'>

        <div className='col-md-4'>
          <input
            type='text'
            className='form-control'
            placeholder='Search canvas...'
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className='col-md-4'>
          <select
            className='form-control'
            value={sortOption}
            onChange={(e) =>
              setSortOption(e.target.value)
            }
          >
            <option value=''>Sort By</option>
            <option value='low-high'>
              Price: Low to High
            </option>
            <option value='high-low'>
              Price: High to Low
            </option>
            <option value='a-z'>
              Name: A - Z
            </option>
          </select>
        </div>

        <div className='col-md-4'>
          <input
            type='number'
            className='form-control'
            placeholder='Maximum Price'
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(e.target.value)
            }
          />
        </div>

      </div>

      {/* LOADING + ERROR */}
      <p>{loading}</p>
      <p className='text-danger'>{error}</p>

      {/* PRODUCTS */}
      {filteredProducts.map((product) => (

        <div
          className='col-md-3 mb-4'
          key={product.product_id}
        >
          <div className='card shadow h-100'>

            <img
              src={img_url + product.product_photo}
              alt={product.product_name}
              className='card-img-top'
            />

            <div className='card-body'>

              <h5>{product.product_name}</h5>

              <p className='text-muted'>
                {product.product_description}
              </p>

              <b className='text-warning'>
                Ksh {product.product_cost}
              </b>

              <button
                className='btn btn-success mt-2 w-100'
                onClick={() =>
                  addToCart(product)
                }
              >
                Add to Cart
              </button>

              <button
                className='btn btn-dark mt-2 w-100'
                onClick={() =>
                  navigate("/makepayment", {
                    state: { product }
                  })
                }
              >
                Purchase Now
              </button>

            </div>

          </div>
        </div>

      ))}

    </div>
  )
}

export default ExploreCanvas