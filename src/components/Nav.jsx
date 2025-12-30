import React from "react";
import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdShoppingBag } from "react-icons/md";



function Nav(){
    return(
        <div className="w-full h-[100px] flex justify-between items-center px-8 ">

           <div className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-md">
            <IoFastFood className="w-[40px] h-[40px] text-orange-400"/>
           </div>

           <form className="w-[60%] h-[60px] bg-white flex items-center px-5 gap-[20px] rounded-md shadow-md ">
            <FaSearch className="text-orange-300 text-xl" />
            <input type="text" placeholder="Search Items..." className="bg-white outline-none text-black w-full text-xl" />
           </form>

            <div className="w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-md relative">
                <span className="absolute top-0 right-1.5 font-bold text-orange-300 text-[18 px]" >0</span>
            <MdShoppingBag className="w-[40px] h-[40px] text-orange-400" />
           </div>

        </div>
        
    )
}
export default Nav