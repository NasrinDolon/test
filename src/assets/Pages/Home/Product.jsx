import React from 'react'
import Container from '../../../Components/Layouts/Container'
import ProductLeft from '../../../Components/Product/ProductLeft'
import ProductRight from '../../../Components/Product/ProductRight'
import { Link } from 'react-router'

const Product = () => {
  return (
    <Container>
      <div className='flex  font-pop text-black/50 text-[14px] pt-20 pb-[50px] '>
        <Link to='/'>Home</Link>
        <p className='px-4'>  /  </p>
        <Link to='/product'>Shop</Link>
      </div>
     
      <div className='flex'> 
        <ProductLeft/>
        <ProductRight/>
      </div>
    </Container>
  )
}

export default Product