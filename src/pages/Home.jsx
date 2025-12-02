import logo from "../img/Logo.png"
import { createElement, useRef, useState } from 'react';
import { StrictMode } from 'react';
import ApiImg from '../img/API_Slider_img.png';
import TeamImg from '../img/TEAM_img.svg'
import productImg from '../img/ProductImg.svg';
import rArrow from '../img/arrow-right.svg';
import lArrow from '../img/arrow-left.svg';
import {Link} from "react-router-dom";
import Menu from "../img/menu.svg";
function Home() {
  function MenuOpener(){
    const width = window.innerWidth;
    return(
      <div className="w-full bg-[#E1FDE8] flex justify-center items-center h-[250px] flex-col gap-10 border-[2px] border-black md:hidden">
        <p><Link to="/ProductPage">PRODUCT PAGE</Link></p>
        <p><Link to="/PricingPage">PRCING PAGE</Link></p>
        <p><Link to="/TeamPage">TEAM PAGE</Link></p>
      </div>
    )
  }
  function Header(){
    const[menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = ()=>setMenuOpen(!menuOpen);
    return(
      <header>
      <div className='w-full flex bg-[#E1FDE8] justify-center items-center '>
        <div className="w-[1400px] justify-between items-center flex h-[120px] ">
        <div><Link to="/"><img src={logo} className="w-[80px] md:w-[92px] m-10"/></Link></div>
        <div className=' '>
          <ul className='hidden md:flex list-none gap-20 mr-12'>
            <li className="w-10"><Link to="/ProductPage">PRODUCT PAGE</Link></li>
            <li className="w-10"><Link to="/PricingPage">PRCING PAGE</Link></li> 
            <li className="w-10"><Link to="/TeamPage">TEAM PAGE</Link></li>
          </ul>
          <div className="md:hidden" onClick={toggleMenu}>
            <img src={Menu} alt="" className="w-12 h-12 cursor:pointer hover:opacity-80"/>
          </div>
        </div>
        </div>
      </div>
      {menuOpen && <MenuOpener />}
     </header>

    );
  }
  function Slider(){
    let slides = [
      {img: ApiImg, Text: "API FOR COMPANY", buttonText: "PRODUCT PAGE", link: "/ProductPage"},
      {img: productImg, Text: "OUR COST OF PRODUCTS", buttonText: "PRICE PAGE", link: ""},
      {img: TeamImg, Text: "TEAM PAGE", buttonText: "TEAM PAGE", link: "" },
    ];
    const [index, setIndex] = useState(0);
    const nextSlide = () =>{
      setIndex((next) => (next+1)%slides.length);
    }
    const prevSlide = () =>{
      setIndex((prev) => (prev-1+slides.length)%slides.length);
    }
    //swipe
    let startX = useRef(0);
    function handleTouchStart(e){
      startX.current = e.touches[0].clientX;
    }
    function handleTouchEnd(e){
      let endX = e.changedTouches[0].clientX;
      if(startX.current - endX > 50) nextSlide();
      else if(endX - startX.current > 50) prevSlide(); 
    }
    //map
    return(
      <div>
      <div className="mt-20 w-full flex justify-center items-center bg-[#E1FDE8] h-[250px]">
        
        <div className="justify-around w-[1400px] flex sm:justify-between items-center bg-[#E1FDE8] h-[250px] " 
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}>
          <img src={lArrow}  className="hidden sm:block border-[5px] rounded-[20px] cursor-pointer" onClick={prevSlide}/>
          <img src={slides[index].img} className="w-[150px] md:w-[250px]"/>
        <div className="flex gap-5 sm:items-center sm:gap-2 flex-col ">
          <p className="text-[25px] sm:text-[30px] w-[150px] md:text-[48px] md:w-[300px]" >{slides[index].Text}</p>
          <button className="w-[150px] sm:w-[250px] h-[50px] rounded-[10px] bg-[#88FDA5] md:w-[440px] md:h-[75px]" ><Link to={slides[index].link}>{slides[index].buttonText}</Link></button>
        </div>
        <img src={rArrow} className="hidden sm:block border-[5px] rounded-[20px]  cursor-pointer" onClick={nextSlide}/>
      
      </div>
      </div>
      <div className="flex gap-2 w-full justify-center mt-5">
          {slides.map((_,i)=>(
            <span key={i} onClick={()=>setIndex(i)} className={`w-2 h-2 rounded-full ${index === i? "bg-green-500 scale-125":"bg-[#666666]"} `}>

            </span>
          ))}
        </div>
      </div>
    )
  }
  return (
    <StrictMode>
    <div className="bg-gray-50 ">
      <Header></Header>
     <main>
      <Slider></Slider>
      <div className="flex w-full justify-center mt-[50px] ">
        <div className="relative">
          <div className="h-[600px] border-[2px] w-[2px] border-[#666666]">
          <div className="absolute right-[40px] w-[100px]  top-[50px] md:right-[20px] flex md:w-[320px]">
            <div className="w-[120px] flex flex-col md:w-[200px] gap-5">
            <h3 className="w-[130px]  md:w-[250px] font-bold">MORE ABOUT PRICE, YOU CAN FIND IN PRICING PAGE
PRICING PAGE</h3>
            <button className="bg-[#88FDA5] hover:bg-[#76EA66] rounded-[20px]"><Link to="/PricingPage">PRCING PAGE</Link></button>
            </div>
            <div className="hidden md:block top-[3px] md:mt-[40px] left-[250px] bg-[#666666] ml-[90px] rounded-full w-[20px] h-[20px]"></div>
            
            </div>
            
            <div className="absolute w-[150px] left-[20px] gap-5 top-[250px] md:left-[50px] flex md:w-[320px]">
            <div className="hidden md:block  mt-[20px] left-[250px] bg-[#666666]  rounded-full w-[20px] h-[20px]"></div>
            <h3 className="w-[250px] font-bold">MOST COMPANIES ARE CHOOSING OUR PRODUCT, DUE TO OUR RELIABILITY</h3>
            
            </div>

            <div className="absolute top-[430px] w-[100px] md:top-[450px] right-[40px] md:right-[20px] flex md:w-[320px] ">
            <div className="w-[120px] flex flex-col md: w-[200px] gap-5">
            <h3 className="w-[130px] md:w-[250px] font-bold">YOU CAN HANDLE MOST THINGS IN TEAM PAGE</h3>
            <button className="w-full bg-[#88FDA5] hover:bg-[#76EA66] rounded-[20px]"><Link to="/TeamPage">TEAM PAGE</Link></button>
            </div>
            <div className="hidden md:block ml-[90px] mt-[20px]  bg-[#666666]  rounded-full w-[20px] h-[20px]"></div>
            </div>
          </div>
        </div>
      </div>
     </main>
     <footer>
      <div className="w-full bg-[#E1FDE8] h-[120px] flex justify-end mt-[50px]" >
        <div className="h-[120px] w-[350px] flex items-center">
          <p className="animate-bounce">@Copyright 2025 KENESOV SAYAT</p>
          </div>
        
      </div>
     </footer>
    </div>
    </StrictMode>
  );
}
export default Home;