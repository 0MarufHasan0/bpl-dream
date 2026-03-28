import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';

const Players = ({playerPromise , coin , setCoin}) => {
    // data  show
    const players= use(playerPromise) 
    // console.log(data)

    const [selectedType , setSelectedType] = useState("available")
    const  [selectedPlayer , setSelectedPlayer] = useState([])
    return (
        <div className='container mx-auto my-15'>
            {/* Available */}
          <div className='flex justify-between items-center  gap-4 mb-5'>
            {selectedType === "available" ? ( <h2 className='font-bold text-2xl'>Available PLayers</h2>) :
            
            ( <h2 className='font-bold text-2xl'>Selected Players ({selectedPlayer.length}/{players.length})</h2>)
            
            }

           <div className=' gap-2'> 

            <button 
            onClick={()=> setSelectedType("available")}
            class={`btn  
            
            ${selectedType=== "available" ? "bg-[#E7FE29]" : "bg-[#FFFFFF]"}
            
            rounded-r-none rounded-l-2xl`}>
                
            Available
            
            </button>

            <button 
            
            onClick={()=> setSelectedType("selected")}
            class={`btn 

            ${selectedType=== "selected" ? "bg-[#E7FE29]" : "bg-[#FFFFFF]"}
            
            rounded-l-none rounded-r-2xl`}>
                
                Selected ({selectedPlayer.length})
                
                </button>
           </div>
          </div>
           {  selectedType=== "available" ?  <AvailablePlayers players={players} coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></AvailablePlayers> :
           
           <SelectedPlayers coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></SelectedPlayers>
           
           }
            
        </div>
    );
};

export default Players;