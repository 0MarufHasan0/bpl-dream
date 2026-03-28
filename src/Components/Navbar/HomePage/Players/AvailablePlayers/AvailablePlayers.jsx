import React from 'react';

import Card from '../Ui/Card';

const AvailablePlayers = ({players ,coin , setCoin , setSelectedPlayer,selectedPlayer }) => {
    console.log (players , "players")
    return (
        <div  >

          <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
              {
                players.map(player=> {
               
          return (
          
            <Card player={player} coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></Card>

      
          );







                })
            }
        

          </div>
            
        </div>
    );
};

export default AvailablePlayers;