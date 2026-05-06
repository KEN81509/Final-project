import React from 'react'

const Footer = () => {
  return (
    <footer style={styles.footer}>
        <section style={styles.footerContent}>
            {/* Child 1 - About Us */}
            <div style={styles.column}>
                <h2 style={styles.columnTitle}>🌿 About Us</h2>
                <p style={styles.columnText}>We offer premium garden produce, fresh vegetables, fruits, and organic products directly from local farms to your doorstep.</p>
            </div>
            {/* Child 2 - Contact Us */}
            <div style={styles.column}>
                <h2 style={styles.columnTitle}>📧 Contact Us</h2>
                <form style={styles.contactForm}>
                    <fieldset style={styles.fieldset}>
                        <input type="email" className="form-control" placeholder="Enter your email" style={styles.input}/><br/>
                        <textarea className="form-control" placeholder="Leave a comment" style={{...styles.input, minHeight: '100px'}}></textarea><br/>
                        <button type="submit" className="btn btn-primary" style={styles.submitBtn}>📨 Send Message</button>
                    </fieldset>
                </form>
            </div>
            {/* Child 3 - Stay Connected */}
            <div style={styles.column}>
                <h2 style={styles.columnTitle}>🔗 Stay Connected</h2>
                <div style={styles.socialLinks}>
                    <a href="#" style={styles.socialLink}>
                        <span style={styles.socialIcon}>📱 Facebook</span>
                        <p style={styles.socialText}>SokoGarden</p>
                    </a>
                    <a href="#" style={styles.socialLink}>
                        <span style={styles.socialIcon}>📸 Instagram</span>
                        <p style={styles.socialText}>@sokogarden</p>
                    </a>
                    <a href="#" style={styles.socialLink}>
                        <span style={styles.socialIcon}>𝕏 Twitter</span>
                        <p style={styles.socialText}>@SokoGarden</p>
                    </a>
                </div>
                <p style={styles.socialDescription}>Follow us on social media for updates and exclusive offers!</p>
            </div>
        </section>
        <div style={styles.copyright}>
            <p>Developed with ❤️ by Munga.K | © 2026 SokoGarden</p>
        </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    marginTop: '50px',
    borderTop: '4px solid #f5576c',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '40px',
    padding: '40px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  columnTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '10px',
    borderBottom: '2px solid rgba(255, 255, 255, 0.3)',
    paddingBottom: '10px',
  },
  columnText: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  contactForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  fieldset: {
    border: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '10px 12px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '0.95rem',
  },
  submitBtn: {
    background: '#f5576c',
    border: 'none',
    fontWeight: '600',
    padding: '10px 20px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  },
  socialLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: 'white',
    transition: 'all 0.3s ease',
    padding: '8px 0',
  },
  socialIcon: {
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  socialText: {
    margin: 0,
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  socialDescription: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: '10px',
  },
  copyright: {
    textAlign: 'center',
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    fontSize: '0.9rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  },
}

// export default Footer

//     </div>
//   )
// }

export default Footer