import React from 'react'
import Header from '../../../Components/Header/Header'
import Navbar from '../../../Components/Navbar/Navbar'
import Banner from '../../../Components/Banner/Banner'
import Categories from '../../../Components/Categories/Categories'
import BestSelling from '../../../Components/BestSelling/BestSelling'
import Offers from '../../../Components/Offers/Offers'
import OurProducts from '../../../Components/OurProducts/OurProducts'
import NewArrival from '../../../Components/NewArrival/NewArrival'
import Services from '../../../Components/Services/Services'
import About from '../../../Components/About/About'
import Footer from '../../../Components/Footer/Footer'


const Home = () => {
  return (
   <div>
   
    <Banner />
    <Categories/>
    <BestSelling/>
    <Offers/>
    <OurProducts/>
    <NewArrival/>
    <Services/>
    <About/>
   
  
  
   </div>
  )
}

export default Home