import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
const Mpesapayment = () => {
  const { cartItems } = useLocation().state || {}
  const imagepath = "http://kenmbuni.alwaysdata.net/static/images/"
  // declare the state 
  const [phone, setPhone] = useState("")
  // 3  states for posting data 
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const totalCost = cartItems ? cartItems.reduce((sum, item) => sum + item.product_cost * item.quantity, 0) : 0

  // function to make payment 
  const handlesubmit=async(e)=>{
    e.preventDefault()
    setLoading("please wait...")
    //create a digital envelope
    const formdata =new FormData()
    
    formdata.append("phone",phone)
    formdata.append("amount",totalCost)
    try {
      const response=await axios.post("http://kenmbuni.alwaysdata.net/api/mpesa_payment",formdata)
      // update success 
      setSuccess(response.data.message)
      //update loading
      setLoading("")
    } catch (error) {
     setError(error.message) 
     setLoading("")
    }
  }

  if (!cartItems || cartItems.length === 0) {
    return <div>No items to pay for</div>
  }

  return (

    <div style={styles.container}>
      <div style={styles.paymentCard}>
      <h1 style={styles.title}>💳 Lipa na Mpesa</h1>
        {/* Display cart items */}
        <div style={{ marginBottom: '20px' }}>
          <h3>Items in Cart:</h3>
          {cartItems.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <img src={imagepath + item.product_photo} alt={item.product_name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px', marginRight: '10px' }} />
              <div>
                <p>{item.product_name} x {item.quantity}</p>
                <p>Ksh {item.product_cost * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.price}>Total: Ksh {totalCost}</div>
        <form action="" onSubmit={handlesubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label>Phone Number</label>
            <input type="tel" className='form-control' placeholder='254xxxxxxxxx' onChange={(e) => setPhone(e.target.value)} /> 
          </div>
          {/* bind the states  */}
          {loading && <div style={styles.loading}>{loading}</div>}
          {success && <div style={styles.success}>✅ {success}</div>}
          {error && <div style={styles.error}>❌ {error}</div>}
          <button className='btn btn-primary' style={styles.submitBtn} type="submit">💰 Make Payment</button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 200px)',
    padding: '20px',
  },
  paymentCard: {
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '500px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#667eea',
    marginBottom: '20px',
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginBottom: '20px',
  },
  productName: {
    color: '#667eea',
    marginBottom: '10px',
  },
  description: {
    color: '#666',
    marginBottom: '15px',
    lineHeight: '1.5',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#764ba2',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  loading: {
    padding: '12px',
    background: 'rgba(102, 126, 234, 0.1)',
    color: '#667eea',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
  success: {
    padding: '12px',
    background: 'rgba(17, 153, 142, 0.1)',
    color: '#11998e',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
  error: {
    padding: '12px',
    background: 'rgba(245, 87, 108, 0.1)',
    color: '#f5576c',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
  submitBtn: {
    width: '100%',
    marginTop: '10px',
  },
}

export default Mpesapayment