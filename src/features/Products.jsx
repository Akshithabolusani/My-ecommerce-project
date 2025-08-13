import React from 'react';
import '../App.css';
import { useGetAllProductsQuery } from '../services/product';
import { useDispatch } from 'react-redux';
import { addToCart,deleteFromCart } from './cart/cartSlice';
const Products = () => {
  const scrollToCart = () => {//this built in javascript func scrollintoview denivalla use nti ante edyna additem chesthe cart ki scroll ayi chupisthundhi
  const cartElement = document.getElementById('cart-button');
  if (cartElement) {
    cartElement.scrollIntoView({ behavior: 'smooth' });
  }
};
  
  const { data, isLoading, error } = useGetAllProductsQuery();
  const dispatch=useDispatch()
  if (isLoading) return <p>Loading products...</p>;
  if (error) return <p>Failed to load products!</p>;

  const limitedProducts = data?.products?.slice(0, 100) || [];

  return (
    <div className="container my-14">
      <h2 className="mb-4">My Store All Products</h2>
      <div className="row">
        {limitedProducts.map((product) => (
          <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 col-xl-2 mb-4">
            <div className="card h-100 shadow-sm">
              <img style={{ height: '140px', objectFit: 'cover' }}

                src={product.thumbnail}
                className="card-img-top custom-img"
                alt={product.title}
              />
              <div className="card-body p-2">
                <h6 className="card-title custom-title">
                  {product.title}
                </h6>
                <p className="fw-bold custom-price">
                  ₹{product.price}
                </p>
                {/* <button className="btn btn-sm btn-primary">Add</button> */}
                 <button className="btn btn-warning btn-sm"
                              onClick={() => {dispatch(addToCart(product))
                              scrollToCart();
                              }}
                            >
                            Additem
                            </button>
                <button className="btn btn-danger  btn-sm" onClick={() => dispatch(deleteFromCart(product.id))}>
                              Delitem
                            </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;


