// ProductSection.jsx
import React from 'react';
import { useGetProductsByCategoryQuery } from '../services/product';
import { Link } from 'react-router-dom';import './ProductSection.css';
import './ProductSection.css';

import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

const ProductSection = ({ category, limit = null, title }) => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery(category);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  


  if (isLoading) return <p>Loading {title}...</p>;
  if (error) return <p>Failed to load {title}!</p>;

  const items = limit ? data?.products?.slice(0, limit) : data?.products || [];

  return (
    <div className="product-section">
      <h2 className="product-component">{title}</h2>
      <ul className="product-list">
        {console.log(items)
        }
        {items.map((product) => (
          


  <li key={product.id} className="product-card">
  <Link to={`/products/${product.id}`} className="product-link">
    <img src={product.thumbnail} alt={product.title} />
    <p className="product-title">{product.title}</p>
    <p className="product-price">${product.price}</p>
    <p className="product-desc">{product.description.slice(0, 20)}...</p>
  </Link>

  <div className="product-actions">
    {cartItems.find((item) => item.id === product.id) ? (
      <button
        className="btn-go-cart"
        onClick={() => dispatch(addToCart(product))}
      >
        Go to Cart
      </button>
    ) : (
      <button
        className="btn-cart"
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    )}
  </div>
</li>


        ))}
      </ul>
    </div>
  );
};

export default ProductSection;
