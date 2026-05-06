import axios from 'axios'
import React,{useState} from 'react'

const Addproduct = () => {
  // declare the states here 
  const[product_name,setProductName] = useState("")
  const[product_description,setProductDescription] = useState("")
  const[product_cost,setProductCost] = useState("")
  const[product_photo,setProductPhoto] = useState("")

   // define 3 states for posting data 
    const[Loading,setLoading] = useState("")
    const[Success,setSuccess] = useState("")
    const[error,setError] = useState("")

    // function to handle submit 
    const handlesubmit = async (e)=>{
      e.preventDefault()
      setLoading("please wait...")
      // create digital envelope 
      const formdata=new FormData()
      formdata.append ("product_name",product_name)
      formdata.append ("product_description",product_description)
      formdata.append ("product_cost",product_cost)
      formdata.append ("product_photo",product_photo)

      try {
    const response = await axios.post("https://kenmbuni.alwaysdata.net/api/addproducts" ,formdata )
    // updatesetSuccess 
    setSuccess(response.data.message)
    // update setLoading 
    setLoading("")
  } catch (error) {
  setError(error.message)
  setLoading("")
  }
    }

  return (
    <div style={styles.container}>
      <div style={styles.formWrapper}>
      <h1 style={styles.title}>🌱 Add New Product</h1>
      {/* binding the states  */}
       {Loading && <div style={styles.loading}>{Loading}</div>}
        {Success && <div style={styles.success}>✅ {Success}</div>}
        {error && <div style={styles.error}>❌ {error}</div>}

      <form action="" onSubmit={handlesubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label htmlFor="">Product Name</label>
          <input type="text" className='form-control' onChange={(e)=> setProductName(e.target.value)} placeholder='Enter product name' /> 
        </div>
        <div style={styles.inputGroup}>
          <label htmlFor="">Description</label>
          <textarea className='form-control' style={styles.textarea} onChange={(e)=> setProductDescription(e.target.value)} placeholder='Enter product description' rows="4"></textarea> 
        </div>
        <div style={styles.inputGroup}>
          <label htmlFor="">Cost (KSH)</label>
          <input type="number" className='form-control' onChange={(e)=> setProductCost(e.target.value)} placeholder='Enter product price' /> 
        </div>
        <div style={styles.inputGroup}>
          <label htmlFor="">Product Photo</label>
          <input type="file" accept='image/*' className='form-control' onChange={(e)=> setProductPhoto(e.target.files[0])} /> 
        </div>
        <button className='btn btn-primary' type='submit' style={styles.submitBtn}>✨ Add Product</button> 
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
  formWrapper: {
    background: 'white',
    borderRadius: '15px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
    padding: '40px',
    width: '100%',
    maxWidth: '600px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#667eea',
    marginBottom: '30px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  textarea: {
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  loading: {
    padding: '12px',
    marginBottom: '20px',
    background: 'rgba(102, 126, 234, 0.1)',
    color: '#667eea',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
  success: {
    padding: '12px',
    marginBottom: '20px',
    background: 'rgba(17, 153, 142, 0.1)',
    color: '#11998e',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '600',
  },
  error: {
    padding: '12px',
    marginBottom: '20px',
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

export default Addproduct