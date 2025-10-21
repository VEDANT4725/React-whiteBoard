import React, { useEffect, useState } from 'react'
import { ZegoSuperBoardManager } from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc'
import Tool from './Tool';
import { FaHeart } from "react-icons/fa";
function App() {
  const appID=1021781956
  const server="wss://webliveroom1021781956-api.coolzcloud.com/ws"
  const [currentTool,setcurrentTool]=useState(null)
  const userID="Vedant"
  const token="04AAAAAGj4gxAADGlqAP3AVJnDovMDDwCxDDMktZOyoKxL61gr9dvQOBLmA4AiEzk64B1DgbAe8SalxZpbk2ObPOZ6rjdCM7ceJvsqiMYQHeDzfoCiqahGxVDJw9EYFxBunIlhxw/XNr/nL7bqK8/AzU0vrzWYDkSk7mZyDrmUo9I0p2w+9RNOf1HumGh5bNFOnJT83SX3ZUFNtl5dszZdzSauhAUcIoFtde1QdLUEfEjmOjpXwdeCU1GVQZz3z6YvKI9PV/MUSXlRAQ=="
  const zegoSuperBoard = ZegoSuperBoardManager.getInstance();
 const roomID = "1234"
 const userName = "vedant"
  const initBoard=async () => {
await zegoSuperBoard.init(zg, {
    parentDomID: 'parentDomID', // D of the parent container to be mounted to.
    appID, // The AppID you get.
    userID, // User-defined ID
    token // The Token you get that used for validating the user identity.
});

await zg.loginRoom(roomID, token, {userID, userName}, {userUpdate: true});

setcurrentTool(zegoSuperBoard.getToolType())
await zegoSuperBoard.createWhiteboardView({
    name: 'Virtual whiteBoard', // Whiteboard name
    perPageWidth: 1600, // Width of each whiteboard page
    perPageHeight: 900, // Height of each whiteboard page
    pageCount:1 // Page count of a whiteboard
});


  }

  useEffect(()=>{
    if(zegoSuperBoard){
      initBoard();
    }
  },[zegoSuperBoard])
const zg = new ZegoExpressEngine(appID, server);
  return (
    <div className='h-[100vh] bg-black w-full relative'>
      <div id="parentDomID" className='w-full h-full relative'></div>
      <Tool currentTool={currentTool} onClick={(tool)=>{
        zegoSuperBoard.setToolType(tool.type)
        setcurrentTool(tool.type)
      }}/>
      <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 flex items-center gap-0.5 sm:gap-1 bg-white/80 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-lg z-[99]">
        <p className="text-xs sm:text-sm font-semibold text-gray-700">Made with</p>
        <FaHeart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
        <p className="text-xs sm:text-sm font-semibold text-gray-700">by Vedant</p>
      </div>
    </div>
  )
}

export default App
