import React, { use } from 'react';
import userImg from "../../assets/Group.png"
import flagImg from "../../assets/report-1.png"
const AvailablePlayers = ({playersPromise}) => {
  const playerData = use(playersPromise)
  console.log(playersPromise)
  return(
    <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 mb-10'>

      {
        playerData.map(player=><div className="card bg-base-100 shadow-lg p-4 ">
        <figure>
          <img
            src={player.player_image} alt="player"  className='w-full h-[300px] object-cover' />
            
        </figure>
        <div className="mt-4">
          <div className='flex gap-2'>
            <img src={userImg} alt="player" /><h2 className="card-title">{player.player_name}</h2>
          </div>
          <div className='flex justify-between mt-4 border-b-1 border-gray-200 pb-2'>
              <div className='flex items-center'>
                <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
                <span className='ml-2'>{player.player_country}</span>
              </div>


              <button className='btn'>{player.player_role}</button>
          </div>

           <div className='flex justify-between font-bold mt-4 mb-4'>
                <span>Rating:</span>
                <div className='font-normal pr-1'>
                    <h3>batting-<span>{player.rating.batting}</span></h3>
                    <h3>bowling-<span>{player.rating.bowling}</span></h3>
                    <h3>overall-<span>{player.rating.overall}</span></h3>
                </div>
                
          </div>

          <div className='flex justify-between'>
                <span className='font-bold'>{player.bating_style}</span>
                <span>{player.bowling_style}</span>
          </div>
          <div className="card-actions mt-4 flex justify-between items-center">
            <p className='font-bold'>{player.price}</p>
            <button className="btn">Choose Player</button>
          </div>
        </div>
        </div>)

      }

    </div>
  )
}

export default AvailablePlayers;