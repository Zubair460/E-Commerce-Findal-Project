
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

export default function Cart() {
    const cart = useSelector((state)=>{

        return state.cart.cartItem
    })
    console.log(cart)
  return (
    <div>

        {
            cart?.map((ele,idx)=>{
                return(
                    <>
                    <img src={ele.image} alt="" />
                    </>
                    
                )
            })
        }
    </div>
  )
}
