import type { Coordinates, Pieces } from "../../types/types";
import { enPassant, realBoardMatrix } from "../../data/state";
import { saveBoard, saveEnPassant } from "../../data/storage";
import { changePlayer } from "../status-player";
import { canLongBlackCastling, canLongWhiteCastling, canShortBlackCastling, canShortWhiteCastling } from "./confines-for-moving";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function stepPieces(start: Coordinates, end: Coordinates) {
      // castling
      {
      if ((canLongBlackCastling() && start.x === 5 && start.y === 8 && end.x === 3 && end.y === 8)) {
            realBoardMatrix.val[0][0] = null;
            realBoardMatrix.val[0][4] = null;
            realBoardMatrix.val[0][3] = 'black-rook';
            realBoardMatrix.val[0][2] = 'black-king';
            saveBoard(realBoardMatrix.val)
            changePlayer()
            return
      }
      if ((canShortBlackCastling() && start.x === 5 && start.y === 8 && end.x === 7 && end.y === 8)) {
            realBoardMatrix.val[0][7] = null;
            realBoardMatrix.val[0][4] = null;
            realBoardMatrix.val[0][5] = 'black-rook';
            realBoardMatrix.val[0][6] = 'black-king';
            saveBoard(realBoardMatrix.val)
            changePlayer()
            return
      }
      if ((canLongWhiteCastling() && start.x === 5 && start.y === 1 && end.x === 3 && end.y === 1)) {
            realBoardMatrix.val[7][0] = null;
            realBoardMatrix.val[7][4] = null;
            realBoardMatrix.val[7][3] = 'white-rook';
            realBoardMatrix.val[7][2] = 'white-king';
            saveBoard(realBoardMatrix.val)
            changePlayer()
            return
      }
      if ((canShortWhiteCastling() && start.x === 5 && start.y === 1 && end.x === 7 && end.y === 1)) {
            realBoardMatrix.val[7][7] = null;
            realBoardMatrix.val[7][4] = null;
            realBoardMatrix.val[7][5] = 'white-rook';
            realBoardMatrix.val[7][6] = 'white-king';
            saveBoard(realBoardMatrix.val)
            changePlayer()
            return
      }
      }
      // en passant
      {
      if (realBoardMatrix.val[8-start.y][start.x-1] === 'white-pawns' && enPassant.val && end.y === enPassant.val.y && end.x === enPassant.val.x) {
            realBoardMatrix.val[8-end.y+1][end.x-1] = null
      }else if (realBoardMatrix.val[8-start.y][start.x-1] === 'black-pawns' && enPassant.val && end.y === enPassant.val.y && end.x === enPassant.val.x) {
            realBoardMatrix.val[8-end.y-1][end.x-1] = null
      }
      
      enPassant.val = null;
      saveEnPassant(enPassant.val)
      
      if (realBoardMatrix.val[1][0] === 'black-pawns' && start.x === 1 && start.y === 7 && end.x === 1 && end.y === 5) {
            enPassant.val = {
                  x: 1,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][1] === 'black-pawns' && start.x === 2 && start.y === 7 && end.x === 2 && end.y === 5) {
            enPassant.val = {
                  x: 2,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][2] === 'black-pawns' && start.x === 3 && start.y === 7 && end.x === 3 && end.y === 5) {
            enPassant.val = {
                  x: 3,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][3] === 'black-pawns' && start.x === 4 && start.y === 7 && end.x === 4 && end.y === 5) {
            enPassant.val = {
                  x: 4,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][4] === 'black-pawns' && start.x === 5 && start.y === 7 && end.x === 5 && end.y === 5) {
            enPassant.val = {
                  x: 5,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][5] === 'black-pawns' && start.x === 6 && start.y === 7 && end.x === 6 && end.y === 5) {
            enPassant.val = {
                  x: 6,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][6] === 'black-pawns' && start.x === 7 && start.y === 7 && end.x === 7 && end.y === 5) {
            enPassant.val = {
                  x: 7,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[1][7] === 'black-pawns' && start.x === 8 && start.y === 7 && end.x === 8 && end.y === 5) {
            enPassant.val = {
                  x: 8,
                  y: 6,
            }
            saveEnPassant(enPassant.val)
      }
      if (realBoardMatrix.val[6][0] === 'white-pawns' && start.x === 1 && start.y === 2 && end.x === 1 && end.y === 4) {
            enPassant.val = {
                  x: 1,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][1] === 'white-pawns' && start.x === 2 && start.y === 2  && end.x === 2 && end.y === 4) {
            enPassant.val = {
                  x: 2,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][2] === 'white-pawns' && start.x === 3 && start.y === 2  && end.x === 3 && end.y === 4) {
            enPassant.val = {
                  x: 3,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][3] === 'white-pawns' && start.x === 4 && start.y === 2  && end.x === 4 && end.y === 4) {
            enPassant.val = {
                  x: 4,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][4] === 'white-pawns' && start.x === 5 && start.y === 2  && end.x === 5 && end.y === 4) {
            enPassant.val = {
                  x: 5,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][5] === 'white-pawns' && start.x === 6 && start.y === 2  && end.x === 6 && end.y === 4) {
            enPassant.val = {
                  x: 6,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][6] === 'white-pawns' && start.x === 7 && start.y === 2  && end.x === 7 && end.y === 4) {
            enPassant.val = {
                  x: 7,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }else if (realBoardMatrix.val[6][7] === 'white-pawns' && start.x === 8 && start.y === 2  && end.x === 8 && end.y === 4) {
            enPassant.val = {
                  x: 8,
                  y: 3,
            }
            saveEnPassant(enPassant.val)
      }
      }

      realBoardMatrix.val[8-end.y][end.x-1] = realBoardMatrix.val[8-start.y][start.x-1];
      realBoardMatrix.val[8-start.y][start.x-1] = null;
      saveBoard(realBoardMatrix.val)
      changePlayer()
};
export function eatingPieces(coordinates: Coordinates){
      realBoardMatrix.val[8-coordinates.y][coordinates.x-1] = null;
      saveBoard(realBoardMatrix.val)
};
export async function transformationPawns(coord: Coordinates, transformPiece:Pieces) {
      realBoardMatrix.val[8-coord.y][coord.x-1] = transformPiece;
      saveBoard(realBoardMatrix.val)
}


















