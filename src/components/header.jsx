import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export default function Header() {

  const items = useSelector((e) => e.cart.items)

  console.log(items)

  return (
    <div className='flex justify-between px-20 py-2'>
      <h1 className='text-4xl font-semibold'>Logo</h1>
      <div className='flex gap-20'>
        <ul className='flex gap-20 text-3xl pt-2'>
          <Link to="/"><li>Home</li></Link>
          <Link to="/shop"><li>Shop</li></Link>
        </ul>
        <Link to="/cartPage"><i className='fa-solid text-4xl pt-3 fa-shopping-cart'><span className='text-xl absolute top-2'>({items.length})</span></i></Link>
      </div>
    </div>
  )
}
