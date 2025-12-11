/**
 * Challenge:
 * 
 * - Create a Die component that takes a `value` prop
 * - Render 10 instances of the Die component (manually)
 *      - Provide a number between 1-6 for the value on each
 *        for now
 * - Style the <main> and <Die> components 
 *   to look like they do in the slide
 *      - Hints: Create a container to hold the 10 instances
 *        of the Die component, and use CSS Grid to lay them
 *        out evenly in 2 rows of 5 columns
 *      - Use flexbox on main to center the dice container
 *        in the center of the page
 */

import { useState } from "react"
import Die from "./DIe"





export default function App() {
    
    function generateRandomNumbers(){
    return Array(10)
             .fill(0)
             .map( (die,index) =>{
                return {
                 id :index,
                 saved:false,
                 number: Math.floor(Math.random()*6)+1
             }})
}
    
    const [dice ,setDice] = useState(()=>generateRandomNumbers())
    const isGameWon = dice.every(die=>die.number===dice[0].number && die.saved)
    
    const renderDice = dice.map( die => <Die key={die.id} 
                                             {...die}
                                             onClick ={()=>press(die.id)}/> )
                                             
   const press = (id) => {
       setDice( prevDice => prevDice.map( 
                                die => id === die.id ? 
                                {...die,
                                saved:!die.saved}:
                                die))  
   }
   
   const roll = () => {
    setDice( prevDice => prevDice.map( 
                            die => die.saved ?
                                    die :
                                    { ...die,
                                        number:Math.floor(Math.random()*6)+1
                                    }))
    }
    
    return <main className="game-space">
               <div>
                   {renderDice}
               </div>
               <button 
                    className = "roll"
                    onClick={roll}
                >{isGameWon ? "New Game" : "roll"}</button>
           </main>
}