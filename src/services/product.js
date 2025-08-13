// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// export const productApi = createApi({
//   reducerPath: 'productApi',
//   baseQuery: fetchBaseQuery({ baseUrl:'https://fakestoreapi.com/'  }),

//   endpoints: (builder) => ({
//     getAllProducts: builder.query({
//       query: () => 'products',
//     }),
//   }),
// });

// export const { useGetAllProductsQuery } = productApi;
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: () => 'products?limit=100',  // ✅ 100 products
    }),
    getProductsByCategory: builder.query({
      query: (category) => `products/category/${category}`,
    }),
        getSingleProduct: builder.query({
           query: (id) => `products/${id}`, // ✅ this must work
     }),
  }),
});

export const { useGetAllProductsQuery,useGetProductsByCategoryQuery,useGetSingleProductQuery} = productApi;




