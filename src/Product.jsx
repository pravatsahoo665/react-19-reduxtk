import { useDispatch, useSelector } from "react-redux";
import { addItem,removeItem,clearItem } from "./Slice";
import { useEffect } from "react";
import {fetchProducts} from './ProductSlice'
const Product = () => {
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(fetchProducts())
  },[])
  
  const productSelector=useSelector((state)=>state.products.items)
  console.log(productSelector);
  const cardSelector = useSelector((state)=>state.cart.items);

  return (
    
    <div className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 py-10 px-6">
    {productSelector.length > 0 ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {productSelector.map((item) => (
          <div
            key={item.id}
            className="relative bg-white/70 backdrop-blur-md border border-white/50 shadow-xl rounded-2xl overflow-hidden transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative group">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute top-3 right-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
                ${item.price}
              </span>
            </div>

            <div className="p-5 space-y-3">
              <h2 className="text-lg font-bold text-gray-800 truncate">
                {item.title}
              </h2>
              <p className="text-gray-600 text-sm line-clamp-2">
                {item.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-700">
                <span className="font-medium">⭐ {item.rating}</span>
                <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full text-xs">
                  {item.category}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Stock: {item.stock}</span>
                {/* <span>Brand: {item.brand}</span> */}
              </div>

          {
            cardSelector.find(cardItem=>cardItem.id===item.id)?
<button
  onClick={() => dispatch(removeItem(item))} // example action
  className="flex-1 flex justify-center items-center gap-3 bg-gradient-to-r from-red-700 to-gray-500 hover:from-red-600 hover:to-gray-700 text-white font-bold text-lg px-6 py-4 rounded-2xl shadow-lg cursor-pointer transform transition-all hover:scale-105 active:scale-95"
>
  <i className="fa-solid fa-cart-arrow-down text-xl"></i> Remove From Cart
</button>



          
                :
           <button
           className="flex-1 flex justify-center items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-transform transform hover:scale-105"
           onClick={() => dispatch(addItem(item))}
         >
           <i className="fa-solid fa-cart-plus"></i> Add to Cart
         </button>
          
          }
              <div className="flex gap-3 mt-4">
{/* 
                <button
                  className="flex-1 flex justify-center items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-transform transform hover:scale-105"
                  onClick={() => dispatch(addItem(item))}
                >
                  <i className="fa-solid fa-cart-plus"></i> Add
                </button> */}

                {/* <button
                  className="flex-1 flex justify-center items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-transform transform hover:scale-105"
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  <i className="fa-solid fa-cart-arrow-down"></i> Remove
                </button> */}
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-600 text-lg font-semibold mt-10 animate-pulse">
        Loading products...
      </p>
    )}
  </div>
);
};

export default Product;
