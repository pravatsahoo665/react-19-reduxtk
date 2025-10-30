import { useActionState, useRef, useState, useTransition } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Time from './Time'


// import PageNotFound from './PageNotFound'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Header'
import Product from './Product'
import CartList from './CartList'


function App() {
 const[pending,startTransition]=useTransition();
const handelButton=()=>{
  startTransition(async ()=>{
    await new Promise(res=>setTimeout(res,5000))
  }

  )
}
const handelLogin=(prevData,formData)=>{
  let name=formData.get('name')
  let password=formData.get('password')
  let email=formData.get('email')
  let regex=/^[A-Z0-9]+$/i;

  if(!name || name.length>5){
return{error:'Name field not Empty && Name should not contain +5 charcters',name,password,email}
  }else if(!regex.test(password) ){
    return{error:'Password can not be empty & contain numbers  and alphabet',name,password,email}

  }else{
    return{message:'Login Done',name,password,email}

  }
  

}
 const [data,action]=useActionState(handelLogin)


const[color,setColor]=useState("red")
const inputRef=useRef(null);
const inputHandler=()=>{
  inputRef.current.focus();
  inputRef.current.style.color='blue'
}
 
  return (
    <div>
<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 space-y-6">

{/* Color Selector */}
<div className="flex flex-col items-center space-y-2">
  <label className="text-lg font-semibold text-gray-700">
    Choose Text Color
  </label>
  <select
    onChange={(event) => setColor(event.target.value)}
    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
  >
    <option value="red">Red</option>
    <option value="blue">Blue</option>
    <option value="green">Green</option>
    <option value="orange">Orange</option>
    <option value="pink">Pink</option>
    <option value="purple">Purple</option>
    <option value="yellow">Yellow</option>
  </select>
</div>

{/* Input Field + Button */}
<div className="flex items-center gap-3">
  <input
    ref={inputRef}
    type="text"
    placeholder="Enter User Name"
    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
  <button
    onClick={inputHandler}
    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all"
  >
    Focus Input
  </button>
</div>

{/* Time Component */}
<div className="text-center">
  <Time color={color} />
</div>

{/* Loading Button */}
<div className="flex flex-col items-center space-y-4">
  <button
    disabled={pending}
    onClick={handelButton}
    className={`px-6 py-2 rounded-lg text-white font-semibold shadow-md transition-all 
      ${pending ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
  >
    {pending ? "Processing..." : "Click"}
  </button>

  {/* Loading GIFs */}
  {pending && (
    <div className="flex flex-col items-center space-y-4">
      <img
        className="w-96 rounded-lg shadow-md"
        src="https://cdn.dribbble.com/userupload/25258715/file/original-56abd47905a7643dba08802159bb7224.gif"
        alt="Loading 1"
      />
      <img
        className="w-96 rounded-lg shadow-md"
        src="https://i0.wp.com/www.rankred.com/wp-content/uploads/2017/06/redirecting-loader.gif?fit=650%2C286&ssl=1"
        alt="Loading 2"
      />
    </div>
  )}
</div>
</div>

{/* <BrowserRouter>
<Routes>
<Route path='/*' element={<PageNotFound />} />
</Routes>
</BrowserRouter> */}

<div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
  {/* Success or Error Message */}
  {data && data.message && (
    <span className="text-green-600 text-lg font-semibold mb-4">
      {data.message}
    </span>
  )}
  {data && data.error && (
    <span className="text-red-600 text-lg font-semibold mb-4">
      {data.error}
    </span>
  )}

  {/* Form */}
  <form
    action={action}
    className="bg-white shadow-lg rounded-2xl px-8 pt-8 pb-10 w-full max-w-sm border border-gray-200"
  >
    <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
      User Login
    </h2>

    <div className="mb-5">
      <input
        defaultValue={data?.name}
        type="text"
        name="name"
        placeholder="Enter User Name"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <div className="mb-5">
      <input
        defaultValue={data?.password}
        type="password"
        name="password"
        placeholder="Enter User Password"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <div className="mb-5">
      <input
        defaultValue={data?.email}
        type="email"
        name="email"
        placeholder="Enter User Email"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <button
      type="submit"
      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg shadow-md transition-all"
    >
      Log In
    </button>
  </form>
</div>



<BrowserRouter>

<Header />

<Routes>
  <Route path='/' element={<Product />}></Route>
  <Route path='/cart' element={<CartList />}></Route>

</Routes>

</BrowserRouter>

    </div>
  )
}

export default App
