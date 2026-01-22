import type { Coordinates } from "../../types/types";
import { banCastling, currentPlayer, realBoardMatrix } from "../../data/state";
import { getCoordKing, isOne_eight } from "../../utilits/utilits";
import { getInfoAttackOnKing, getInfoDefendersKing, hasCheck } from "./king-interaction";
import { optionsMoving } from "./options-moving";
import { saveHaveBanCastling } from "../../data/storage";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function hasPieces(coordinates: Coordinates): boolean{
      const limitedCoordinates = isOne_eight(coordinates)
      if(limitedCoordinates && realBoardMatrix.val[8-limitedCoordinates.y] && realBoardMatrix.val[8-limitedCoordinates.y][limitedCoordinates.x-1] !== null){
            return true
      }
      return false
}
export function hasBorder(coordinates: Coordinates): boolean{     
      if (coordinates.y > 8 || coordinates.y < 1 || coordinates.x > 8 || coordinates.x < 1) {
            return true
      }
      return false
}
export function isEnemy(coordinates: Coordinates, myColor: 'white' | 'black'): boolean{
      const limitedCoordinates = isOne_eight(coordinates);
      let reg;
      if (myColor == 'white') {
            reg = new RegExp('black');
      }else{
            reg = new RegExp('white');
      }
      if (limitedCoordinates) {
            const element = realBoardMatrix.val[8-limitedCoordinates.y][limitedCoordinates.x-1];
            if (element) {
                  return reg.test(element);
            }
      }
      return false
}
export function isValidMovesDefendersKing(startCoordinates: Coordinates, possibleCoordinates: Coordinates): boolean{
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
      if (!coordKing) {
            return false
      };
      const infoDefender = getInfoDefendersKing(coordKing);
      for (let i in infoDefender) {    
            const j = i as keyof typeof infoDefender;
            if (infoDefender[j].validMoves && infoDefender[j].coordDefenders) {
                  if (infoDefender[j].coordDefenders.x === startCoordinates.x && infoDefender[j].coordDefenders.y === startCoordinates.y) {
                        for (const i2 of infoDefender[j].validMoves) {
                              if (i2.x === possibleCoordinates.x && i2.y === possibleCoordinates.y) {
                                    return true
                              }
                        }    
                        return false
                  }
                  
            }     
      }
      return true
}
export function canKingGoTo(startCoordinates: Coordinates, coordinates: Coordinates): boolean{
      const infoAttack = getInfoAttackOnKing(coordinates);
      for (const i in infoAttack) {
            const j = i as keyof typeof infoAttack;
            if (infoAttack[j].isAttack) {
                  return false 
            }
      }
      if (hasCheck()) {
            const infoAttack = getInfoAttackOnKing(startCoordinates);
            for (const i in infoAttack) {
                  const j = i as keyof typeof infoAttack;
                  if (infoAttack[j].isAttack) {
                        if (j === 'top') {
                              if (coordinates.x === startCoordinates.x && coordinates.y === startCoordinates.y-1) {
                                    return false
                              }
                        }else if(j === 'topRight'){
                              if (coordinates.x === startCoordinates.x-1 && coordinates.y === startCoordinates.y-1) {
                                    return false
                              }
                        }else if(j === 'right'){
                              if (coordinates.x === startCoordinates.x-1 && coordinates.y === startCoordinates.y) {
                                    return false
                              }
                        }else if(j === 'botRight'){
                              if (coordinates.x === startCoordinates.x-1 && coordinates.y === startCoordinates.y+1) {
                                    return false
                              }
                        }else if(j === 'bot'){
                              if (coordinates.x === startCoordinates.x && coordinates.y === startCoordinates.y+1) {
                                    return false
                              }
                        }else if(j === 'botLeft'){
                              if (coordinates.x === startCoordinates.x+1 && coordinates.y === startCoordinates.y+1) {
                                    return false
                              }
                        }else if(j === 'left'){
                              if (coordinates.x === startCoordinates.x+1 && coordinates.y === startCoordinates.y) {
                                    return false
                              }
                        }else if(j === 'topLeft'){
                              if (coordinates.x === startCoordinates.x+1 && coordinates.y === startCoordinates.y-1) {
                                    return false
                              }
                        }
                  }
            }
      }
      return true
}
export function isMoveResolveCheck(coordinates: Coordinates): boolean{
      const coordKing = getCoordKing();
      if (!coordKing) {
            return false      
      };
      const infoAttack = getInfoAttackOnKing(coordKing);

      // количество угроз
      let numberCheck = 0;
      for (let i in infoAttack) {
            let j = i as keyof typeof infoAttack;
            if (infoAttack[j].isAttack) {
                  numberCheck += 1;
            };
      };
      
      // можно ли защитить короля 
      let canResolveCheck: boolean;
      if (numberCheck > 1) {
            canResolveCheck = false;
      }else if (numberCheck === 1) {
            canResolveCheck = true;
      }else {
            return true;
      };

      if (canResolveCheck) {
            for (let i in infoAttack) {
                  let j = i as keyof typeof infoAttack;
                  if (infoAttack[j].movesForDefenders) {
                        for (const i2 of infoAttack[j].movesForDefenders) {
                              if (i2.x === coordinates.x && i2.y === coordinates.y) {
                                    return true
                              }
                        };
                  }
            };
            return false;
      };
      return true
}

// castling
export function updateBanCastling() {
      if (realBoardMatrix.val[0][0] !== 'black-rook' || realBoardMatrix.val[0][4] !== 'black-king'){
            banCastling.longBlack = true;
            saveHaveBanCastling(banCastling)
      }
      if (realBoardMatrix.val[0][7] !== 'black-rook' || realBoardMatrix.val[0][4] !== 'black-king'){
            banCastling.shortBlack = true;
            saveHaveBanCastling(banCastling)
      }
      if (realBoardMatrix.val[7][0] !== 'white-rook' || realBoardMatrix.val[7][4] !== 'white-king'){
            banCastling.longWhite = true;
            saveHaveBanCastling(banCastling)
      }
      if (realBoardMatrix.val[7][7] !== 'white-rook' || realBoardMatrix.val[7][4] !== 'white-king'){
            banCastling.shortWhite = true;
            saveHaveBanCastling(banCastling)
      }

}
export function canLongWhiteCastling(): boolean{
      if (banCastling.longWhite) {
            return false
      }
      if (realBoardMatrix.val[7][1] !== null || realBoardMatrix.val[7][2] !== null || realBoardMatrix.val[7][3] !== null) {
            return false
      }
      for (const i in realBoardMatrix.val) {
            for (const j in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][j] !== null && /black/.test(realBoardMatrix.val[i][j])) {
                        const coord = {
                              x: Number(j) + 1,
                              y: 8 - Number(i),
                        }
                        const coord2 = isOne_eight(coord)
                        if (!coord2){
                              continue
                        }
                        const optionMoving = optionsMoving(realBoardMatrix.val[i][j], coord2)
                        for (const i of optionMoving.allMoving) {
                              if ((i.x === 2 && i.y === 1) || (i.x === 3 && i.y === 1) || (i.x === 4 && i.y === 1)) {
                                    return false
                              }
                        }
                        for (const i of optionMoving.allEating) {
                              if ((i.x === 1 && i.y === 1) || (i.x === 5 && i.y === 1)) {
                                    return false
                              }
                        }

                  }       
            }
      }
      return true
}
export function canShortWhiteCastling(): boolean{
      if (banCastling.shortWhite) {
            return false
      }
      if (realBoardMatrix.val[7][6] !== null || realBoardMatrix.val[7][5] !== null) {
            return false
      }
      for (const i in realBoardMatrix.val) {
            for (const j in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][j] !== null && /black/.test(realBoardMatrix.val[i][j])) {
                        const coord = {
                              x: Number(j) + 1,
                              y: 8 - Number(i),
                        }
                        const coord2 = isOne_eight(coord)
                        if (!coord2){
                              continue
                        }
                        const optionMoving = optionsMoving(realBoardMatrix.val[i][j], coord2)
                        for (const i of optionMoving.allMoving) {
                              if ((i.x === 7 && i.y === 1) || (i.x === 6 && i.y === 1)) {
                                    return false
                              }
                        }
                        for (const i of optionMoving.allEating) {
                              if ((i.x === 8 && i.y === 1) || (i.x === 5 && i.y === 1)) {
                                    return false
                              }
                        }

                  }       
            }
      }
      return true
}
export function canLongBlackCastling(): boolean{
      if (banCastling.longBlack) {
            return false
      }
      if (realBoardMatrix.val[0][1] !== null || realBoardMatrix.val[0][2] !== null || realBoardMatrix.val[0][3] !== null) {
            return false
      }
      for (const i in realBoardMatrix.val) {
            for (const j in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][j] !== null && /white/.test(realBoardMatrix.val[i][j])) {
                        const coord = {
                              x: Number(j) + 1,
                              y: 8 - Number(i),
                        }
                        const coord2 = isOne_eight(coord)
                        if (!coord2){
                              continue
                        }
                        const optionMoving = optionsMoving(realBoardMatrix.val[i][j], coord2)
                        for (const i of optionMoving.allMoving) {
                              if ((i.x === 2 && i.y === 8) || (i.x === 3 && i.y === 8) || (i.x === 4 && i.y === 8)) {
                                    return false
                              }
                        }
                        for (const i of optionMoving.allEating) {
                              if ((i.x === 1 && i.y === 8) || (i.x === 5 && i.y === 8)) {
                                    return false
                              }
                        }

                  }       
            }
      }
      return true
}
export function canShortBlackCastling(): boolean{
      if (banCastling.shortBlack) {
            return false
      }
      if (realBoardMatrix.val[0][6] !== null || realBoardMatrix.val[0][5] !== null) {
            return false
      }
      for (const i in realBoardMatrix.val) {
            for (const j in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][j] !== null && /white/.test(realBoardMatrix.val[i][j])) {
                        const coord = {
                              x: Number(j) + 1,
                              y: 8 - Number(i),
                        }
                        const coord2 = isOne_eight(coord)
                        if (!coord2){
                              continue
                        }
                        const optionMoving = optionsMoving(realBoardMatrix.val[i][j], coord2)
                        for (const i of optionMoving.allMoving) {
                              if ((i.x === 7 && i.y === 8) || (i.x === 6 && i.y === 8)) {
                                    return false
                              }
                        }
                        for (const i of optionMoving.allEating) {
                              
                              if ((i.x === 8 && i.y === 8) || (i.x === 5 && i.y === 8)) {
                                    console.log(1)
                                    return false
                              }
                        }

                  }       
            }
      }
      return true
}

