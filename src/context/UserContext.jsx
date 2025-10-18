import React, { createContext, useState } from 'react'
import main from '../myApi';

export const  datacontext = createContext()

const UserContext = ({children}) => {

  let[speaking, setSpeaking]= useState(false);
  let[boatTextResponse, setBoatTextResponse]=useState('listening...');

  function speak(text){
    let textSpeak = new SpeechSynthesisUtterance(text);
    textSpeak.volume = 1;
    textSpeak.rate = 1;  
    textSpeak.pitch = 0.4;
    textSpeak.lang = "hi-IN";
    
    window.speechSynthesis.speak(textSpeak)
  }
 async function aiResponse(prompt){
  let text =  await main(prompt);
  let newText = text.split("**") && text.split("*")&& text.replace("google", "Talha Umar") && text.replace("Google", "Syed Talha");
  // split se ye hoga ke agar star agae to wo ose nahi render karega aur replace se ye hoga ki agar es ko koi bol de ki tumhe kis ne banaya hai to ye mera name lega
  speak(newText);
  setBoatTextResponse(newText);
  console.log(text);
  
  }

  //for our voice to the robot
  let humanSpeak = window.SpeechRecognition || window.webkitSpeechRecognition ;

  let recognition = new humanSpeak();
  recognition.onresult= (e)=>{
    console.log(e);
    let currentIndex = e.resultIndex
    let transcript = e.results[currentIndex][0].transcript;
    console.log(transcript);
    setBoatTextResponse(transcript)
    takeCommand(transcript.toLowerCase())
     setTimeout(()=>{
      setSpeaking(false)
     }, 5000)
    
  }

  function takeCommand(command) {
  command = command.toLowerCase();

  if (command.includes("open") && command.includes("youtube")) {
    window.open("https://www.youtube.com/", "_blank");
    speak("Opening YouTube");
    setBoatTextResponse("Opening YouTube");
  } 
  else if (command.includes("open") && command.includes("google")) {
    window.open("https://www.google.com/", "_blank");
    speak("Opening Google");
    setBoatTextResponse("Opening Google");
  } 
  else if (command.includes("open") && command.includes("instagram")) {
    window.open("https://www.instagram.com/", "_blank");
    speak("Opening Instagram");
    setBoatTextResponse("Opening Instagram");
  } 
  else if (command.includes("what") && command.includes("time")) {
    const time = new Date().toLocaleTimeString();
    speak(`The current time is ${time}`);
    setBoatTextResponse(`The current time is ${time}`);
  } 
  else if (command.includes("what") && command.includes("date")) {
    const date = new Date().toLocaleDateString();
    speak(`Today's date is ${date}`);
    setBoatTextResponse(`Today's date is ${date}`);
  } 
  else if (command.includes("search for")) {
    const query = command.replace("search for", "").trim();
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
    speak(`Searching Google for ${query}`);
    setBoatTextResponse(`Searching Google for ${query}`);
  } 
  else {
    aiResponse(command);
  }

  // reset speaking state
  setTimeout(() => {
    setSpeaking(false);
  }, 5000);
}


  let value = {
    recognition,
    speaking,
    setSpeaking,
    boatTextResponse,
    setBoatTextResponse,
  }
  return (
    <div>
      <datacontext.Provider value={value}>
        {children}
      </datacontext.Provider>
      
      </div>
  )
}

export default UserContext