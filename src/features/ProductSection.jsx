// ProductSection.jsx
import React from 'react';
import { useGetProductsByCategoryQuery } from '../services/product';
import { Link } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

const ProductSection = ({ category, limit = null, title }) => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery(category);
  const dispatch = useDispatch();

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
            <p>{product.title}</p>
            <img src={product.thumbnail} width="100" />
          
             <p><b >₹{product.price}</b></p>
            <button className="btn btn-warning " onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
            <Link to={`/products/${product.id}`}>
              <h5>{product.title}</h5>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductSection;
