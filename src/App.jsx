import React, { useContext } from 'react'
import va from './assets/maleAi.png'
import { CiMicrophoneOn } from "react-icons/ci";
import {datacontext} from './context/UserContext';
import speakImage from './assets/speak.gif'

const App = () => {

  let {recognition, speaking, setSpeaking, boatTextResponse, setBoatTextResponse}= useContext(datacontext);
  
  return (
    <div className='main overflow-hidden'>
      <img src={va} alt=""
      className='h-[65%]'
      />
      <span>I am TalNova, Your Advanced Virtual Assistant</span>
    {
      !speaking ?  <button
      onClick={()=>{
        setSpeaking(prev => !prev)
        recognition.start()
      }}
      className='w-36 h-10 bg-white text-black flex items-center justify-center gap-3 rounded-full text-xl cursor-pointer'>Click Here <CiMicrophoneOn/> </button> : (
        <div className='flex flex-col items-center justify-center gap-2.5'> 
          <img src={speakImage} alt=""
          className='w-[100px]'
          />
          <p className='text-[1.2vmax text-center px-1.5] text-white'>{boatTextResponse}</p>
        </div>
      )
    }
     
    </div>
  )
}

export default App