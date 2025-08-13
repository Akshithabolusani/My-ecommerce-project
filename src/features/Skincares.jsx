import React, { useEffect } from 'react';
import { useGetProductsByCategoryQuery } from '../services/product';

const Skincares = () => {
  const { data, error, isLoading } = useGetProductsByCategoryQuery('skincares');

  useEffect(() => {
    console.log('Skincare API data:', data);
  }, [data]);

  if (isLoading) return <p>Loading skincare products...</p>;
  if (error) return <p>Error fetching skincare: {error.message}</p>;

  const skincaresProducts = data?.products || [];

  if (skincaresProducts.length === 0) {
    return <p>No skincare products found.</p>;
  }

  return (
    <div>
      <h2>Skincare</h2>
      <ul style={{ listStyle: 'none' }}>
        {skincaresProducts.map((product) => (
          <li key={product.id}>
            <h4>{product.title}</h4>
            <img src={product.thumbnail} alt={product.title} width={120} />
            <p>₹{product.price}</p>
            <p>{product.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skincares;


