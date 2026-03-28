import React, { useState } from 'react';
import { FaFlag, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Card = ({player , coin , setCoin , setSelectedPlayer, selectedPlayer}) => {

  const [isSelected  , setIsSelected] = useState(false)
  const  handleSelected = ()=>{

    let newCoin = coin-player.price
    if(newCoin > 0){
      setCoin(newCoin)
    }
    else{

     toast("Not Enough Coin to Purchases This Player ")
      return;
    }

    toast(`${player.playerName} is Selected`)
    setSelectedPlayer([...selectedPlayer,player])
    setIsSelected(true)
    

    
  
  
  
  } 
  
    return (
        <div>
                <div className="card bg-base-100  shadow-sm">
  <figure>
    <img className='h-75'
      src= {player.playerImg}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"> 
        <FaUser />
    
    {player.playerName}</h2>

    <div className='flex justify-between items-center '>
       <div className='flex gap-2 items-center'>
         <FaFlag />
        <p>{player.playerCountry}</p>
       </div>

        <button className='btn '>{player.playerType}</button>

    </div>

    <div class="divider"></div>

    <h2 className='font-bold'>Rating : {player.rating}</h2>

    <div className='flex justify-between items-center font-bold'>
        <p>{player.battingStyle}</p>
        <p className='text-right'>{player.bowlingStyle}</p>
    </div>

    
   
       
      
   
    <div className="card-actions justify-between items-center">
         <p className='font-semibold'>Price : {player.price}</p>
      <button className="btn " onClick={ handleSelected } disabled={isSelected} >

{
  isSelected ? 'Selected' : 'Choose Player'
}

      </button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Card;