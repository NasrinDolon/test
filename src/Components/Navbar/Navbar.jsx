import React from 'react'
import Container from '../Layouts/Container'
import logo from '../../assets/logo.png'
import { IoSearchOutline } from "react-icons/io5";
import { FaRegHeart } from "react-icons/fa";
import { GrCart } from "react-icons/gr";
import { Link } from 'react-router';

const Navbar = () => {
  return (
    <Container>
        <nav className='flex pt-[49px] pb-[7px]'>
           <div className='w-[20%]'> <img src={logo} alt="" />
           </div>


         <div className='w-[40%]'>
          <ul className='flex justify-between'>
            <li>
              <Link to='/'>Home</Link>
            </li>
            <li>
              <Link to='/product'>Product</Link>
            </li>
            <li>
              <Link to=''>Contact</Link>
            </li>
             <li>
              <Link to=''>About</Link>
            </li>
            <li>
              <Link to=''>Sign Up</Link>
            </li>
          </ul>
         </div>

         
         <div className='[40%]relative justify-end'>
          <input className='w-[243px]' type="text" placeholder='What are you looking for?' />
          <div className='absolute top-0 right-10 text-red-600'>
            < IoSearchOutline />
          </div>
         </div>
         <div className='flex'>
          <FaRegHeart />
          <GrCart />
         </div>
        </nav>
        
    </Container>
  )
}

export default Navbar