import React from 'react'
import Container from '../Layouts/Container'

const BannerLeft = () => {
    const categoriesData = [
        {
            name:'Woman’s Fashion'
        },
        {
            name:'Men’s Fashion'
        },
        {
            name:'Electronics'
        },
        {
            name:'Home & Lifestyle'
        },
        {
            name:'Medicine'
        },
        {
            name:'Sports & Outdoor'
        },
        {
            name:'Baby’s & Toys'
        },
        {
            name:'Groceries & Pets'
        },
        {
            name:'Health & Beauty'
        },
    ]
  return (
  
      <div className=" w-[20%] relative after:absolute  after:top-0 after:right-6 after:content-[''] after:w-[2px] after:h-[340px] after:bg-black/30 ">
        {
            categoriesData.map((category)=>(
                <p className=' mb-4 font-pop text-base text-black leading-6'>{category.name}</p>
            ))
        }
    </div>
  
  )
}

export default BannerLeft