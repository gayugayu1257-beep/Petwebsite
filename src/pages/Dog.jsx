// import { useState } from "react";
// import "./Dog.css";

// const products = [
//   { id:1, name:"Ulti-Mate Adult Dog Wet Food", price:40, weight:"100g", image:"/images/dog1.png"},
//   { id:2, name:"Kennel Kitchen Dry Dog Food", price:39, weight:"2 kg", image:"/images/dog2.png"},
//   { id:3, name:"Pedigree Adult & Puppy Dry Food", price:33, weight:"1 kg", image:"/images/dog3.png"},
//   { id:4, name:"Drools Puppy Dog Food", price:25, weight:"12 kg", image:"/images/dog4.png"},
//   { id:5, name:"Pedigree Pro Adult Small Breed", price:24, weight:"3 kg", image:"/images/dog5.png"},
//   { id:6, name:"Turkey, Chickpeas & Sweet Potato", price:18, weight:"2 kg", image:"/images/dog6.png"},
//   { id:7, name:"Drools Dog Spike Ball", price:16, weight:"3 inch", image:"/images/dog7.png"},
//   { id:8, name:"Himalaya Digestive Treat", price:16, weight:"100g", image:"/images/dog8.png"},
//   { id:9, name:"Canine Creek Biscuit", price:13, weight:"150g", image:"/images/dog9.png"}
// ];

// const Dog = () => {

//   const [items,setItems] = useState(products);
//   const [popup,setPopup] = useState(null);

//   const [currentPage,setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const lastIndex = currentPage * itemsPerPage;
//   const firstIndex = lastIndex - itemsPerPage;
//   const currentItems = items.slice(firstIndex,lastIndex);
//   const totalPages = Math.ceil(items.length / itemsPerPage);

//   const sortProducts = (value)=>{
//     let sorted=[...products];

//     if(value==="low"){
//       sorted.sort((a,b)=>a.price-b.price);
//     }

//     if(value==="high"){
//       sorted.sort((a,b)=>b.price-a.price);
//     }

//     setItems(sorted);
//     setCurrentPage(1);
//   };

//   const addToCart=(product)=>{
//     setPopup(product);
//     setTimeout(()=>setPopup(null),2000);
//   };

//   return (

//     <div className="dog-page">

//       <p className="breadcrumb">Home / Dog</p>

//       <div className="dog-top">
//         <button className="filter-btn">Filters</button>
//         <h2>Dog</h2>

//         <select onChange={(e)=>sortProducts(e.target.value)}>
//           <option>Sort by</option>
//           <option value="low">Price Low → High</option>
//           <option value="high">Price High → Low</option>
//         </select>
//       </div>


//       <div className="dog-layout">

//         {/* SIDEBAR */}
//         <div className="sidebar">

//           <div className="side-card">
//             <img src="/images/story.png" alt="" />
//             <h4>Top Deals</h4>
//             <p>Keep your pup calm all season</p>
//           </div>

//           <div className="side-card">
//             <img src="/images/toys.png" alt="" />
//             <h4>Toys</h4>
//             <p>All types of toys available</p>
//           </div>

//           <div className="side-card">
//             <img src="/images/shopnow.png" alt="" />
//             <h4>Dog & Cat Comb</h4>
//           </div>

//           <div className="side-card">
//             <img src="/images/natural.png" alt="" />
//             <h4>Training</h4>
//           </div>

//           {/* <div className="side-card">
//             <img src="/images/natural.jpg" alt="" />
//             <h4>Natural Food</h4>
//           </div> */}

//         </div>


//         {/* PRODUCTS */}
//         <div className="products">

//           {currentItems.map((p)=>(
//             <div className="product-card" key={p.id}>
//               <img src={p.image} alt="" />
//               <h4>{p.name}</h4>
//               <p className="price">₹ {p.price}</p>
//               <span className="weight">{p.weight}</span>
//               <p className="rating">⭐⭐⭐⭐☆ (453)</p>

//               <button onClick={()=>addToCart(p)}>
//                 Add to Cart
//               </button>
//             </div>
//           ))}

//           {/* PAGINATION */}
//           <div className="pagination">
//             {Array.from({length: totalPages},(_,index)=>(
//               <button
//                 key={index}
//                 className={currentPage === index+1 ? "active-page" : ""}
//                 onClick={()=>setCurrentPage(index+1)}
//               >
//                 {index+1}
//               </button>
//             ))}
//           </div>

//         </div>

//       </div>


//       {/* POPUP */}
//       {popup && (
//         <div className="cart-popup">
//           <h4>Added to Cart</h4>
//           <p>{popup.name}</p>
//           <p>₹ {popup.price}</p>
//           <span>Product added successfully</span>
//         </div>
//       )}


//       {/* BANNER SECTION */}
//       <div className="dog-banner">

//         <div className="dog-banner-container">

//           <img
//             src="/images/left.png"
//             className="banner-left"
//             alt=""
//           />

//           <div className="banner-text">
//             <h2>
//               A balanced dog diet should consist of protein, fats,
//               carbohydrates, vitamins, and minerals, along with
//               plenty of fresh water.
//             </h2>
//           </div>

//           <img
//             src="/images/right.png"
//             className="banner-right"
//             alt=""
//           />

//         </div>

//       </div>

//     </div>
//   );
// };

// export default Dog;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Dog.css";

// const products = [
//   { id:1, name:"Ulti-Mate Adult Dog Wet Food", price:40, weight:"100g", image:"/images/dog1.png"},
//   { id:2, name:"Kennel Kitchen Dry Dog Food", price:39, weight:"2 kg", image:"/images/dog2.png"},
//   { id:3, name:"Pedigree Adult & Puppy Dry Food", price:33, weight:"1 kg", image:"/images/dog3.png"},
//   { id:4, name:"Drools Puppy Dog Food", price:25, weight:"12 kg", image:"/images/dog4.png"},
//   { id:5, name:"Pedigree Pro Adult Small Breed", price:24, weight:"3 kg", image:"/images/dog5.png"},
//   { id:6, name:"Turkey, Chickpeas & Sweet Potato", price:18, weight:"2 kg", image:"/images/dog6.png"},
//   { id:7, name:"Drools Dog Spike Ball", price:16, weight:"3 inch", image:"/images/dog7.png"},
//   { id:8, name:"Himalaya Digestive Treat", price:16, weight:"100g", image:"/images/dog8.png"},
//   { id:9, name:"Canine Creek Biscuit", price:13, weight:"150g", image:"/images/dog9.png"}
// ];

// const Dog = () => {

//   const navigate = useNavigate();

//   const [items,setItems] = useState(products);
//   const [popup,setPopup] = useState(null);

//   const [currentPage,setCurrentPage] = useState(1);
//   const itemsPerPage = 6;

//   const lastIndex = currentPage * itemsPerPage;
//   const firstIndex = lastIndex - itemsPerPage;
//   const currentItems = items.slice(firstIndex,lastIndex);
//   const totalPages = Math.ceil(items.length / itemsPerPage);

//   const sortProducts = (value)=>{
//     let sorted=[...products];

//     if(value==="low"){
//       sorted.sort((a,b)=>a.price-b.price);
//     }

//     if(value==="high"){
//       sorted.sort((a,b)=>b.price-a.price);
//     }

//     setItems(sorted);
//     setCurrentPage(1);
//   };

  // ✅ MULTIPLE ADD TO CART
  // const addToCart=(product)=>{

  //   setPopup(product);
  //   setTimeout(()=>setPopup(null),2000);

  //   // get existing cart items
  //   let cart = JSON.parse(localStorage.getItem("cart")) || [];

  //   // check if product already exists
  //   const existing = cart.find(item => item.id === product.id);

  //   if(existing){
  //     existing.qty += 1;
  //   }else{
  //     cart.push({...product, qty:1});
  //   }

  //   // save to localStorage
  //   localStorage.setItem("cart", JSON.stringify(cart));

  //   // go to cart page
  //   navigate("/cart");
  // };


  import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dog.css";

const products = [
  { id:1, name:"Ulti-Mate Adult Dog Wet Food", price:40, weight:"100g", image:"/images/dog1.png"},
  { id:2, name:"Kennel Kitchen Dry Dog Food", price:39, weight:"2 kg", image:"/images/dog2.png"},
  { id:3, name:"Pedigree Adult & Puppy Dry Food", price:33, weight:"1 kg", image:"/images/dog3.png"},
  { id:4, name:"Drools Puppy Dog Food", price:25, weight:"12 kg", image:"/images/dog4.png"},
  { id:5, name:"Pedigree Pro Adult Small Breed", price:24, weight:"3 kg", image:"/images/dog5.png"},
  { id:6, name:"Turkey, Chickpeas & Sweet Potato", price:18, weight:"2 kg", image:"/images/dog6.png"},
  { id:7, name:"Drools Dog Spike Ball", price:16, weight:"3 inch", image:"/images/dog7.png"},
  { id:8, name:"Himalaya Digestive Treat", price:16, weight:"100g", image:"/images/dog8.png"},
  { id:9, name:"Canine Creek Biscuit", price:13, weight:"150g", image:"/images/dog9.png"}
];

const Dog = () => {

  const navigate = useNavigate();
  const [items,setItems] = useState(products);
  const [popup,setPopup] = useState(null);

  const [currentPage,setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = items.slice(firstIndex,lastIndex);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  const sortProducts = (value)=>{

    let sorted=[...products];

    if(value==="low"){
      sorted.sort((a,b)=>a.price-b.price);
    }

    if(value==="high"){
      sorted.sort((a,b)=>b.price-a.price);
    }

    setItems(sorted);
    setCurrentPage(1);
  };


  // ADD TO CART
  const addToCart = (product)=>{

    setPopup(product);
    setTimeout(()=>setPopup(null),2000);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === product.id);

    if(existing){
      existing.qty += 1;
    }else{
      cart.push({...product, qty:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };


  return (

    <div className="dog-page">

      <p className="breadcrumb">Home / Dog</p>

      <div className="dog-top">
        <button className="filter-btn">Filters</button>
        <h2>Dog</h2>

        <select onChange={(e)=>sortProducts(e.target.value)}>
          <option>Sort by</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>
      </div>


      <div className="dog-layout">

        {/* SIDEBAR */}
        <div className="sidebar">

          <div className="side-card">
            <img src="/images/story.png" alt="" />
            <h4>Top Deals</h4>
            <p>Keep your pup calm all season</p>
          </div>

          <div className="side-card">
            <img src="/images/toys.png" alt="" />
            <h4>Toys</h4>
            <p>All types of toys available</p>
          </div>

          <div className="side-card">
            <img src="/images/shopnow.png" alt="" />
            <h4>Dog & Cat Comb</h4>
          </div>

          <div className="side-card">
            <img src="/images/natural.png" alt="" />
            <h4>Training</h4>
          </div>

        </div>


        {/* PRODUCTS */}
        <div className="products">

          {currentItems.map((p)=>(
            <div className="product-card" key={p.id}>
              <img src={p.image} alt="" />
              <h4>{p.name}</h4>
              <p className="price">₹ {p.price}</p>
              <span className="weight">{p.weight}</span>
              <p className="rating">⭐⭐⭐⭐☆ (453)</p>

              <button onClick={()=>addToCart(p)}>
                Add to Cart
              </button>
            </div>
          ))}

          {/* PAGINATION */}
          <div className="pagination">
            {Array.from({length: totalPages},(_,index)=>(
              <button
                key={index}
                className={currentPage === index+1 ? "active-page" : ""}
                onClick={()=>setCurrentPage(index+1)}
              >
                {index+1}
              </button>
            ))}
          </div>

        </div>

      </div>


      {/* POPUP */}
      {popup && (
        <div className="cart-popup">
          <h4>Added to Cart</h4>
          <p>{popup.name}</p>
          <p>₹ {popup.price}</p>
          <span>Product added successfully</span>
        </div>
      )}

    </div>
  );
};

export default Dog;

  