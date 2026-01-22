import { currentPlayer, timerState1, timerState2 } from "../data/state";
import { saveTimer1, saveTimer2 } from "../data/storage";
import { logicEndGame } from "./end-game";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function conversionToMinute(ms: number) {
      const minute = Math.trunc(ms / 60_000);
      const secN = Math.round(60 * (ms / 60_000 - minute));
      let sec;
      switch (secN) {
            case 0:
                  sec = '00';
                  break;
            case 1:
                  sec = '01';
                  break;
            case 2:
                  sec = '02';
                  break;
            case 3:
                  sec = '03';
                  break;
            case 4:
                  sec = '04';
                  break;
            case 5:
                  sec = '05';
                  break;
            case 6:
                  sec = '06';
                  break;
            case 7:
                  sec = '07';
                  break;
            case 8:
                  sec = '08';
                  break;
            case 9:
                  sec = '09';
                  break;        
            default:
                  sec = secN; 
                  break
      }
      return {
            minute,
            sec
      }
}
export function changeTimer(){
      setInterval(() => {
            if (timerState1.val !== null && timerState2.val !== null && timerState1.val > 0 && timerState2.val > 0) {
                  if (currentPlayer.val === 'black') {
                        timerState1.val -= 1000
                        saveTimer1(timerState1.val)
                  }
                  if (currentPlayer.val === 'white' && timerState2.val !== null) {
                        timerState2.val -= 1000
                        saveTimer2(timerState2.val)
                  }
            }else{
                  if (currentPlayer.val === 'black') {
                        logicEndGame('white')
                  }else{
                        logicEndGame('black')
                  }
            }
      }, 1000);
}