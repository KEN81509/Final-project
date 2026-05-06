import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import  {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesapayment from './components/Mpesapayment';
import Cart from './components/Cart';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import { useState } from 'react';

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
      <h1>🌿 Welcome to SokoGarden</h1>
      <p style={{fontSize: '0.9rem', marginTop: '10px', opacity: 0.9}}>Your premium garden produce marketplace</p>
      </header>
      <nav>
        <Link to ="/"  className='btn  btn-warning m-1'>🏠 Home</Link>
        <Link to ="/cart" className='btn btn-info m-1'>🛒 Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</Link>
        <Link to ="/chatbot" className='btn btn-primary m-1'>💬 Chatbot</Link>
        <Link to ="/signup" className='btn btn-success m-1'>📝 Signup</Link> 
        <Link to ="/signin" className='btn btn-danger m-1'>🔐 Signin</Link> 
        <Link to ="/Addproduct" className='btn btn-secondary m-1'>➕ Add Product</Link>
      </nav>
      <Routes>
          <Route path="/" element={<Getproduct cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/signin" element={<Signin/>} />
          <Route path="/addproduct" element={<Addproduct/>} />
          <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
          <Route path="/makepayment" element={<Mpesapayment/>} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>
        <Footer />
        <Chatbot />
    </div>
    </BrowserRouter>
  );
}

export default App;
