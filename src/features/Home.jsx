// import React from 'react';
// import Smartphones from './Smartphones';
// import Laptops from './Laptops';
// import Fragrances from './Fragrances';
// import Groceries from './Groceries';
// // import Skincares from './Skincares'; // Add other categories as needed

// const Home = () => {
//   return (
//     <div>
//       <h2>Welcome to MyStore</h2>
//       <Smartphones />
//        <Laptops /> 
//       <Fragrances />
//       <Groceries></Groceries>
//       {/* <Skincares /> */}
//     </div>
//   );
// };

// export default Home;
import Products from './Products';
import ProductSection from './ProductSection';


const Home = () => {
   
  return (
    <>

      <ProductSection category="smartphones" title="Smartphones" limit={5} />
      <ProductSection category="laptops" title="Laptops" limit={5} />
      <ProductSection category="fragrances" title="Fragrances" limit={5} />
      <ProductSection category="groceries" title="Groceries" limit={5} />
      <ProductSection category="products" title="products"limit={50}/>
            <Products  ></Products>
    </>
          

  );
};

export default Home;
