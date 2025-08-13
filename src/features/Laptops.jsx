import React from 'react';
import  '../App.css';
import { useGetProductsByCategoryQuery } from '../services/product';
import { useDispatch } from 'react-redux';
import { addToCart,deleteFromCart } from '../features/cart/cartSlice';
const Laptops = () => {
  const { data, isLoading, error } = useGetProductsByCategoryQuery('laptops');
  const dispatch = useDispatch();
  if (isLoading) return <p>Loading laptops...</p>;
  if (error) return <p>Failed to load laptops!</p>;
  const lappy=data?.products||[]
  return (
 <div className="product-section" >
  <h2 className="product-title">Laptops</h2>
 <ul className="product-list">
        {lappy.map((product) => (
        <li className='product-card'key={product.id} >
            <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.title} </p>
            <img src={product.thumbnail} alt={product.title} width="100" />
            <p style={{fontSize:'10px'}}>₹{product.price}</p>
         <p style={{fontFamily:'sans-serif',fontSize:'10px'}}>{product.description.slice(0,100)}</p>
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
      {/* //     return <div className="card p-2 m-2" style={{width: "18rem"}}>
      //    <img src={product.thumbnail} className="card-img-top" style={{width:"60%",height:"150px"}} alt={product.title}/>
      //     <div className="card-body">
      //    <h5 className="card-title">{product.title}</h5>
      //     <p className="card-text">{product .description.slice(0,150)}</p>
      //      <a href="#" className="btn btn-primary">Add to cart</a>
      //  </div>
      //  </div>
})}
      </ul> */}

      </div>

  );
};



export default Laptops;
