// import "./Checkout.css";
// import { useNavigate } from "react-router-dom";

// function Checkout() {
//   const navigate = useNavigate(); // ✅ initialize navigate

//   const handleOrder = () => {
//     // here you can add validation later
//     navigate("/order-success");
//   };

//   return (
//     <div className="checkout-page">
//       <h2 className="checkout-title">Checkout</h2>

//       <div className="checkout-container">

//         {/* LEFT SIDE */}
//         <div className="checkout-left">

//           <h4>Contact</h4>
//           <input type="email" placeholder="Email (for order updates)" />

//           <div className="checkbox-line">
//             <input type="checkbox" />
//             <span>
//               Send me order updates, news and offers on Email and WhatsApp
//             </span>
//           </div>

//           <h4>Delivery</h4>

//           <input type="text" placeholder="Country/Region" />

//           <div className="row">
//             <input type="text" placeholder="First name" />
//             <input type="text" placeholder="Last name" />
//           </div>

//           <input type="text" placeholder="Address" />
//           <input type="text" placeholder="Apartment, suite (Optional)" />

//           <div className="row">
//             <input type="text" placeholder="City" />
//             <input type="text" placeholder="State" />
//             <input type="text" placeholder="Pincode" />
//           </div>

//           <input type="text" placeholder="Phone" />

//           <div className="checkbox-line">
//             <input type="checkbox" />
//             <span>Save this information for next time</span>
//           </div>

//           <h4>Choose your payment method</h4>

//           {/* PAYMENT 1 */}
//           {/* PAYMENT 1 */}
// <div className="payment-option active">
//   <label className="payment-label">
//     <div className="left-section">
//       <input type="radio" name="payment" defaultChecked />
//       <span>
//         Secure transaction (UPI, Cards, Wallets, Net banking)
//       </span>
//     </div>

//     <div className="right-section">
//       <img src="/images/gpay.png" alt="gpay" />
//       <img src="/images/phonepe.png" alt="phonepe" />
//       <img src="/images/mastercard.png" alt="mastercard" />
//       <img src="/images/visa.png" alt="visa" />
//     </div>
//   </label>
// </div>

// {/* PAYMENT 2 */}
// <div className="payment-option">
//   <label className="payment-label">
//     <div className="left-section">
//       <input type="radio" name="payment" />
//       <span>Cash on Delivery</span>
//     </div>
//   </label>
// </div>

//           {/* ✅ ORDER BUTTON */}
//           <button className="order-btn" onClick={handleOrder}>
//             Order Now
//           </button>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="checkout-right">
//           <h4>Order summary</h4>

//           <div className="summary-product">
//             <img src="/images/cart.png" alt="product" />
//             <div>
//               <p className="product-title">
//                 Turkey, Chickpea & Sweet Potato Small Breed 2Kg
//               </p>
//               <p>MRP: ₹ 1,899</p>
//               <p>Quantity 1</p>
//               <p>Size: 1kg</p>
//             </div>
//           </div>

//           <div className="divider"></div>

//           <div className="summary-row">
//             <span>Sub total</span>
//             <span>₹ 1,899</span>
//           </div>

//           <div className="summary-row">
//             <span>Shipping</span>
//             <span>Flat rate: ₹ 99.00</span>
//           </div>

//           <div className="divider"></div>

//           <div className="summary-row total">
//             <span>Total</span>
//             <span>₹ 1,998</span>
//           </div>

//           <p className="tax-text">
//             Includes ₹126 CGST, ₹126 SGST
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Checkout;


import "./Checkout.css";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();

  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  const shipping = 99;

  const subtotal = cartItems.reduce(
    (total,item)=> total + item.price * item.qty,
    0
  );

  const total = subtotal + shipping;

  const handleOrder = () => {

    localStorage.removeItem("cart");

    navigate("/order-success");
  };

  return (
    <div className="checkout-page">

      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-container">

        {/* LEFT SIDE */}
        <div className="checkout-left">

          <h4>Contact</h4>
          <input type="email" placeholder="Email (for order updates)" />

          <div className="checkbox-line">
            <input type="checkbox"/>
            <span>Send me order updates</span>
          </div>

          <h4>Delivery</h4>

          <input type="text" placeholder="Country/Region"/>

          <div className="row">
            <input type="text" placeholder="First name"/>
            <input type="text" placeholder="Last name"/>
          </div>

          <input type="text" placeholder="Address"/>

          <div className="row">
            <input type="text" placeholder="City"/>
            <input type="text" placeholder="State"/>
            <input type="text" placeholder="Pincode"/>
          </div>

          <input type="text" placeholder="Phone"/>

          <h4>Payment Method</h4>

          <div className="payment-option">
            <input type="radio" name="payment" defaultChecked/>
            <span>UPI / Card / Netbanking</span>
          </div>

          <div className="payment-option">
            <input type="radio" name="payment"/>
            <span>Cash on Delivery</span>
          </div>

          <button className="order-btn" onClick={handleOrder}>
            Order Now
          </button>

        </div>


        {/* RIGHT SIDE */}
        <div className="checkout-right">

          <h4>Order summary</h4>

          {cartItems.map((item,index)=>{

            const itemTotal = item.price * item.qty;

            return(

              <div className="summary-product" key={index}>

                <img src={item.image} alt="" />

                <div>
                  <p className="product-title">{item.name}</p>
                  <p>Price: ₹ {item.price}</p>
                  <p>Quantity: {item.qty}</p>
                  <p>Total: ₹ {itemTotal}</p>
                </div>

              </div>

            )

          })}

          <div className="divider"></div>

          <div className="summary-row">
            <span>Sub total</span>
            <span>₹ {subtotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>₹ {shipping}</span>
          </div>

          <div className="divider"></div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹ {total}</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;