import axios from 'axios'
import React, {useState} from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
  // declare the states here 
  const [email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  // define 3 states for posting data 
    const[Loading,setLoading] = useState("")
    const[Success,setSuccess] = useState("")
    const[error,setError] = useState("")
    // function to signin user 
    const handlesubmit = async (e) =>{
    e.preventDefault()
    setLoading("Please wait..")

    // create a digital envelope to store user inputs 
    const formdata = new FormData()
    formdata.append("email",email)
    formdata.append("password",password)
    try {
      const response = await axios.post("http://kenmbunin.alwaysdata.net/api/signin",formdata)

      // update set success 
    setSuccess(response.data.message)
    setLoading(response.data.message)

    } catch (error) {
      
    }
    }
  
  return (
    <div style={styles.container}>
    <div style={styles.formWrapper}>
        <h1 style={styles.title}>🔐 Sign In</h1>
        {/* binding the sates  */}
        {Loading && <div style={styles.loading}>{Loading}</div>}
        {Success && <div style={styles.success}>✅ {Success}</div>}
        {error && <div style={styles.error}>❌ {error}</div>}
        <form acrtion="" onSubmit={handlesubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label>Email</label>
            <input type="email" placeholder='Enter your email' className='form-control' onChange={(e) => setEmail(e.target.value)}/> 
          </div>
          <div style={styles.inputGroup}>
            <label>Password</label>
            <input type="password" placeholder='Enter your password' className='form-control' onChange={(e) =>setPassword (e.target.value)}/> 
          </div>
          <button className='btn btn-primary' type='submit' style={styles.submitBtn}>🚀 Sign In</button> 
          <p style={styles.link}>Don't have an account? <Link to="/signup" style={styles.linkColor}>Sign up</Link></p>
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
    maxWidth: '450px',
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
  link: {
    textAlign: 'center',
    marginTop: '15px',
    color: '#666',
    fontSize: '0.95rem',
  },
  linkColor: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '600',
  },
}

export default Signin