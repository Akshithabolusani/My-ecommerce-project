
import React from 'react';
import '../App.css';
import { useGetProductsByCategoryQuery } from '../services/product';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, deleteFromCart } from '../features/cart/cartSlice';
import { Link } from 'react-router-dom';

const Laptops = () => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery('laptops');
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items || []);

  if (isLoading) return <p>Loading laptops...</p>;
  if (error) return <p>Failed to load laptops!</p>;

  const laptops = data?.products || [];

  // Helper to get quantity of a product in cart
  const getQuantity = (productId) => {
    const item = cartItems.find((item) => item.id.toString() === productId.toString());
    return item ? item.quantity : 0;
  };

  // Scroll helper (optional)
  const scrollToCart = () => {
    const cartElement = document.getElementById('cart-button');
    if (cartElement) cartElement.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="product-section">
      <h2 className="product-title">Laptops</h2>
      <ul className="product-list">
        {laptops.map((product) => {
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
                  {/* <button
                    className="btn-go"
                    onClick={() => scrollToCart()}
                  >
                    Go to Cart
                  </button> */}
            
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

export default Laptops;
