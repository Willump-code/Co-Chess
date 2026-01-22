import type { Pieces } from "../types/types";
import { currentPlayer } from "../data/state";
import { saveCurrentPlayer } from "../data/storage";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function changePlayer() {
      if (currentPlayer.val === 'white') {
            currentPlayer.val = 'black'
      }else{
            currentPlayer.val = 'white'
      }
      saveCurrentPlayer(currentPlayer.val)
}
export function checkActivePlayer(piece: Pieces): boolean {
      if (/white/.test(piece) ) {
            if (currentPlayer.val === 'white') {
                  return true
            } else if ((currentPlayer.val === 'black')) {
                  return false
            }
      }else if (/black/.test(piece) ) {
            if (currentPlayer.val === 'black') {
                  return true
            } else if ((currentPlayer.val === 'white')) {
                  return false
            }
      }
      return false
}