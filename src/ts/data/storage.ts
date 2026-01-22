import type { Castling, ChessBoard, Coordinates } from "../types/types";
import { isCastling } from "../utilits/utilits";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function saveBoard(board: ChessBoard) {
      localStorage.setItem('board', JSON.stringify(board))
}
export function getBoard(): ChessBoard {
      const dataBoard = localStorage.getItem('board')

      if (dataBoard) {
            try {
                  return JSON.parse(dataBoard);
            } catch (e) {
                  console.warn('Ошибка чтения board из localStorage', e)
            }
      }
      return [
            ['black-rook', 'black-knight', 'black-bishop', 'black-queen', 'black-king', 'black-bishop', 'black-knight', 'black-rook'],
            ['black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns', 'black-pawns'], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            [null, null, null, null, null, null, null, null], 
            ['white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns', 'white-pawns'], 
            ['white-rook', 'white-knight', 'white-bishop', 'white-queen', 'white-king', 'white-bishop', 'white-knight', 'white-rook'], 
      ]
}
// -------------------------------------------------------------------------------
export function saveCurrentPlayer(currentPlayer: 'white' | 'black' | null){
      if (currentPlayer) {
            localStorage.setItem('currentPlayer', currentPlayer);
      }      
}
export function getCurrentPlayer(): 'white' | 'black' | null{
      const dataCurrent = localStorage.getItem('currentPlayer');
      if (dataCurrent === 'white' || dataCurrent === 'black') {
            return dataCurrent
      }
      return null
}
// -------------------------------------------------------------------------------
export function saveStartTimer(timer: number){
      if (timer) {
            localStorage.setItem('startTimer', `${timer}`);
      }      
}
export function getStartTimer(): number | null{
      const dataTimer = localStorage.getItem('startTimer');
      if (dataTimer !== null) {
            return Number(dataTimer)
      }
      return null
}
// -------------------------------------------------------------------------------
export function saveTimer1(timer: number){
      if (timer) {
            localStorage.setItem('timer1', `${timer}`);
      }      
}
export function getTimer1(): number | null{
      const dataTimer = localStorage.getItem('timer1');
      if (dataTimer !== null) {
            return Number(dataTimer)
      }
      return null
}
export function saveTimer2(timer: number){
      if (timer) {
            localStorage.setItem('timer2', `${timer}`);
      }      
}
export function getTimer2(): number | null{
      const dataTimer = localStorage.getItem('timer2');
      if (dataTimer !== null) {
            return Number(dataTimer)
      }
      return null
}
// --------------------------------------------------------------------------------
export function saveIsRunGame(end: boolean) {
      localStorage.setItem('isEndGame', JSON.stringify(end));
}
export function getIsRunGame(): boolean | null {
      const end = localStorage.getItem('isEndGame');
      return end !== null ? JSON.parse(end) : null;
}
// --------------------------------------------------------------------------------
export function saveHaveBanCastling(haveBanCustling: Castling) {
      localStorage.setItem('banCastling', JSON.stringify(haveBanCustling));
}
export function getHaveBanCastling(): Castling{
      const haveBanCustling = localStorage.getItem('banCastling');
      if (haveBanCustling) {
            const haveBanCustling2 = JSON.parse(haveBanCustling)
            if (isCastling(haveBanCustling2)) {
                  return haveBanCustling2
            }
      }

      return {
            longWhite: false,
            shortWhite: false,
            longBlack: false,
            shortBlack: false,
      }
}
// --------------------------------------------------------------------------------
export function saveEnPassant(enPassant: Coordinates | null) {
      localStorage.setItem('enPassant', JSON.stringify(enPassant));
}
export function getEnPassant(): Coordinates | null{
      const enPassant = localStorage.getItem('enPassant');
      if (enPassant) {
            return JSON.parse(enPassant)
      }
      return null
}


