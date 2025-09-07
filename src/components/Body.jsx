import React from "react"
import Die from "./Die"
import Confetti from 'react-confetti'

export default function Body() {

  const [dice, setDice] = React.useState(() => generateAllNewDice());


  const newGameBtn = React.useRef(null)
  const gameWon = dice.every(die => die.frozen) && dice.every(die => die.value === dice[0].value)



  function generateAllNewDice() {
    const diceArray = []
    for (let i=0; i<10; i++) {
      diceArray.push({
        id: i,
        value: Math.floor(Math.random() * 6)+1,
        frozen: false
      })
    }

    return diceArray
  }

  function reRoll() {
    if (gameWon) {
      setDice(generateAllNewDice())
    } else {
      setDice(prev => 
      prev.map(die => die.frozen ? die : {...die, value: Math.floor(Math.random() * 6)+1})
    )
  }
    
  }

  function freezeDie(id) {
    setDice(prev => prev.map(die => die.id===id ? {...die, frozen: !die.frozen} : die))
  }

  
  React.useEffect(() => {
    gameWon ? newGameBtn.current.focus() : null

  }, [gameWon])


  return(
    <main>
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && <p>Congrats! You won! Press the New Game Button to play again.</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="die-container">
        {dice.map((die) => <Die key={die.id} value={die.value} onClick={() => freezeDie(die.id)} isFrozen={die.frozen}/>)}
      </div>

      <button className="rollDice" onClick={reRoll} ref={newGameBtn}>{gameWon ? "New Game" : "Roll"}</button>
      
    </main>
  )
}