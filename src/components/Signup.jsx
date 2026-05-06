import axios from 'axios'
import React,{useState} from 'react'
import { use } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // declare the states here 
  const[username,setUsername] = useState("")
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[phone,setPhone] = useState("")
  const[passwordStrength,setPasswordStrength] = useState("")

  // define 3 states for posting data 
  const[Loading,setLoading] = useState("")
  const[Success,setSuccess] = useState("")
  const[error,setError] = useState("")

  // Password Strength Checker Function
  const checkPasswordStrength = (pwd) => {
    if (!pwd) {
      setPasswordStrength("")
      return
    }

    let strength = 0
    let feedback = []

    // Check length
    if (pwd.length >= 8) strength++
    else feedback.push("At least 8 characters")

    if (pwd.length >= 12) strength++
    else feedback.push("At least 12 characters for strong password")

    // Check for uppercase
    if (/[A-Z]/.test(pwd)) strength++
    else feedback.push("Add uppercase letters (A-Z)")

    // Check for lowercase
    if (/[a-z]/.test(pwd)) strength++
    else feedback.push("Add lowercase letters (a-z)")

    // Check for numbers
    if (/[0-9]/.test(pwd)) strength++
    else feedback.push("Add numbers (0-9)")

    // Check for special characters
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) strength++
    else feedback.push("Add special characters (!@#$%^&*)")

    const strengthLevels = {
      0: { level: "Very Weak", color: "#dc3545", score: 0 },
      1: { level: "Weak", color: "#fd7e14", score: 1 },
      2: { level: "Fair", color: "#ffc107", score: 2 },
      3: { level: "Good", color: "#17a2b8", score: 3 },
      4: { level: "Strong", color: "#28a745", score: 4 },
      5: { level: "Very Strong", color: "#20c997", score: 5 },
      6: { level: "Excellent", color: "#6f42c1", score: 6 },
    }

    setPasswordStrength({
      ...strengthLevels[strength],
      feedback: feedback,
    })
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    checkPasswordStrength(e.target.value)
  }

  // Function to Signup user 
  const handlesubmit =async (e) => {
   e.preventDefault()
   setLoading("Please wait...")
  //  create a digital envelope to store user inputs 
  // NB: its empty and we need to append(addd/attach)
  const formdata = new FormData()
  formdata.append("username",username)
  formdata.append("email",email)
  formdata.append("password",password)
  formdata.append("phone",phone)

  try {
    const response = await axios.post("https://kenmbuni.alwaysdata.net/api/signup" ,formdata )
    // updatesetSuccess 
    setSuccess(response.data.message)
    // update setLoading 
    setLoading("")
  } catch (error) {
    
  }
  }
  return (
    <div style={styles.container}>
    <div style={styles.formWrapper}>
          <h1 style={styles.title}>🌱 Create Account</h1>
          {/*bind the states */}
          {Loading && <div style={styles.loading}>{Loading}</div>}
          {Success && <div style={styles.success}>✅ {Success}</div>}
        
          <form action=""  onSubmit={handlesubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label>Username</label>
              <input type="text" className="form-control" placeholder='Enter your username' onChange={(e) => setUsername(e.target.value)} /> 
            </div>
            <div style={styles.inputGroup}>
              <label>Email</label>
              <input type="email" className="form-control" placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} /> 
            </div>
            <div style={styles.inputGroup}>
              <label>Password</label>
              <input type="password" className="form-control" placeholder='Enter your password' onChange={handlePasswordChange} value={password} /> 
              {passwordStrength && (
                <div style={styles.strengthContainer}>
                  <div style={{...styles.strengthBar, background: passwordStrength.color}}>
                    <div style={{...styles.strengthFill, width: `${(passwordStrength.score / 6) * 100}%`, background: passwordStrength.color}}></div>
                  </div>
                  <div style={{...styles.strengthText, color: passwordStrength.color}}>
                    💪 Strength: <strong>{passwordStrength.level}</strong>
                  </div>
                  {passwordStrength.feedback.length > 0 && (
                    <div style={styles.feedbackContainer}>
                      <small style={styles.feedbackTitle}>📋 Requirements:</small>
                      <ul style={styles.feedbackList}>
                        {passwordStrength.feedback.map((item, index) => (
                          <li key={index} style={styles.feedbackItem}>✗ {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
            <div style={styles.inputGroup}>
              <label>Phone</label>
              <input type="tel" className="form-control" placeholder='Enter your phone number' onChange={(e) => setPhone(e.target.value)} /> 
            </div>
            <button type='submit' className='btn btn-primary' style={styles.submitBtn}>Create Account</button> 
            <p style={styles.link}>Already have an account? <Link to="/signin" style={styles.linkColor}>Sign in</Link></p>  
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
  strengthContainer: {
    marginTop: '10px',
    padding: '12px',
    background: 'rgba(0, 0, 0, 0.02)',
    borderRadius: '8px',
  },
  strengthBar: {
    height: '6px',
    background: '#e9ecef',
    borderRadius: '3px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  strengthFill: {
    height: '100%',
    transition: 'width 0.3s ease',
  },
  strengthText: {
    fontSize: '0.9rem',
    fontWeight: '600',
    marginBottom: '8px',
  },
  feedbackContainer: {
    marginTop: '10px',
    padding: '10px',
    background: 'rgba(0, 0, 0, 0.04)',
    borderRadius: '6px',
    borderLeft: '3px solid #667eea',
  },
  feedbackTitle: {
    display: 'block',
    color: '#495057',
    marginBottom: '6px',
    fontWeight: '600',
  },
  feedbackList: {
    margin: '0',
    paddingLeft: '20px',
    listStyle: 'none',
  },
  feedbackItem: {
    fontSize: '0.85rem',
    color: '#dc3545',
    marginBottom: '4px',
  },
}

export default Signup








