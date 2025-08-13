// import { createSlice } from '@reduxjs/toolkit';

// const initialState = {
//   items: [], // array of added products
// };

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState,
//   reducers: {
//     // addToCart(state, action) {
//     //   state.items.push(action.payload);
//     // },
//     // deleteFromCart(state, action) {
//     //   state.items = state.items.filter(item => item.id !== action.payload);
//     // },
//     addToCart: (state, action) => {
//   const item = state.items.find((i) => i.id === action.payload.id);
//   if (item) {
//     item.quantity += 1;
//   } else {
//     state.items.push({ ...action.payload, quantity: 1 });
//   }
// },
// deleteFromCart: (state, action) => {
//   const item = state.items.find((i) => i.id === action.payload);
//   if (item.quantity > 1) {
//     item.quantity -= 1;
//   } else {
//     state.items = state.items.filter((i) => i.id !== action.payload);
//   }
// }

//   },
// });

// export const { addToCart, deleteFromCart } = cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const found = state.items.find((item) => item.id === action.payload.id);
      if (found) {
        found.quantity++;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    deleteFromCart: (state, action) => {
      const found = state.items.find((item) => item.id === action.payload);
      if (found.quantity > 1) {
        found.quantity--;
      } else {
        state.items = state.items.filter((item) => item.id !== action.payload);
      }
    },
  },
});

export const { addToCart, deleteFromCart } = cartSlice.actions;
export default cartSlice.reducer;

