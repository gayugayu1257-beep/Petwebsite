// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./Cart.css";

// // function Cart() {
// //   const navigate = useNavigate();

// //   const [quantity, setQuantity] = useState(1);
// //   const price = 1899;
// //   const shipping = 99;

// //   const subtotal = price * quantity;
// //   const total = subtotal + shipping;

// //   const increaseQty = () => setQuantity(quantity + 1);
// //   const decreaseQty = () => {
// //     if (quantity > 1) setQuantity(quantity - 1);
// //   };

// //   const removeItem = () => {
// //     setQuantity(0);
// //   };

// //   return (
// //     <div className="cart-wrapper">

// //       {/* Breadcrumbs */}
// //       <div className="breadcrumbs">
// //         Home / Dog / Turkey, Chickpea & Sweet Potato | Small Breed 2Kg
// //       </div>

// //       <div className="cart-container">

// //         {/* LEFT SIDE */}
// //         <div className="cart-left">

// //           <p className="free-text">Your order qualifies for free shipping!</p>
// //           <div className="blue-line"></div>

// //           {/* Product Table */}
// //           {quantity > 0 && (
// //             <div className="cart-table">

// //               <div className="cart-header">
// //                 <span>Remove</span>
// //                 <span>Product</span>
// //                 <span>Price</span>
// //                 <span>Quantity</span>
// //                 <span>Sub Total</span>
// //               </div>

// //               <div className="cart-row">
// //                 <button className="remove-btn" onClick={removeItem}>X</button>

// //                 <div className="product-info">
// //                   <img
// //                     src="/images/cart.png"
// //                     alt="product"
// //                   />
// //                   <p>Turkey, Chickpea & Sweet Potato Small Breed 2Kg</p>
// //                 </div>

// //                 <span>₹ {price}</span>

// //                 <div className="qty-box">
// //                   <button onClick={decreaseQty}>-</button>
// //                   <span>{quantity}</span>
// //                   <button onClick={increaseQty}>+</button>
// //                 </div>

// //                 <span>₹ {subtotal}</span>
// //               </div>
// //             </div>
// //           )}

// //           {/* Coupon */}
// //           <div className="coupon-section">
// //             <input type="text" placeholder="Coupon code" />
// //             <button>Apply coupon</button>
// //           </div>

// //           {/* Green Cards */}
// //           <div className="green-cards">
// //             <div className="green-card">
// //               Free products <br /> dog food combo 5 kg, turkey
// //             </div>
// //             <div className="green-card">
// //               Free products <br /> dog food 2 kg turkey
// //             </div>
// //             <div className="green-card">
// //               Free products <br /> dog food 2 kg chicken
// //             </div>
// //           </div>

// //           {/* Bottom Icons */}
// //           <div className="info-icons">
// //             <div>
// //               <span>📞</span>
// //               <p>Have a question?<br />call us</p>
// //             </div>
// //             <div>
// //               <span>🔒</span>
// //               <p>Secure shopping<br />SSL protected</p>
// //             </div>
// //             <div>
// //               <span>🛡</span>
// //               <p>Privacy protection<br />Our priority</p>
// //             </div>
// //           </div>

// //         </div>

// //         {/* RIGHT SIDE */}
// //         <div className="cart-right">

// //           <h3>Card Totals</h3>

// //           <div className="summary-row">
// //             <span>Sub total</span>
// //             <span>₹ {subtotal}</span>
// //           </div>

// //           <div className="summary-row shipping">
// //             <div>
// //               <p>Shipping</p>
// //               <small>
// //                 Shipping to Madhya Pradesh.
// //                 <span className="change"> Change address</span>
// //               </small>
// //             </div>
// //             <span>Flat rate: ₹{shipping}.00</span>
// //           </div>

// //           <hr />

// //           <div className="summary-row total">
// //             <span>Total</span>
// //             <span>₹ {total}</span>
// //           </div>

// //           <p className="tax-text">
// //             Includes ₹126 CGST + ₹126 SGST
// //           </p>

// //           <button
// //             className="checkout-btn"
// //             onClick={() => navigate("/checkout")}
// //           >
// //             Proceed to Checkout
// //           </button>

// //           <h4 className="payment-title">Payment methods</h4>

// //           <div className="payment-icons">
// //             <img src="/images/gpay.png" alt="gpay" />
// //             <img src="/images/phonepe.png" alt="phonepe" />
// //             <img src="/images/mastercard.png" alt="mastercard" />
// //             <img src="/images/paypal.png" alt="paypal" />
// //             <img src="/images/visa.png" alt="visa" />
// //           </div>

// //           <div className="delivery-info">
// //             <p>
// //               <strong>Delivery information:</strong><br />
// //               Although we don’t think you’ll ever want one, we’ll gladly provide
// //               a refund if it’s requested within 14 days of purchase.
// //             </p>

// //             <p>
// //               <strong>14 Days Money Back Guarantee:</strong><br />
// //               If requested within 14 days of purchase.
// //             </p>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Cart;


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Cart.css";

// function Cart() {

//   const navigate = useNavigate();
//   const shipping = 99;

//   const [cartItems, setCartItems] = useState([]);

//   // load cart from localStorage
//   useEffect(() => {

//     const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(storedCart);

//   }, []);

//   const updateStorage = (items) => {
//     setCartItems(items);
//     localStorage.setItem("cart", JSON.stringify(items));
//   };

//   const increaseQty = (index) => {

//     const updated = [...cartItems];
//     updated[index].qty += 1;

//     updateStorage(updated);
//   };

//   const decreaseQty = (index) => {

//     const updated = [...cartItems];

//     if (updated[index].qty > 1) {
//       updated[index].qty -= 1;
//     }

//     updateStorage(updated);
//   };

//   const removeItem = (index) => {

//     const updated = [...cartItems];
//     updated.splice(index, 1);

//     updateStorage(updated);
//   };

//   const subtotal = cartItems.reduce(
//     (total, item) => total + item.price * item.qty,
//     0
//   );

//   const total = subtotal + shipping;

//   return (

//     <div className="cart-wrapper">

//       <div className="breadcrumbs">
//         Home / Dog
//       </div>

//       <div className="cart-container">

//         {/* LEFT SIDE */}
//         <div className="cart-left">

//           <p className="free-text">Your order qualifies for free shipping!</p>
//           <div className="blue-line"></div>

//           {cartItems.length === 0 ? (
//             <h3>Your cart is empty</h3>
//           ) : (

//             <div className="cart-table">

//               <div className="cart-header">
//                 <span>Remove</span>
//                 <span>Product</span>
//                 <span>Price</span>
//                 <span>Quantity</span>
//                 <span>Sub Total</span>
//               </div>

//               {cartItems.map((item, index) => {

//                 const quantity = item.qty;
//                 const itemSubtotal = item.price * quantity;

//                 return (

//                   <div className="cart-row" key={index}>

//                     <button
//                       className="remove-btn"
//                       onClick={() => removeItem(index)}
//                     >
//                       X
//                     </button>

//                     <div className="product-info">
//                       <img src={item.image} alt="product" />
//                       <p>{item.name}</p>
//                     </div>

//                     <span>₹ {item.price}</span>

//                     <div className="qty-box">
//                       <button onClick={() => decreaseQty(index)}>-</button>
//                       <span>{quantity}</span>
//                       <button onClick={() => increaseQty(index)}>+</button>
//                     </div>

//                     <span>₹ {itemSubtotal}</span>

//                   </div>

//                 );

//               })}

//             </div>

//           )}

//         </div>


//         {/* RIGHT SIDE */}
//         <div className="cart-right">

//           <h3>Cart Totals</h3>

//           <div className="summary-row">
//             <span>Sub total</span>
//             <span>₹ {subtotal}</span>
//           </div>

//           <div className="summary-row shipping">
//             <span>Shipping</span>
//             <span>₹ {shipping}</span>
//           </div>

//           <hr />

//           <div className="summary-row total">
//             <span>Total</span>
//             <span>₹ {total}</span>
//           </div>

//           <button
//             className="checkout-btn"
//             onClick={() => navigate("/checkout")}
//           >
//             Proceed to Checkout
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Cart;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {

  const navigate = useNavigate();

  const [cartItems,setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const shipping = 99;

  const increaseQty = (index)=>{
    const updated=[...cartItems];
    updated[index].qty += 1;

    setCartItems(updated);
    localStorage.setItem("cart",JSON.stringify(updated));
  };

  const decreaseQty = (index)=>{
    const updated=[...cartItems];

    if(updated[index].qty > 1){
      updated[index].qty -=1;
    }

    setCartItems(updated);
    localStorage.setItem("cart",JSON.stringify(updated));
  };

  const removeItem=(index)=>{
    const updated=[...cartItems];
    updated.splice(index,1);

    setCartItems(updated);
    localStorage.setItem("cart",JSON.stringify(updated));
  };

  const subtotal = cartItems.reduce(
    (total,item)=> total + item.price * item.qty,
    0
  );

  const total = subtotal + shipping;

  return(

    <div className="cart-wrapper">

      <p className="breadcrumbs">Home / Cart</p>

      <div className="cart-container">

        {/* LEFT SIDE */}

        <div className="cart-left">

          <p className="free-text">
            Spend ₹500 more and get FREE shipping!
          </p>

          <div className="blue-line"></div>


          <div className="cart-table">

            <div className="cart-header">
              <span>Remove</span>
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
            </div>

            {cartItems.map((item,index)=>{

              const itemSubtotal = item.price * item.qty;

              return(

                <div className="cart-row" key={index}>

                  <button
                  className="remove-btn"
                  onClick={()=>removeItem(index)}
                  >
                  X
                  </button>

                  <div className="product-info">
                    <img src={item.image} alt=""/>
                    <p>{item.name}</p>
                  </div>

                  <span>₹ {item.price}</span>

                  <div className="qty-box">

                    <button
                    onClick={()=>decreaseQty(index)}
                    >
                    -
                    </button>

                    <span>{item.qty}</span>

                    <button
                    onClick={()=>increaseQty(index)}
                    >
                    +
                    </button>

                  </div>

                  <span>₹ {itemSubtotal}</span>

                </div>

              )

            })}

          </div>


          {/* COUPON */}

          <div className="coupon-section">
            <input placeholder="Coupon Code"/>
            <button>Apply Coupon</button>
          </div>


          {/* GREEN CARDS */}

          <div className="green-cards">

            <div className="green-card">
              Free Shipping Over ₹500
            </div>

            <div className="green-card">
              Secure Payment
            </div>

            <div className="green-card">
              24/7 Support
            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="cart-right">

          <h3>Cart Totals</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹ {subtotal}</span>
          </div>

          <div className="summary-row shipping">
            <span>Shipping</span>
            <span>₹ {shipping}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹ {total}</span>
          </div>

          <p className="tax-text">
            Tax included. Shipping calculated at checkout.
          </p>

          <button
          className="checkout-btn"
          onClick={()=>navigate("/checkout")}
          >
          Proceed To Checkout
          </button>


          <div className="delivery-info">
            <p>🚚 Estimated delivery 3-5 days</p>
            <p>🔒 Secure checkout</p>
          </div>

        </div>

      </div>

    </div>

  )

}

export default Cart;