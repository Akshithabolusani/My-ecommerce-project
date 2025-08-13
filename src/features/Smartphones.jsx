// import React from 'react';
// import  '../App.css';
// import { useGetProductsByCategoryQuery } from '../services/product';

// const Smartphones = () => {
//   const { data, isLoading, error } = useGetProductsByCategoryQuery('smartphones');

//   if (isLoading) return <p>Loading smartphone...</p>;
//   if (error) return <p>Failed to load smartphones!</p>;
//   const phones = data?.products.slice(0,5) || [];
//   return (
//   <div className="product-section">
//   <h2 className="product-title">Smartphones</h2>
//   <ul className="product-list">
//         {phones.map((product) => (
//           <li className="product-card" key={product.id} >
//             <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.title} </p>
//             <img src={product.thumbnail} alt={product.title} width="100" />
//             <p style={{fontSize:'10px'}}>₹{product.price}</p>
//          <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.description.slice(0,100)}</p>
//            <button className='btn btn-info'>addtocart</button>
//           </li>
//         ))}
//       </ul>
//      </div> 
//   );
// };

// export default Smartphones;
import React from 'react';
import '../App.css';
import { useGetProductsByCategoryQuery } from '../services/product';
import { useDispatch } from 'react-redux';
import { addToCart,deleteFromCart } from '../features/cart/cartSlice';

const Smartphones = () => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery('smartphones');
  const dispatch = useDispatch();


  if (isLoading) return <p>Loading smartphone...</p>;
  if (error) return <p>Failed to load smartphones!</p>;

  const phones = data?.products || [];

  return (
    <div className="product-section">
      <h2 className="product-title">Smartphones</h2>

   

      <ul className="product-list">
        {phones.map((product) => (
          <li
            key={product.id}
            className="product-card"
          >
            <p>{product.title}</p>
            <img src={product.thumbnail} alt={product.title} width="100" />
            <p>₹{product.price}</p>
            <p>{product.description.slice(0, 100)}</p>
            <button
              className="btn btn-info btn-sm"
              onClick={() => dispatch(addToCart(product))}
            >
            Add to Cart
            </button>
                        <button
              className="btn btn-danger btn-sm"
              onClick={() => dispatch(deleteFromCart(product.id))}
            >
              Deleteitem
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Smartphones;
