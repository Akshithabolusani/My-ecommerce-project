// import React from 'react';
// import { useSelector } from 'react-redux';
// import { Link } from 'react-router-dom'; // ✅ This line fixes the error

// const Navbar = () => {
//     const cartItems = useSelector((state) => state.cart.items);
  


//   return (
//     <div style={styles.navbar}>
//       <h2 style={styles.logo}>🛍️ MyStore</h2>
//       <div style={styles.links}>
//          <div className="d-flex gap-3">
//         <Link to="/" className="btn btn-outline-light btn-sm">home</Link>
//         <Link to="/smartphones"className="btn btn-outline-light btn-sm">Smartphones</Link>
//         <Link to="/laptops" className="btn btn-outline-light btn-sm">Laptops</Link>
//         <Link to="/fragrances" className="btn btn-outline-light btn-sm">Fragrances</Link>
//         <Link to="/groceries" className="btn btn-outline-light btn-sm">groceries</Link>
//         </div>
//          {/* <button className='btn btn-warning'> <span><i className="bi bi-cart"> ({cartItems.length})</i></span> addtocart</button> */}
//       <Link to="/cart" className="btn btn-warning"id="cart-button" ><i className="bi bi-cart"></i> Cart ({cartItems.length}) </Link>
//       <Link to="/login" className="btn btn-outline-success btn-sm">Login</Link>


//       </div>
//     </div>
//   );
// };

// const styles = {
//   navbar: {
//     backgroundColor: '#333',
//     color: '#fff',
//     padding: '10px 20px',
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   logo: {
//     margin: 0,
//   },
//   links: {
//     display: 'flex',
//     gap: '20px',
//   },
//   link: {
//     cursor: 'pointer',
//   },
// };

// export default Navbar;
// import React, { useState } from 'react';
// import { useSelector } from 'react-redux';
// import { Link ,useNavigate } from 'react-router-dom';
// import './Navbar.css'; // ✅ Import external CSS

// const Navbar = () => {
//   const cartItems = useSelector((state) => state.cart.items);
//   const [query, setQuery] = useState('');
//   const navigate = useNavigate();

//   const handleSearch = () => {
//     if (query.trim()) {
//       navigate(`/${query.toLowerCase()}`); // Go to that page
//     }
//   };

//   return (
//     <nav className="navbar">
//       <h2 className="logo">🛍️ MyStore</h2>
       
  
//       <div className="nav-links">
//         <div className="nav-buttons">
//           {/* ✅ Simple Search Box */}
//        <div className='d-flex'> <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..."
//           className="form-control form-control-sm"
//           style={{ width: '150px' }}
//         />
//         <button onClick={handleSearch} className="btn btn-sm btn-success">Search</button></div>
//           <Link to="/" className="btn btn-outline-light btn-sm">Home</Link>
//           <Link to="/smartphones" className="btn btn-outline-light btn-sm">Smartphones</Link>
//           <Link to="/laptops" className="btn btn-outline-light btn-sm">Laptops</Link>
//           <Link to="/fragrances" className="btn btn-outline-light btn-sm">Fragrances</Link>
//           <Link to="/groceries" className="btn btn-outline-light btn-sm">Groceries</Link>
//         </div>
//         <div className="cart-login">
//           <Link to="/cart" className="btn btn-warning" id="cart-button">
//             <i className="bi bi-cart"></i> Cart ({cartItems.length})
//           </Link>
//           <Link to="/login" className="btn btn-outline-success btn-sm">Login</Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false); // mobile toggle
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/${query.toLowerCase()}`);
      setMenuOpen(false); // close mobile menu on search
    }
  };

  return (
    <nav className="navbar">
      {/* <h2 className="logo">🛍️ ShopMitra</h2> */}
     {/* <h2
  style={{
    fontSize: '2.5rem',
    fontWeight: 'bold',
    fontFamily: 'Arial, sans-serif',
    textShadow: '2px 2px 5px rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
  }}
>
  <span style={{ marginRight: '10px' }}>🛍️</span>
  <span
    style={{
      background: 'linear-gradient(90deg, #ff6ec4, #7d7acaff, #42e695)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}
  >
    ShopMitra
  </span>
</h2> */}

<h2
  style={{
    padding: '0px 20px',
    borderRadius: '10px',
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '1.8 rem !important' ,
    fontWeight: 'bold',
    marginbottom:'0px',
    fontFamily: 'Arial, sans-serif',
    boxShadow: '2px 2px 8px rgba(0,0,0,0.1)',
  }}
>
  <span style={{ marginRight: '4px' }}>🛍️</span>
  <span
    style={{
      background: 'linear-gradient(90deg, #ff6ec4, #7873f5, #42e695)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}
  >
    ShopMitra
  </span>
</h2>



      {/* Hamburger for mobile */}
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </button>

      {/* Mobile dropdown */}
      <div className={`dropdown-menu ${menuOpen ? 'show' : ''}`}>
        <div className="search-box">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="form-control form-control-sm"
          />
          <button onClick={handleSearch} className="btn btn-sm btn-success">
            Search
          </button>
        </div>

        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/smartphones" onClick={() => setMenuOpen(false)}>Smartphones</Link>
        <Link to="/laptops" onClick={() => setMenuOpen(false)}>Laptops</Link>
        <Link to="/fragrances" onClick={() => setMenuOpen(false)}>Fragrances</Link>
        <Link to="/groceries" onClick={() => setMenuOpen(false)}>Groceries</Link>

        <Link to="/cart" onClick={() => setMenuOpen(false)}>
          🛒 Cart ({cartItems.length})
        </Link>
        <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
      </div>

      {/* Desktop navbar */}
      <div className="nav-links desktop-only">
        <div className="nav-buttons">
          <div className="d-flex">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className="form-control form-control-sm"
              style={{ width: '150px' }}
            />
            <button onClick={handleSearch} className="btn btn-sm btn-success">
              Search
            </button>
          </div>
          <Link to="/" className="btn btn-outline-light btn-sm">Home</Link>
          <Link to="/smartphones" className="btn btn-outline-light btn-sm">Smartphones</Link>
          <Link to="/laptops" className="btn btn-outline-light btn-sm">Laptops</Link>
          <Link to="/fragrances" className="btn btn-outline-light btn-sm">Fragrances</Link>
          <Link to="/groceries" className="btn btn-outline-light btn-sm">Groceries</Link>
          
        </div>
        <div className="cart-login">
          <Link to="/cart" className="btn btn-warning" id="cart-button">
            <i className="bi bi-cart"></i> Cart ({cartItems.length})
          </Link>
          <Link to="/login" className="btn btn-outline-success btn-sm">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

