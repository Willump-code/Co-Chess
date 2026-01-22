import { currentPlayer, realBoardMatrix } from "../data/state";
import type { Castling, Coordinates, One_eight } from "../types/types"


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


// проверяет входят ли координаты в диапозон от 1 до 8
export function isOne_eight(val: {x:number, y: number}) {
      if (val.x > 8 || val.x < 1 || val.y > 8 || val.y < 1) {
            return null
      }
      return val as {x:One_eight, y:One_eight}
}

export function getCoordKing() {
      const colorKing = currentPlayer.val;
      let coordKing: Coordinates | null;
      coordKing = null;
      if (colorKing === 'white') {
            for (const i in realBoardMatrix.val) {
                  for (const j in realBoardMatrix.val[i]) {
                        if (realBoardMatrix.val[i][j] === 'white-king') {
                              const ob = {
                                    x: Number(j)+1,
                                    y: 8-Number(i),
                              }
                              if (isOne_eight(ob)) {
                                    coordKing = isOne_eight(ob)
                              }
                        }
                  }
            }
      }else if(colorKing === 'black'){
            for (const i in realBoardMatrix.val) {
                  for (const j in realBoardMatrix.val[i]) {
                        if (realBoardMatrix.val[i][j] === 'black-king') {
                              const ob = {
                                    x: Number(j)+1,
                                    y: 8-Number(i),
                              }
                              if (isOne_eight(ob)) {
                                    coordKing = isOne_eight(ob)
                              }
                        }
                  }
            }
      };
      return coordKing;
}
export function isCastling(val: unknown): val is Castling {
      if (val instanceof Object) {
            return ('longWhite' in val && 'shortWhite' in val && 'longBlack' in val && 'shortBlack' in val )
      }
      return false
}