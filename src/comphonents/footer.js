import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h3 style={styles.heading}>SmartQuery</h3>
          <p style={styles.text}>Your intelligent query assistant for smarter searches.</p>
        </div>
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Quick Links</h4>
          <ul style={styles.list}>
            <li><a href="#home" style={styles.link}>Home</a></li>
            <li><a href="#about" style={styles.link}>About</a></li>
            <li><a href="#services" style={styles.link}>Services</a></li>
            <li><a href="#contact" style={styles.link}>Contact</a></li>
          </ul>
        </div>
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Follow Us</h4>
          <div style={styles.socialIcons}>
            <a href="#" style={styles.socialLink} title="Facebook">[FB]</a>
            <a href="#" style={styles.socialLink} title="Twitter">[TW]</a>
            <a href="#" style={styles.socialLink} title="LinkedIn">[LI]</a>
            <a href="#" style={styles.socialLink} title="Instagram">[IG]</a>
          </div>
        </div>
        <div style={styles.section}>
          <p style={styles.copyright}>&copy; 2023 SmartQuery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#333',
    color: '#fff',
    padding: '2rem 0 1rem',
    marginTop: 'auto',
    boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '0 1rem',
    flexWrap: 'wrap',
  },
  section: {
    flex: '1 1 200px',
    margin: '0 1rem 1rem 0',
    minWidth: '200px',
  },
  heading: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  subHeading: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
  },
  text: {
    fontSize: '0.9rem',
    lineHeight: '1.4',
    margin: 0,
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.9rem',
    display: 'block',
    marginBottom: '0.5rem',
    transition: 'color 0.3s ease',
  },
  socialIcons: {
    display: 'flex',
    gap: '1rem',
  },
  socialLink: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '1.2rem',
    transition: 'color 0.3s ease',
  },
  copyright: {
    fontSize: '0.8rem',
    margin: 0,
    textAlign: 'center',
    width: '100%',
    borderTop: '1px solid #555',
    paddingTop: '1rem',
    marginTop: '1rem',
  },
};

// Media queries for responsiveness
const mediaQuery = `
  @media (max-width: 768px) {
    .footer .container {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .footer .section {
      margin: 0 0 1.5rem 0;
      min-width: auto;
    }
    .footer .social-icons {
      justify-content: center;
    }
  }
`;

// Inject media query
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = mediaQuery;
  document.head.appendChild(style);
}

export default Footer;
