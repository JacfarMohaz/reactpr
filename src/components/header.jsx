import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div className='flex justify-between px-20 py-2'>
        <h1 className='text-4xl font-semibold'>Logo</h1>
        <ul className='flex gap-20 text-3xl pt-2'>
            <Link to="/"><li>Home</li></Link>
            <Link to="/shop"><li>Shop</li></Link>
        </ul>
    </div>
  )
}
