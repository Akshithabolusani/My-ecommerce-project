import React from 'react';
import '../App.css';
import { useGetProductsByCategoryQuery } from '../services/product';
import { useDispatch } from 'react-redux';
import { addToCart,deleteFromCart } from './cart/cartSlice';
const Groceries = () => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery('groceries');
 const dispatch=useDispatch()
  if (isLoading) return <p>Loading Groceries...</p>;
  if (error) return <p>Failed to load Groceries!</p>;

  const items = data?.products || [];

  return (
    <div className="product-section">
      <h2 className="product-title">Groceries</h2>
      <ul className="product-list">
        {items.map((product) => (
        <li className="product-card" key={product.id} >
            <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.title} </p>
            <img src={product.thumbnail} alt={product.title} width="100" />
            <p style={{fontSize:'10px'}}>₹{product.price}</p>
         <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.description.slice(0,100)}</p>
          <div className="d-flex gap-1 mt-2">
                 <button className="btn btn-info btn-sm" onClick={() => dispatch(addToCart(product))}>
                  Add to Cart</button>
                 <button className="btn btn-danger btn-sm"onClick={() => dispatch(deleteFromCart(product.id))}> 
                   Delete from Cart</button>
                     </div>
           </li>
        ))}
      </ul>
    </div>
  );
};

export default Groceries;

