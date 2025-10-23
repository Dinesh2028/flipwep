import React, { useState } from 'react';

const Navbar = ({ setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsOpen(false);
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <h2 onClick={() => handleNavClick('home')} style={{ cursor: 'pointer' }}>SmartQuery</h2>
        </div>
        <div style={{ ...styles.menu, ...(isOpen ? styles.menuOpen : {}) }}>
          <a style={styles.link} onClick={() => handleNavClick('home')}>Home</a>
          <a style={styles.link} onClick={() => handleNavClick('about')}>About</a>
          <a style={styles.link} onClick={() => handleNavClick('login')}>Login</a>
          <a style={styles.link} onClick={() => handleNavClick('register')}>Register</a>
          <a style={styles.link} onClick={() => handleNavClick('contact')}>Contact</a>
        </div>
        <div style={styles.hamburger} onClick={toggleMenu}>
          <span style={{ ...styles.bar, ...(isOpen ? styles.barOpen1 : {}) }}></span>
          <span style={{ ...styles.bar, ...(isOpen ? styles.barOpen2 : {}) }}></span>
          <span style={{ ...styles.bar, ...(isOpen ? styles.barOpen3 : {}) }}></span>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    padding: '0.125rem 0',
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    animation: 'slideDown 1s ease-out, glow 2s ease-in-out infinite alternate',
    transition: 'all 0.3s ease',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 1rem',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  menu: {
    display: 'flex',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    transition: 'transform 0.3s ease-in-out',
  },
  menuOpen: {
    transform: 'translateX(0)',
  },
  link: {
    margin: '0 1rem',
    textDecoration: 'none',
    color: '#fff',
    fontSize: '1rem',
    transition: 'color 0.3s ease, transform 0.3s ease',
    padding: '0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    cursor: 'pointer',
  },
  bar: {
    width: '25px',
    height: '3px',
    backgroundColor: '#fff',
    margin: '3px 0',
    transition: 'all 0.3s ease',
  },
  barOpen1: {
    transform: 'rotate(-45deg) translate(-5px, 6px)',
  },
  barOpen2: {
    opacity: 0,
  },
  barOpen3: {
    transform: 'rotate(45deg) translate(-5px, -6px)',
  },
};

// Media queries using CSS-in-JS (for simplicity, using inline styles; in production, use CSS modules or styled-components)
const mediaQuery = `@media (max-width: 768px) {
  .navbar .menu {
    position: fixed;
    top: 60px;
    left: 0;
    width: 100%;
    height: calc(100vh - 60px);
    background-color: #333;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transform: translateX(-100%);
  }
  .navbar .menu.open {
    transform: translateX(0);
  }
  .navbar .hamburger {
    display: flex;
  }
  .navbar .menu a {
    margin: 1rem 0;
    font-size: 1.2rem;
  }
}`;

// Inject media query and keyframes (in a real app, use a CSS file)
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    ${mediaQuery}
    @keyframes slideDown {
      from {
        transform: translateY(-100%);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    @keyframes glow {
      from {
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
      }
      to {
        box-shadow: 0 4px 8px rgba(102, 126, 234, 0.5);
      }
    }
    .navbar:hover {
      background: linear-gradient(135deg, #764ba2 0%, #667eea 100%) !important;
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.3);
    }
    .navbar a:hover {
      color: #ffd700 !important;
      transform: scale(1.1);
    }
  `;
  document.head.appendChild(style);
}

export default Navbar;


