import "./App.css"
import Navber from './components/Navber/Navber';
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers"
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import { Suspense, useState } from "react";

  const fetchPlayers = async () =>{
  const res = await fetch("/players.json")
  return res.json()
}

function App() {
  const [toggle,setToggle]= useState(true)
  const playersPromise = fetchPlayers()
  return (
    <>
      <Navber></Navber>
      <div className="flex justify-between items-center max-w-[1200px] mx-auto">
        <h1 className="font-bold text-2xl">Available players</h1>

        <div className="font-bold">
          <button onClick={()=>setToggle(true)} className= {`py-3 px-6 border-1  border-r-0 rounded-l-xl ${toggle===true?"bg-amber-300":""}`}>Available</button>
          
          <button onClick={()=>setToggle(false)} className= {`py-3 px-4 border-1  border-l-0 rounded-r-xl ${toggle===false?"bg-amber-300":""}`} >selected <span>(0)</span></button>
        </div>
      </div>


      {
        toggle === true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
        </Suspense>:<SelectedPlayers></SelectedPlayers>
      }
     
      
  
    </>
  );
}

export default App
