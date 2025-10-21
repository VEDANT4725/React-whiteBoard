import React from 'react'
import { FaPen } from "react-icons/fa6";
import { CiText } from "react-icons/ci";
import { FaSlash } from "react-icons/fa";
import { RiRectangleLine } from "react-icons/ri";
import { IoEllipseOutline } from "react-icons/io5";
import { MdOutlinePhotoSizeSelectSmall } from "react-icons/md";
import { CiEraser } from "react-icons/ci";
import { GiLaserburn } from "react-icons/gi";
import { GiClick } from "react-icons/gi";
import { FaHeart } from "react-icons/fa";


function Tool({currentTool,onClick}) {
  const Tools = [
    {
      name:"pen",
      tool:FaPen,
      type:1
    },
    {
      name:"Text",
      tool:CiText,
      type:2
    },
    {
      name:"line",
      tool:FaSlash,
      type:4
    },
    {
      name:"Rectangle",
      tool:RiRectangleLine,
      type:8
    },
    {
      name:"Ellipse",
      tool:IoEllipseOutline,
      type:16
    },
     {
      name:"select",
      tool:MdOutlinePhotoSizeSelectSmall,
      type:32
    },
    {
      name:"Eraser",
      tool:CiEraser,
      type:64
    },
     {
      name:"Laser",
      tool:GiLaserburn,
      type:128
    },
     {
      name:"Click",
      tool:GiClick,
      type:256
    },
     
  ]
  return (
    <div className='w-[60px] sm:w-[70px] bg-white rounded-xl sm:rounded-2xl shadow-lg fixed top-[50%] translate-y-[-50%] left-2 sm:left-4 flex flex-col items-center py-3 z-[100]'>
      <div className="w-full flex flex-col items-center gap-1.5">
        {Tools.map((tool,index)=>(
          <div 
            key={index}
            onClick={() => onClick(tool)}
            className={`w-[42px] h-[42px] flex items-center justify-center rounded-lg cursor-pointer transition-all duration-200 ease-in-out ${
              currentTool === tool.type 
              ? 'bg-blue-50 shadow-sm' 
              : 'hover:bg-gray-50'
            }`}
          >
              <tool.tool className={`w-5 h-5 transition-colors duration-200 ${
                currentTool === tool.type 
                ? 'text-blue-500' 
                : 'text-gray-600'
              }`}/>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tool
