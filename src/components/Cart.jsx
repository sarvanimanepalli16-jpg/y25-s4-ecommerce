import React from 'react'
import { Navigate } from 'react-router-dom';

function Cart() {
const  cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
function handleSubmit() {
  alert("payment successfull total amount : ₹" + cartItems.reduce((total, item) => total + item.price, 0) );
  localStorage.removeItem('cart');
  
  window.location.href = '/';
}
  return (
    <div className="main-content common">
      <table className='border border-black-300 shadow-xl rounded-lg '>
        <tr>
       <td  className='p-[2vw]' colSpan={2}>
        <h1 className= "text-center font-bold underline"> 
            Billing Page   
            
  </h1>
  </td>
  </tr>

  <tr>
   <td><b> Product Name</b></td>
    <td><b> Price</b></td>
  </tr>

  {cartItems.map((item,index ) => {
    return(
     <tr >
   <td>{item.title.substring(0, 20)}</td>
    <td>₹{item.price}</td>
  </tr>
    )
    
  })}

  <tr>
    <td >Total Amount</td>
    <td> ₹{cartItems.reduce((total, item) => total + item.price, 0)}</td> 
  </tr>


 
  <tr>
    <td className='p-[2vw]' colSpan={2} style={{"textAlign": "center"}}>
      <button onClick={handleSubmit} className='bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-xl transition duration-900' >Pay Now</button>
      
    </td>
  </tr>


  </table>
    </div>
  )
}

export default Cart