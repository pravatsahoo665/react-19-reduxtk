import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItem, removeItem } from "./Slice";
import { useNavigate } from "react-router";


export default function CartList() {

  const navigate=useNavigate()
  const cartSelector = useSelector((state) => state.cart.items);
  const [cartItems,setCartItems]=useState(cartSelector)
  useEffect(()=>{
    setCartItems(cartSelector);

  },[cartSelector])
 

const manageQuantity=(id,q)=>{
    let quantity=parseInt(q)>1?parseInt(q):1
const cartTempItems=cartSelector.map((item)=>{
    return item.id===id?
    {...item,quantity}:item
})

setCartItems(cartTempItems)
}

const  dispatch=useDispatch()

const handlePlaceOrder=()=>{
  localStorage.clear();
  dispatch(clearItem());
  alert("Order Placed Successfully")
  navigate("/")
}




  return (
    <div className="cart-container bg-gray-100 min-h-screen py-10 px-6">
  <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
    
    {/* Header */}
    <div className="cart-header flex items-center justify-between mb-6 border-b pb-4">
      <h2 className="text-2xl font-bold text-gray-800">🛒 Your Cart Items</h2>
      <span className="text-gray-600 text-lg">{cartItems.length} items</span>
    </div>

    {/* Items */}
    {cartItems.length > 0 ? (
      cartItems.map((item) => (
        <div
          key={item.id}
          className="cart-item flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all"
        >
          {/* Image + Info */}
          <div className="cart-info flex items-start gap-4">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-24 h-24 object-cover rounded-lg border border-gray-300 shadow-sm"
            />
            <div className="item-details">
              <h4 className="text-lg font-semibold text-gray-800 mb-1">
                Item Name: <span className="text-indigo-600">{item.title}</span>
              </h4>
              <p className="text-gray-600 text-sm mb-1">
                <span className="font-medium text-gray-800">Description:</span>{" "}
                {item.description}
              </p>
              <p className="text-gray-600 text-sm">
                <span className="font-medium text-gray-800">Category:</span>{" "}
                {item.category}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="item-actions text-right">
                        <input
                        onChange={(event)=>manageQuantity(item.id,event.target.value)}
  type="number"
  id="quantity"
  min="1"
  defaultValue="1"
  className="w-24 text-center border border-gray-300 rounded-lg px-3 py-2 text-gray-700 font-semibold shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none hover:border-indigo-400 transition-all"
/>
            <div>
            <p className="text-gray-800 font-semibold text-lg mb-3">
              💰 Price: <span className="text-green-600">
  ${item.quantity ? (item.price * item.quantity).toFixed(2) : item.price.toFixed(2)}
</span>

            </p>
            <button
              onClick={() => dispatch(removeItem(item))}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold px-4 py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
            >
                
              <i  className="fa-solid fa-trash-can mr-2"></i> Remove
            </button>
            </div>
          </div>
        </div>
      ))
    ) : (
      <p className="text-center text-gray-500 mt-10 text-lg">Your cart is empty 😢</p>
    )}
<div className="flex justify-between items-center bg-gradient-to-r from-gray-100 to-gray-200 p-5 mt-6 rounded-2xl shadow-md border border-gray-300">
  <h3 className="text-xl font-semibold text-gray-800">
    🧾 Total Price:
  </h3>
  <span className="text-2xl font-bold text-green-600">
  ${cartItems
  .reduce(
    (sum, item) =>
      item.quantity ? sum + item.price * item.quantity : sum + item.price,
    0
  )
  .toFixed(2)}
  </span>
</div><br></br>

      {/* Place Order Button */}
      <button
        onClick={handlePlaceOrder}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all"
      >
        Place Order
      </button>
  </div>
  </div>

  );
}
