import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------

  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);

  const [logs, setLogs] = React.useState([]);


  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  const handleAttack = () => {
    const playerDamage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(8, 15);
   

    setPlayerHealth((prevHealth) => Math.max(prevHealth - monsterDamage, 0));
    setMonsterHealth((prevHealth) => Math.max(prevHealth - playerDamage, 0));

    if(playerHealth < 0 ){
      setPlayerHealth(0);

    }

    setLogs((prevLogs) => [...prevLogs, createLogAttack(true, playerDamage)]); 

    setLogs((prevLogs) => [...prevLogs, createLogAttack(false, monsterDamage)]);
  };

  const handleSpecialAttack = () => {

   if (logs.length >= 3) {
      const playerDamage = getRandomValue(10, 20);
      setMonsterHealth((prev) => Math.max(prev - playerDamage, 0));
      setLogs((prev) => [createLogAttack(true, playerDamage), ...prev]);
    }
  };

  const handleHeal = () => {
    const healingAmount = getRandomValue(8, 20);
setPlayerHealth((prev) => Math.min(prev + healingAmount, 100));
    setLogs((prev) => [createLogHeal(healingAmount), ...prev]);
  };

  const handleSurrender = () => {
    setPlayerHealth(prev => prev - prev);
    setLogs((prev) => [{ text: " Surrendered!", isDamage: true, isPlayer: false }, ...prev]);
  };

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------


  function renderHealthBar(value) {
    const healthBarStyle = {
      width: `${value}%`,
    };
    return (
      <div className="healthbar">
        <div className="healthbar__value" style={healthBarStyle}></div>
      </div>
    );
  }

  function gameOver() {
    if (playerHealth <= 0) {
      return <>
            <h2>Game Over! You lost.</h2>
            <button onClick={()=> window.location.reload()}>Restart Game</button>
      </>
    } 
    
  
    return null;
  }

 

  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
  <section className="container">

      <div>
          <h1 >Player Health: {playerHealth}</h1>
          {renderHealthBar(playerHealth)}
      </div>
      <div>
          <h1>Monster Health: {monsterHealth}</h1> 
          {renderHealthBar(monsterHealth)}
      </div>  

      <div className="container">
        {gameOver()}
      </div>

      
      <div id="controls" className="container">
          <button onClick={handleAttack}>Attack</button>
          <button onClick={handleSpecialAttack}>Special Attack</button>
          <button onClick={handleHeal}>Heal</button>
          <button onClick={handleSurrender}>Surrender</button>
      </div>
       <div id="log" className="container">
            <h3>Logs:</h3>
            <ul>
              {logs.map((log, index) => (
                <li key={index} style={{ color: log.isDamage ? (log.isPlayer ? 'red' : 'blue') : 'green' }}>
                  {log.isPlayer ? 'Monster' : 'Player'}{log.text}
                </li> 
              ))}
            </ul>
      </div>

    </section>
  </>;
}

export default Game;
