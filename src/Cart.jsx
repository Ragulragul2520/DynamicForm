// import React from "react"
import { useState } from "react"

const Cart = () => {
    
    const [cartCount , setCartCount] = useState(0)
    const addCart = () => {setCartCount(cartCount + 1)}
    return <>
        <h2>Number of Items in cart : {cartCount}</h2>
        <button onClick={addCart} >Add to cart</button>
    </>
}


export default Cart;