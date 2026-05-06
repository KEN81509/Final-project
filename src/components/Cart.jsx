import React from 'react'
import { useNavigate } from 'react-router-dom'

const Cart = ({ cartItems, setCartItems }) => {
  const navigate = useNavigate()

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id))
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ))
    }
  }

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const totalCost = cartItems.reduce((sum, item) => sum + item.product_cost * item.quantity, 0)

  const handleContinueShopping = () => {
    navigate('/')
  }

  const handleProceedToPayment = () => {
    navigate('/makepayment', { state: { cartItems } })
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>🛒 Your Cart is Empty</h2>
        <button onClick={handleContinueShopping} style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>🛒 Your Shopping Cart</h1>

      {cartItems.map(item => (
        <div key={item.id} style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '15px', background: '#f9f9f9' }}>
          <img src={`http://kenmbuni.alwaysdata.net/static/images/${item.product_photo}`} alt={item.product_name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px', marginRight: '15px' }} />
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 5px 0' }}>{item.product_name}</h3>
            <p style={{ margin: '0 0 10px 0', color: '#666' }}>{item.product_description}</p>
            <p style={{ margin: '0', fontWeight: 'bold' }}>Ksh {item.product_cost} each</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} style={{ padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} style={{ padding: '5px 10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>+</button>
            <button onClick={() => handleRemoveItem(item.id)} style={{ padding: '5px 10px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>Remove</button>
          </div>
        </div>
      ))}

      <div style={{ textAlign: 'right', marginTop: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
        Total: Ksh {totalCost}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
        <button onClick={handleContinueShopping} style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Continue Shopping
        </button>
        <button onClick={handleProceedToPayment} style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Proceed to Payment
        </button>
      </div>
    </div>
  )
}

export default Cart