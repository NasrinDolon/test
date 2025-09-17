import React from 'react'

const ProductLeft = () => {
    const productList= [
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
            name:'Sports & Outdoorcine'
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
    <div className='w-[20%]'>
      <div>
          <h3 className='font-pop text-[20px] leading-[auto] font-bold mb-[15px]'>Shop by Category</h3>
        {
           productList.map((catg)=> (
          <p className=' mb-4 font-pop  text-black leading-6'>{catg.name}</p>
           
        )) 
        }
      </div>
      <div>
        <h3 className='font-pop text-[20px] leading-[auto] font-bold mb-[15px]'>Shop by Color</h3>
        <div className='flex items-center pb-[18px]'>
            <div className='w-[11px] h-[11px] rounded-full bg-black '></div>
            <p className=' font-pop leading-[30px] pl-[10px]'>Color 1</p>
        </div>
        <div className='flex items-center pb-[18px] '>
            <div className='w-[11px] h-[11px] rounded-full bg-black '></div>
            <p className=' font-pop leading-[30px] pl-[10px]'>Color 1</p>
        </div>
        <div className='flex items-center pb-[18px]'>
            <div className='w-[11px] h-[11px] rounded-full bg-black '></div>
            <p className=' font-pop leading-[30px] pl-[10px]'>Color 1</p>
        </div>
       
      </div>
    </div>
  )
}

export default ProductLeft