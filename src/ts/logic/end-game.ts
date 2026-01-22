import { isRunGame } from "../data/state";
import { getIsRunGame, saveIsRunGame } from "../data/storage";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function logicEndGame(whoWin: 'white' | 'black' | 'draw') {     
      localStorage.setItem('whoWin', whoWin);
      saveIsRunGame(false)
      isRunGame.val = getIsRunGame()
      window.location.href = 'index.html';      
};











































































