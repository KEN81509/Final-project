
import axios from 'axios'
import React,{useState,useEffect,useMemo} from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel';


const Getproduct = ({ cartItems, setCartItems }) => {

const[ sortOption,setSortOption]=useState("default");
const[ searchTerm,setSearchTerm]=useState("");

    // declare our states for retrieving data 
    const[loading,setLoading]=useState("")
    const[products,setProducts]=useState([])
    const[error,setError]=useState("")
    const[cartMessage,setCartMessage]=useState("")

    const handleAddToCart = (product) => {
      setCartItems((prevCart) => {
        const existingItem = prevCart.find((item) => item.id === product.id)
        if (existingItem) {
          return prevCart.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        }
        return [...prevCart, { ...product, quantity: 1 }]
      })
      setCartMessage(`${product.product_name} added to cart!`)
      setTimeout(() => setCartMessage(""), 2500)
    }

    // function to get products 
   const getproducts = async ()=>{
    setLoading("Please wait...")
    try {
        const response=await axios.get ("http://kenmbuni.alwaysdata.net/api/getproducts")
        setProducts(response.data)
        setLoading("")
    } catch (error) {
        setError("Something went wrong")
        setLoading("")
    }
   }
//    call the function 
useEffect(()=>{
   getproducts()
},[])

// Filter and sort products
const filteredAndSortedProducts = useMemo(() => {
  let filtered = products.filter(product =>
    product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.product_description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort based on selected option
  switch(sortOption) {
    case 'name-asc':
      filtered.sort((a, b) => a.product_name.localeCompare(b.product_name));
      break;
    case 'name-desc':
      filtered.sort((a, b) => b.product_name.localeCompare(a.product_name));
      break;
    case 'price-asc':
      filtered.sort((a, b) => a.product_cost - b.product_cost);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.product_cost - a.product_cost);
      break;
    default:
      break;
  }

  return filtered;
}, [products, searchTerm, sortOption]);

console.log(products);
const imagepath ="http://kenmbuni.alwaysdata.net/static/images/"
return(
    
   <div className='product-container'>
    <Carousel />
   <h1 className='product-title'>🌿 Available Products</h1>

   <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '15px'}}>
     <div style={{fontSize: '1rem', color: '#333'}}>
       <strong>Cart:</strong> {cartItems.reduce((sum, item) => sum + item.quantity, 0)} item{cartItems.reduce((sum, item) => sum + item.quantity, 0) === 1 ? '' : 's'}
     </div>
     {cartMessage && (
       <div style={{padding: '10px 14px', background: '#e6ffed', border: '1px solid #28a745', borderRadius: '8px', color: '#106f27'}}>
         {cartMessage}
       </div>
     )}
   </div>

   {/* Search and Sort Controls */}
   <div style={{marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
     <div style={{flex: 1, minWidth: '250px'}}>
       <input
         type="text"
         placeholder="🔍 Search products by name or description..."
         value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)}
         style={{
           width: '100%',
           padding: '10px 15px',
           borderRadius: '5px',
           border: '1px solid #ddd',
           fontSize: '14px',
           boxSizing: 'border-box'
         }}
       />
     </div>
     
     <div>
       <select
         value={sortOption}
         onChange={(e) => setSortOption(e.target.value)}
         style={{
           padding: '10px 15px',
           borderRadius: '5px',
           border: '1px solid #ddd',
           fontSize: '14px',
           cursor: 'pointer',
           minWidth: '200px'
         }}
       >
         <option value="default">Sort By</option>
         <option value="name-asc">📝 Name (A-Z)</option>
         <option value="name-desc">📝 Name (Z-A)</option>
         <option value="price-asc">💰 Price (Low to High)</option>
         <option value="price-desc">💰 Price (High to Low)</option>
       </select>
     </div>
   </div>

   {/* bind the states  */}
   {loading && <h2 className='loading-message'>⏳ {loading}</h2>}
   {error && <h2 className='error-message'>❌ {error}</h2>}
   
   {/* Show results count */}
   {filteredAndSortedProducts.length > 0 && (
     <p style={{textAlign: 'center', color: '#666', marginBottom: '20px'}}>
       Showing {filteredAndSortedProducts.length} of {products.length} products
     </p>
   )}
   
   {/* Show no results message */}
   {filteredAndSortedProducts.length === 0 && products.length > 0 && (
     <h2 style={{textAlign: 'center', color: '#999'}}>❌ No products found matching your search</h2>
   )}
   
   {/* map the products  */}
   <div className='product-grid'>
   {filteredAndSortedProducts.map(singleproduct=>( 
    <div key={singleproduct.id} className="product-card">
           <img src={ imagepath + singleproduct.product_photo} alt={singleproduct.product_name} />
           <div className="card-body">
            <h2>{singleproduct.product_name}</h2>
            <p>{singleproduct.product_description || "Premium quality product"}</p>
            <div className='product-price'>Ksh {singleproduct.product_cost}</div>
            <button className='btn btn-add-cart' onClick={() => handleAddToCart(singleproduct)}>🛒 Add to Cart</button>
            <button className='btn btn-get-now'>⚡ Get Now</button>
           </div>
    </div>
   ))}
   </div>
   </div>
)
}   

export default Getproduct