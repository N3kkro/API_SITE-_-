import { Link } from "react-router-dom";
import logo from "../img/Logo.png";
import FreeTrial_Icon from "../img/FREE_TRIAL.svg";
import Pro_Icon from "../img/PRO_version.svg";
import ROCKET_icon from "../img/ROCKET_IMG.png";
import Menu from "../img/menu.svg";
import { useState } from "react";


function pricing_page(){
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
        <div className="bg-gray-50 overflow-hidden">
       <Header />
     <main className="mt-[50px] flex justify-center items-center w-full flex flex-col sm:grid sm:grid-row-1 sm:grid-cols-2 md:flex md:flex-row gap-5 lg:gap-20">
        <div className="w-[300px] h-[500px] border-[1px] rounded-[20px] shadow-lg-[#E1FDE8] ">
            <div className="flex flex-start p-5 flex-col">
            <img src={FreeTrial_Icon} alt="" className="w-7"/>
            <p className="text-[24px] text-green-500 pt-[5px] font-medium">Free trial</p>
            <p className="text-[17px] text-[#666666]">For free try</p>
            </div>
             <div className="flex justify-center items-center flex-col pt-[20px]">
            <div className="text-[40px]">FREE</div>
            <p className="text-[12px] text-[#666666]">/mounth</p>
            <button className="mt-[20px] w-[200px] h-[30px] bg-[#666666] hover:bg-green-500 text-white rounded-[5px]">GET FREE</button>
        </div>
        <div className="flex flex-col gap-2 mt-[40px] ml-[20px]">
            <h5 className="text-[20px]">Features</h5>
            <p className="text-[#666666]">• 50 request per day</p>

        </div>
        </div>
       <div className="w-[300px] h-[500px] border-[1px] rounded-[20px] shadow-lg-[#E1FDE8] ">
            <div className="flex flex-start p-5 flex-col">
            <img src={Pro_Icon} alt="" className="w-7"/>
            <p className="text-[24px] text-green-500 pt-[5px] font-medium">Pro</p>
            <p className="text-[17px] text-[#666666]">For big projects</p>
            </div>
             <div className="flex justify-center items-center flex-col pt-[20px]">
            <div className="text-[40px]">$99</div>
            <p className="text-[12px] text-[#666666]">/mounth</p>
            <button className="mt-[20px] w-[200px] h-[30px] bg-[#666666] hover:bg-green-500 text-white rounded-[5px]">GET PRO</button>
        </div>
        <div className="flex flex-col gap-2 mt-[40px] ml-[20px]">
            <h5 className="text-[20px]">Features</h5>
            <p className="text-[#666666]">• 1500 request per day</p>

        </div>
        </div>
        <div className="w-[300px] h-[500px] border-[1px] rounded-[20px] shadow-lg-[#E1FDE8] ">
            <div className="flex flex-start p-5 flex-col">
            <img src={ROCKET_icon} alt="" className="w-7"/>
            <p className="text-[24px] text-green-500 pt-[5px] font-medium">Advanced</p>
            <p className="text-[17px] text-[#666666]">For complex buisnesses </p>
            </div>
             <div className="flex justify-center items-center flex-col pt-[20px]">
            <div className="text-[40px]">$599</div>
            <p className="text-[12px] text-[#666666]">/mounth</p>
            <button className="mt-[20px] w-[200px] h-[30px] bg-[#666666] hover:bg-green-500 text-white rounded-[5px]">GET ADVANCED</button>
        </div>
        <div className="flex flex-col gap-2 mt-[40px] ml-[20px]">
            <h5 className="text-[20px]">Features</h5>
            <p className="text-[#666666]">• Unlimited request per day</p>

        </div>
        </div>
     </main>
     {/*FOOTER*/}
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
export default pricing_page;