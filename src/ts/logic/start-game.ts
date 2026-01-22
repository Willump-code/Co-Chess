import { banCastling, currentPlayer, enPassant, isRunGame, realBoardMatrix, startTimerState, timerState1, timerState2 } from "../data/state";
import { getBoard, getIsRunGame, getStartTimer, saveBoard, saveCurrentPlayer,  saveEnPassant,  saveHaveBanCastling, saveIsRunGame, saveStartTimer, saveTimer1, saveTimer2 } from "../data/storage";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function logicStartGame() {    
      enPassant.val = null
      saveEnPassant(enPassant.val)

      banCastling.longWhite = false;
      banCastling.shortWhite = false;
      banCastling.longBlack = false;
      banCastling.shortBlack = false;
      saveHaveBanCastling(banCastling)
      saveBoard([
            ['black-rook', 'black-knight', 'black-bishop', 'black-queen', 'black-king', 'black-bishop', 'black-knight', 'black-rook'],
            ['black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns'], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            ['white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns'], 
            ['white-rook', 'white-knight', 'white-bishop', 'white-queen', 'white-king', 'white-bishop', 'white-knight', 'white-rook'], 
      ]);
      realBoardMatrix.val = getBoard();
      saveCurrentPlayer('white');
      currentPlayer.val = 'white';
      if (startTimerState.val) {
            saveTimer1(startTimerState.val)
            saveTimer2(startTimerState.val)
            timerState1.val = startTimerState.val;
            timerState2.val = startTimerState.val;
      }else{
            saveStartTimer(600_000)
            startTimerState.val = getStartTimer()
            if (startTimerState.val) {
                  saveTimer1(startTimerState.val)
                  saveTimer2(startTimerState.val)
                  timerState1.val = startTimerState.val;
                  timerState2.val = startTimerState.val;
            }
      }
      saveIsRunGame(true)
      isRunGame.val = getIsRunGame()
};