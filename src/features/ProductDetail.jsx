// ProductDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetSingleProductQuery } from '../services/product';

const ProductDetail = () => {
  const { id } = useParams(); // get ID from URL
  const { data, isLoading, error } = useGetSingleProductQuery(id);

  if (isLoading) return <p>Loading product...</p>;
  if (error) return <p>Error loading product</p>;

  const product = data;

  return (
    <div className="container my-4">
      <h2>{product.title}</h2>
      <img src={product.thumbnail} width="200" alt={product.title} />
      <p><b>Price:</b> ₹{product.price}</p>
      <p><b>Description:</b> {product.description}</p>
    </div>
  );
};

export default ProductDetail;
