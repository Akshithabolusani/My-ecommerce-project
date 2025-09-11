

// import React from 'react';
// import '../App.css';
// import { useGetProductsByCategoryQuery } from '../services/product';
// import { useDispatch } from 'react-redux';
// import { addToCart,deleteFromCart } from '../features/cart/cartSlice';
// import { Link } from 'react-router-dom';
// const Smartphones = () => {
//   const { data, isLoading, error } = useGetProductsByCategoryQuery('smartphones');
//   const dispatch = useDispatch();


//   if (isLoading) return <p>Loading smartphone...</p>;
//   if (error) return <p>Failed to load smartphones!</p>;

//   const phones = data?.products || [];

//   return (
//     <div className="product-section">
//       <h2 className="product-title">Smartphones</h2>

   

//       <ul className="product-list">
//         {phones.map((product) => (
//           <li
//             key={product.id}
//             className="product-card"
//           >
//             <p>{product.title}</p>
//             <img src={product.thumbnail} alt={product.title} width="100" />
//             <p>₹{product.price}</p>
//             <p>{product.description.slice(0, 100)}</p>
//             <button
//               className="btn btn-info btn-sm"
//               onClick={() => dispatch(addToCart(product))}
//             >
//             Add to Cart
//             </button>
//                         <button
//               className="btn btn-danger btn-sm"
//               onClick={() => dispatch(deleteFromCart(product.id))}
//             >
//               Deleteitem
//             </button>
//             <Link to={`/products/${product.id}`}>
//                           <h5>{product.title}</h5>
//                         </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Smartphones;


import React from 'react';
import '../App.css';
import { useGetProductsByCategoryQuery } from '../services/product';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, deleteFromCart } from '../features/cart/cartSlice';
import { Link, useNavigate } from 'react-router-dom';

const Smartphones = () => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery('smartphones');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Select cart items from Redux to check quantity for each product
  const cartItems = useSelector((state) => state.cart.items || []);

  if (isLoading) return <p>Loading smartphone...</p>;
  if (error) return <p>Failed to load smartphones!</p>;

  const phones = data?.products || [];

  // Helper to get quantity of a product in cart
  const getQuantity = (productId) => {
    const item = cartItems.find((item) => item.id.toString() === productId.toString());
    return item ? item.quantity : 0;
  };

  // Scroll helper (optional if you prefer scrolling instead of navigation)
  const scrollToCart = () => {
    const cartElement = document.getElementById('cart-button');
    if (cartElement) cartElement.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="product-section">
      <h2 className="product-title">Smartphones</h2>

      <ul className="product-list">
        {phones.map((product) => {
          const quantity = getQuantity(product.id);

    return (
          <li key={product.id} className="product-card">
            <Link to={`/products/${product.id}`} className="product-link">
  <p>{product.title}</p>
  <img src={product.thumbnail} alt={product.title} />
  <p className="price">${product.price}</p>
  <p className="desc">{product.description.slice(0, 60)}</p>
   </Link>
  {quantity === 0 ? (
    <button
      className="btn-cart"
      onClick={() => dispatch(addToCart(product))}
    >
      Add to Cart
    </button>
  ) : (
    <div>
      

      <div className="qty-controls">
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => dispatch(addToCart(product))}
        >
          +
        </button>
        <span>{quantity}</span>
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => dispatch(deleteFromCart(product.id))}
        >
          −
        </button>
      </div>
    </div>
  )}
</li>

          );
        })}
      </ul>
    </div>
  );
};

export default Smartphones;
