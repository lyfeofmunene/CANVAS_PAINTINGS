import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const ViewCart = () => {
  const [cart, setCart] = useState([])
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const navigate = useNavigate()

  const img_url =
    "https://georgefungo.alwaysdata.net/static/images/"

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || []
    setCart(savedCart)
  }, [])

  // REMOVE ITEM
  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => item.product_id !== id
    )

    localStorage.setItem("cart", JSON.stringify(updatedCart))
    setCart(updatedCart)
  }

  // INCREASE QTY
  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.product_id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )

    localStorage.setItem("cart", JSON.stringify(updatedCart))
    setCart(updatedCart)
  }

  // DECREASE QTY
  const decreaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.product_id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )

    localStorage.setItem("cart", JSON.stringify(updatedCart))
    setCart(updatedCart)
  }

  // TOTAL
  const total = cart.reduce(
    (sum, item) =>
      sum + item.product_cost * item.quantity,
    0
  )

  // ✅ MPESA MULTI PAYMENT
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!phone) {
      setError("Please enter phone number")
      return
    }

    setLoading("Processing payment...")
    setError("")
    setSuccess("")

    try {
      const formData = new FormData()
      formData.append("phone", phone)
      formData.append("amount", total)

      const response = await axios.post(
        "https://georgefungo.alwaysdata.net/api/mpesa_payment",
        formData
      )

      setSuccess(response.data.message)
      setLoading("")

      // ✅ CLEAR CART AFTER PAYMENT
      localStorage.removeItem("cart")
      setCart([])

    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3 text-white">Shopping Cart</h3>

      <button
        className="btn btn-outline-success btn-sm mb-3"
        onClick={() => navigate(-1)}
      >
        ← Continue Shopping
      </button>

      {/* ALERTS */}
      <p className="text-danger">{error}</p>
      <p className="text-success">{success}</p>
      <p>{loading}</p>

      {cart.length === 0 ? (
        <div className="alert alert-info">
          Your cart is empty
        </div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">

              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.product_id}>

                    <td>
                      <img
                        src={img_url + item.product_photo}
                        alt={item.product_name}
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "cover"
                        }}
                      />
                    </td>

                    <td>{item.product_name}</td>

                    <td>Ksh {item.product_cost}</td>

                    <td>
                      <button
                        onClick={() => decreaseQty(item.product_id)}
                        className="btn btn-sm btn-outline-secondary"
                      >-</button>

                      <span className="mx-2">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.product_id)}
                        className="btn btn-sm btn-outline-secondary"
                      >+</button>
                    </td>

                    <td>
                      {item.product_cost * item.quantity}
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() =>
                          removeItem(item.product_id)
                        }
                      >
                        Remove
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/* TOTAL */}
          <div className="d-flex justify-content-end">
            <h5>
              Total: <span className="text-success">
                Ksh {total}
              </span>
            </h5>
          </div>

          {/* ✅ PAYMENT FORM */}
          <form
            onSubmit={handleSubmit}
            className="mt-4"
          >
            <div className="row justify-content-end">
              <div className="col-md-4">

                <input
                  type="text"
                  placeholder="Enter phone (07XXXXXXXX)"
                  className="form-control mb-2"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                />

                <button className="btn btn-success w-100">
                  Pay Ksh {total}
                </button>

              </div>
            </div>
          </form>
        </>
      )}
    </div>
  )
}

export default ViewCart