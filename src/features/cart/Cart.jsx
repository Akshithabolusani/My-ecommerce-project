// import React from 'react';
// import { useSelector } from 'react-redux';

// const Cart = () => {
//   const cartItems = useSelector((state) => state.cart.items);

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {cartItems.map(item => (
//         <div key={item.id}>
//           <p>{item.title} - ₹{item.price} × {item.quantity}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Cart;
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, deleteFromCart } from './cartSlice';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>₹{item.price}</td>
                <td>{item.quantity}</td>
                <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                <td>
                  <button className="btn btn-sm btn-danger me-2"onClick={() => dispatch(deleteFromCart(item.id))}
                  >
                    -
                  </button>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => dispatch(addToCart(item))}
                  >
                    +
                  </button>
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan="3"><strong>Total</strong></td>
              <td colSpan="2"><strong>₹{total.toFixed(2)}</strong></td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Cart;
