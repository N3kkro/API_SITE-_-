import { StrictMode } from "react";
import logo from "../img/Logo.png";
import API_IMG from "../img/API_img_productpage.svg";
import { Link } from "react-router-dom";
import { Suspense } from "react";
import Menu from "../img/menu.svg";
import { useState } from "react";
function Product(){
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
        <StrictMode >
        <div className="bg-gray-50 overflow-hidden">
        <Header/>
     <main>
        {/**/}
        <div className="w-full flex justify-center h-[500px]">
        <div className="mt-20 h-[250px] ml-20 md:ml-0 flex-col w-[1400px] flex md:flex-row justify-around">
        <div className="flex flex-col flex-start gap-5">
            <h2 className="w-[250px] text-[35px] mt-[20px]">Build faster with reliable API of our company </h2>
            <button className="bg-[#88FDA5] w-[70px] h-[40px] flex items-center justify-center rounded-[5px]">GET API</button>
        </div>
        <div className="hidden w-[400px] lg:w-[750px] h-[400px] bg-[#E2FFE4] md:flex justify-center align-center shadow-xl shadow-green-500">
            <img src={API_IMG} alt="" className="w-[300px]"/>
        </div>
        </div>
        </div>
        <div className="w-full m-[10px] flex justify-center items-center">
            <div className="w-[1400px] flex ml-[5px] justify-start items-start lg:ml-20 flex-col">
            <div>
                <p className="flex flex-start text-[30px] ">Features</p>
            </div>
            <div className="grid grid-rows-6 sm:grid-rows-3 sm:grid-cols-2 md:grid-row-2 md:grid-cols-3 justify-center gap-7 mt-[50px] mx-auto">
                <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Simple authentication</h4>
                    <p className="pt-[10px] pt-[20px] sm:pt-2 text-[15px] text-gray-600">Easy to handle, and use role-based tokens for secure access</p>
                </div>
                   <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Readability</h4>
                    <p className="pt-[10px] text-[15px] pt-[20px] sm:pt-2 text-gray-600">Avaiable documentation and the code</p>
                </div>
                   <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Monitoring & Alerts</h4>
                    <p className="pt-[10px] text-[15px] text-gray-600 pt-[20px] sm:pt-2">Built-in alert and logs</p>
                </div>
                   <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Security</h4>
                    <p className="pt-[10px] text-[15px] text-gray-600 pt-[20px] sm:pt-2">Safe from hash password, SQL injections and so on</p>
                </div>
                   <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Webhooks and event</h4>
                    <p className="pt-[10px] text-[15px] text-gray-600 pt-[20px] sm:pt-2">Mentioning when something is happening in the service</p>
                </div>
                   <div className="border-none w-[200px] h-[250px] lg:w-[350px] lg:h-[150px] bg-white rounded-xl shadow-sm p-[20px]">
                    <h4 className="text-[20px]">Refreshing data</h4>
                    <p className="pt-[10px] text-[15px] text-gray-600 pt-[20px] sm:pt-2">Only fresh data comes from API</p>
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
    )
}
export default Product;