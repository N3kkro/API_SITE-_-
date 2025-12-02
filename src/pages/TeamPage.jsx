import Menu from "../img/menu.svg";
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../img/Logo.png";
import Joseph from "../img/Joseph.jpg"
import Albert from "../img/Albert.jpg";
import Austin from "../img/Austin.jpg";
import rArrow from '../img/arrow-right.svg';
import lArrow from '../img/arrow-left.svg';
function team_page(){
    {/*Slides team */}
    function SlideTeam(){
        const teamImg = [
            {img: Joseph, name: "Joseph"},
            {img: Albert, name: "Albert"},
            {img: Austin, name: "Austin"},
            
        ];
        const [person, setPerson] = useState(0);
        const nextPerson = () =>{
            setPerson((next)=> (next+1) % teamImg.length);
        }
        const prevPerson = () =>{
             setPerson((prev)=>(prev-1+teamImg.length) % teamImg.length);
        }
        return( 
           <div className="relative flex flex-col justify-centerw-full height-[500px] gap-[70px] mt-[90px] sm:mt-[50px]">
            <div className="flex flex-row gap-0 md:gap-10 ">
            <div className="hidden sm:block w-[200px]">
            <img src={teamImg[(person-1+teamImg.length)%teamImg.length].img} alt="" 
            className="absolute w-[200px] h-[300px]  scale-[70%] rounded-xl translate-x-[10px] opacity-70 transition-all duration-500" />
            <p className="absolute translate-x-[85px] text-[#666666] transition-all duration-500">{teamImg[(person-1+teamImg.length)%teamImg.length].name}</p>
            </div>
            <div className="w-[200px]  hover:scale-125 z-10 transition-all duration-500">
            <img src={teamImg[person].img} alt="" className="p-[3px] w-[200px] h-[300px] translate-x-[100px] sm:translate-x-[0px] rounded-xl bg-gradient-to-r from-green-500 to-pink-500 border-black transition-all duration-500"/> 
            <p className="flex justify-center mt-[10px] translate-y-[-350px] translate-x-[100px] sm:translate-x-[0px] text-[#666666] hover:text-[#71EB4C] transition-all duration-500">{teamImg[person].name}</p>
            </div>
            <div className="block w-[200px]">
                <img src={teamImg[(person+1)%teamImg.length].img} alt="" className=" absolute w-[200px] h-[300px] rounded-xl translate-y-[130px] sm:translate-y-[0px] translate-x-[-100px] sm:translate-x-[10px] scale-[70%] opacity-70 transition-all duration-500"/>
                <p className="hidden sm:block absolute translate-x-[55px] text-[#666666] transition-all duration-500">{teamImg[(person+1)%teamImg.length].name}</p>
            </div>
            </div>
            <div className="flex justify-evenly sm:justify-between">
            <div className="font-[30px]">OUR PEOPLE</div>
            <div className="flex flex-row gap-5">
            <button className="flex justify-center w-[50px] h-[30px] rounded-[50px] shadow-lg-green-500 bg-[#AFFA99] hover:bg-[#71EB4C]" onClick={prevPerson}><img src={lArrow} alt="" /></button>
           <button className="flex justify-center w-[50px] h-[30px] rounded-[50px] shadow-lg-green-500  bg-[#AFFA99] hover:bg-[#71EB4C]" onClick={nextPerson}><img src={rArrow} alt="" /></button></div>
            
           </div>
           </div>
        )
    }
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
    )}
    return(
        <div className="bg-gray-50">
            <Header />
            <main className="w-full flex justify-center items-center flex-col">
                <h2 className="font-[40px] mt-[20px]">OUR TEAM THAT MAKES API</h2>
                <SlideTeam/>
            </main>
            <footer>
      <div className="w-full bg-[#E1FDE8] h-[120px] flex justify-end mt-[50px]" >
        <div className="h-[120px] w-[350px] flex items-center">
          <p className="animate-bounce">@Copyright 2025 KENESOV SAYAT</p>
          </div>
        
      </div>
     </footer>
        </div>
    )
}
export default team_page;