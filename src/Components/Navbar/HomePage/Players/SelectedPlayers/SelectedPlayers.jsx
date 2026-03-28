import React from 'react';
import { FaUser } from 'react-icons/fa';
import { FaDeleteLeft } from 'react-icons/fa6';

const SelectedPlayers = ({selectedPlayer  , setSelectedPlayer ,coin , setCoin}) => {
    console.log (selectedPlayer , "selected")
    const handleDeleteSelectedPlayer =(player)=>{

        console.log (player , "player")
        const filteredPlayers = selectedPlayer.filter(p =>  p.playerName !== player.playerName)
        setSelectedPlayer(filteredPlayers)
        setCoin(coin+player.price)

    }
    return (
        <div>

            <div className='space-y-4'>

         { selectedPlayer.length === 0 ? "No data" :
              selectedPlayer.map((player, index)=>{

                return (
                <div key ={index} className='flex items-center justify-between p-10 rounded-3xl border-2 gap-6'>


                    <div className='flex items-center gap-6'>

                        <img src={player.playerImg} alt="" className='h-25 w-full'/>

                        <div>
                            <h2 className='text-black flex items-center gap-2 font-semibold text-2xl' ><FaUser />{player.playerName}</h2>
                            <p>{player.playerType}</p>
                        </div>

                    </div>

                    <button className='btn btn-warning' onClick= { ()=>handleDeleteSelectedPlayer(player)} ><FaDeleteLeft />
</button>
                    </div>


              )



              })
         }
            
        </div>
        </div>
    );
    
};

export default SelectedPlayers;