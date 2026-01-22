import { currentPlayer, realBoardMatrix } from "../../data/state";
import type { Coordinates, Pieces } from "../../types/types";
import { getCoordKing, isOne_eight } from "../../utilits/utilits";
import { hasBorder, hasPieces } from "./confines-for-moving";
import { optionsMoving } from "./options-moving";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


// info
interface AttackOnKing {
      top: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      topRight: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      right: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      botRight: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      bot: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      botLeft: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      left: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      topLeft: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      knight: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      pawn: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      };
      king: {
            isAttack: boolean;
            coordAttack: Coordinates | null;
            movesForDefenders: Coordinates[] | null;
      }
}
export function getInfoAttackOnKing(coordKing: Coordinates): AttackOnKing{
      const attack: AttackOnKing = {
            top: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            topRight: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            right: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            botRight: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            bot: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            botLeft: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            left: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            topLeft: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            knight: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            pawn: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            },
            king: {
                  isAttack: false,
                  coordAttack: null,
                  movesForDefenders: null,
            }
      };
      const colorKing = currentPlayer.val;
      

      // top
      let pointer = JSON.parse(JSON.stringify(coordKing)) as Coordinates;
      pointer.y += 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-rook' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-rook' || piece === 'white-queen'))
                        ) {
                              attack.top.isAttack = true;
                              attack.top.coordAttack = { ...pointer };
                              attack.top.movesForDefenders = [];
                              while (pointer.y !== coordKing.y) {
                                    attack.top.movesForDefenders.push({ ...pointer });
                                    pointer.y -= 1;
                              }
                              attack.top.movesForDefenders.push({ ...pointer });
                        }
                  }                  
                  break;
            }
            pointer.y += 1;
      }

      // topRight
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.y += 1;
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-bishop' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-bishop' || piece === 'white-queen'))
                        ) {
                              attack.topRight.isAttack = true;
                              attack.topRight.coordAttack = { ...pointer };
                              attack.topRight.movesForDefenders = [];
                              while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                                    attack.topRight.movesForDefenders.push({ ...pointer });
                                    pointer.y -= 1;
                                    pointer.x -= 1;
                              }
                              attack.topRight.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.y += 1;
            pointer.x += 1;
      }

      // right
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-rook' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-rook' || piece === 'white-queen'))
                        ) {
                              attack.right.isAttack = true;
                              attack.right.coordAttack = { ...pointer };
                              attack.right.movesForDefenders = [];
                              while (pointer.x !== coordKing.x) {
                                    attack.right.movesForDefenders.push({ ...pointer });
                                    pointer.x -= 1;
                              }
                              attack.right.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.x += 1;
      }

      // botRight
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.y -= 1;
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-bishop' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-bishop' || piece === 'white-queen'))
                        ) {
                              attack.botRight.isAttack = true;
                              attack.botRight.coordAttack = { ...pointer };
                              attack.botRight.movesForDefenders = [];
                              while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                                    attack.botRight.movesForDefenders.push({ ...pointer });
                                    pointer.y += 1;
                                    pointer.x -= 1;
                              }
                              attack.botRight.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.y -= 1;
            pointer.x += 1;
      }

      // bot
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.y -= 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-rook' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-rook' || piece === 'white-queen'))
                        ) {
                              attack.bot.isAttack = true;
                              attack.bot.coordAttack = { ...pointer };
                              attack.bot.movesForDefenders = [];
                              while (pointer.y !== coordKing.y) {
                                    attack.bot.movesForDefenders.push({ ...pointer });
                                    pointer.y += 1;
                              }
                              attack.bot.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.y -= 1;
      }

      // botLeft
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.y -= 1;
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-bishop' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-bishop' || piece === 'white-queen'))
                        ) {
                              attack.botLeft.isAttack = true;
                              attack.botLeft.coordAttack = { ...pointer };
                              attack.botLeft.movesForDefenders = [];
                              while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                                    attack.botLeft.movesForDefenders.push({ ...pointer });
                                    pointer.y += 1;
                                    pointer.x += 1;
                              }
                              attack.botLeft.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.y -= 1;
            pointer.x -= 1;
      }

      // left
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-rook' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-rook' || piece === 'white-queen'))
                        ) {
                              attack.left.isAttack = true;
                              attack.left.coordAttack = { ...pointer };
                              attack.left.movesForDefenders = [];
                              while (pointer.x !== coordKing.x) {
                                    attack.left.movesForDefenders.push({ ...pointer });
                                    pointer.x += 1;
                              }
                              attack.left.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.x -= 1;
      }

      // topLeft
      pointer = JSON.parse(JSON.stringify(coordKing));
      pointer.y += 1;
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            if (hasPieces(pointer)) {
                  const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
                  if (piece) {
                        if (
                              (colorKing === 'white' && (piece === 'black-bishop' || piece === 'black-queen')) ||
                              (colorKing === 'black' && (piece === 'white-bishop' || piece === 'white-queen'))
                        ) {
                              attack.topLeft.isAttack = true;
                              attack.topLeft.coordAttack = { ...pointer };
                              attack.topLeft.movesForDefenders = [];
                              while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                                    attack.topLeft.movesForDefenders.push({ ...pointer });
                                    pointer.y -= 1;
                                    pointer.x += 1;
                              }
                              attack.topLeft.movesForDefenders.push({ ...pointer });
                        }
                  }
                  break;
            }
            pointer.y += 1;
            pointer.x -= 1;
      }

      // knight
      {
            // topRight
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x += 1;
                  knightCoord.y += 2;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // rightTop
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x += 2;
                  knightCoord.y += 1;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // rightBot
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x += 2;
                  knightCoord.y -= 1;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // botRight
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x += 1;
                  knightCoord.y -= 2;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // botLeft
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x -= 1;
                  knightCoord.y -= 2;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // leftBot
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x -= 2;
                  knightCoord.y -= 1;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // leftTop
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x -= 2;
                  knightCoord.y += 1;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
            // topLeft
            {
                  const knightCoord = {...coordKing};
                  knightCoord.x -= 1;
                  knightCoord.y += 2;
                  const knightCoord2 = isOne_eight(knightCoord);
                  if (knightCoord2) {
                        const piece = realBoardMatrix.val[8-knightCoord2.y][knightCoord2.x-1];
                        if (piece) {
                              if (colorKing === 'white') {
                                    if (piece === 'black-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }                              
                              }else{
                                    if (piece === 'white-knight') {
                                          attack.knight.isAttack = true
                                          attack.knight.coordAttack = {...knightCoord2};

                                          attack.knight.movesForDefenders = [];
                                          attack.knight.movesForDefenders.push({...knightCoord2});
                                    }  
                              }
                        }
                  }
            }
      }

      // pawns
      if (colorKing === 'white') {
            const left = {...coordKing};
            left.x -= 1;
            left.y += 1;
            const left2 = isOne_eight(left)
            if (left2) {
                  let piece = realBoardMatrix.val[8-left2.y][left2.x-1];
                  if (piece === 'black-pawns'){
                        attack.pawn.isAttack = true;
                        attack.pawn.coordAttack = left2;
                        attack.pawn.movesForDefenders = [];
                        attack.pawn.movesForDefenders.push(left2);
                  }
            }
            
            
            const right = {...coordKing};
            right.x += 1;
            right.y += 1;
            const right2 = isOne_eight(right)
            if (right2) {
                  let piece = realBoardMatrix.val[8-right2.y][right2.x-1];
                  if (piece === 'black-pawns'){
                        attack.pawn.isAttack = true;
                        attack.pawn.coordAttack = right2;
                        attack.pawn.movesForDefenders = [];
                        attack.pawn.movesForDefenders.push(right2);
                  }
            }
            
      }else if (colorKing === 'black') {
            const left = {...coordKing};
            left.x -= 1;
            left.y -= 1;
            const left2 = isOne_eight(left)
            if (left2) {
                  let piece = realBoardMatrix.val[8-left2.y][left2.x-1];
                  if (piece === 'white-pawns'){
                        attack.pawn.isAttack = true;
                        attack.pawn.coordAttack = left2;
                        attack.pawn.movesForDefenders = [];
                        attack.pawn.movesForDefenders.push(left2);
                  }
            }
            
            
            const right = {...coordKing};
            right.x += 1;
            right.y -= 1;
            const right2 = isOne_eight(right)
            if (right2) {
                  let piece = realBoardMatrix.val[8-right2.y][right2.x-1];
                  if (piece === 'white-pawns'){
                        attack.pawn.isAttack = true;
                        attack.pawn.coordAttack = right2;
                        attack.pawn.movesForDefenders = [];
                        attack.pawn.movesForDefenders.push(right2);
                  }
            }
      };

      // king
      if (colorKing === 'white') {
            // top
            const top = {...coordKing};
            top.y += 1;
            const top2 = isOne_eight(top)
            if (top2) {
                  let piece = realBoardMatrix.val[8-top2.y][top2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = top2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(top2);
                  }
            }
            
            // topRight
            const topRight = {...coordKing};
            topRight.x += 1;
            topRight.y += 1;
            const topRight2 = isOne_eight(topRight)
            if (topRight2) {
                  let piece = realBoardMatrix.val[8-topRight2.y][topRight2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = topRight2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(topRight2);
                  }
            }

            // right
            const right = {...coordKing};
            right.x += 1;
            const right2 = isOne_eight(right)
            if (right2) {
                  let piece = realBoardMatrix.val[8-right2.y][right2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = right2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(right2);
                  }
            }

            // botRight
            const botRight = {...coordKing};
            botRight.x += 1
            botRight.y -= 1;
            const botRight2 = isOne_eight(botRight)
            if (botRight2) {
                  let piece = realBoardMatrix.val[8-botRight2.y][botRight2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = botRight2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(botRight2);
                  }
            }

            // bot
            const bot = {...coordKing};
            bot.y -= 1;
            const bot2 = isOne_eight(bot)
            if (bot2) {
                  let piece = realBoardMatrix.val[8-bot2.y][bot2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = bot2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(bot2);
                  }
            }

            // botLeft
            const botLeft = {...coordKing};
            botLeft.x -= 1;
            botLeft.y -= 1;
            const botLeft2 = isOne_eight(botLeft)
            if (botLeft2) {
                  let piece = realBoardMatrix.val[8-botLeft2.y][botLeft2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = botLeft2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(botLeft2);
                  }
            }

            // left
            const left = {...coordKing};
            left.x -= 1;
            const left2 = isOne_eight(left)
            if (left2) {
                  let piece = realBoardMatrix.val[8-left2.y][left2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = left2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(left2);
                  }
            }

            // topLeft
            const topLeft = {...coordKing};
            topLeft.x -= 1;
            topLeft.y += 1;
            const topLeft2 = isOne_eight(topLeft)
            if (topLeft2) {
                  let piece = realBoardMatrix.val[8-topLeft2.y][topLeft2.x-1];
                  if (piece === 'black-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = topLeft2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(topLeft2);
                  }
            }
            
      }else if (colorKing === 'black') {
                        // top
            const top = {...coordKing};
            top.y += 1;
            const top2 = isOne_eight(top)
            if (top2) {
                  let piece = realBoardMatrix.val[8-top2.y][top2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = top2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(top2);
                  }
            }
            
            // topRight
            const topRight = {...coordKing};
            topRight.x += 1;
            topRight.y += 1;
            const topRight2 = isOne_eight(topRight)
            if (topRight2) {
                  let piece = realBoardMatrix.val[8-topRight2.y][topRight2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = topRight2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(topRight2);
                  }
            }

            // right
            const right = {...coordKing};
            right.x += 1;
            const right2 = isOne_eight(right)
            if (right2) {
                  let piece = realBoardMatrix.val[8-right2.y][right2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = right2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(right2);
                  }
            }

            // botRight
            const botRight = {...coordKing};
            botRight.x += 1
            botRight.y -= 1;
            const botRight2 = isOne_eight(botRight)
            if (botRight2) {
                  let piece = realBoardMatrix.val[8-botRight2.y][botRight2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = botRight2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(botRight2);
                  }
            }

            // bot
            const bot = {...coordKing};
            bot.y -= 1;
            const bot2 = isOne_eight(bot)
            if (bot2) {
                  let piece = realBoardMatrix.val[8-bot2.y][bot2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = bot2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(bot2);
                  }
            }

            // botLeft
            const botLeft = {...coordKing};
            botLeft.x -= 1;
            botLeft.y -= 1;
            const botLeft2 = isOne_eight(botLeft)
            if (botLeft2) {
                  let piece = realBoardMatrix.val[8-botLeft2.y][botLeft2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = botLeft2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(botLeft2);
                  }
            }

            // left
            const left = {...coordKing};
            left.x -= 1;
            const left2 = isOne_eight(left)
            if (left2) {
                  let piece = realBoardMatrix.val[8-left2.y][left2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = left2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(left2);
                  }
            }

            // topLeft
            const topLeft = {...coordKing};
            topLeft.x -= 1;
            topLeft.y += 1;
            const topLeft2 = isOne_eight(topLeft)
            if (topLeft2) {
                  let piece = realBoardMatrix.val[8-topLeft2.y][topLeft2.x-1];
                  if (piece === 'white-king'){
                        attack.king.isAttack = true;
                        attack.king.coordAttack = topLeft2;
                        attack.king.movesForDefenders = [];
                        attack.king.movesForDefenders.push(topLeft2);
                  }
            }
      };

      return attack
}
interface DefendersKing {
      top: {
            isDefenders: boolean;
            coordDefenders: Coordinates  | null;
            validMoves: Coordinates[] | null;
      };
      topRight: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      right: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      botRight: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      bot: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      botLeft: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      left: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
      topLeft: {
            isDefenders: boolean;
            coordDefenders: Coordinates | null;
            validMoves: Coordinates[] | null;
      };
}
export function getInfoDefendersKing(coordKing: Coordinates): DefendersKing {
      const defendersKing: DefendersKing = {
            top: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            topRight: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            right: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            botRight: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            bot: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            botLeft: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            left: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            },
            topLeft: {
                  isDefenders: false,
                  coordDefenders: null,
                  validMoves: null
            }
      }
      const colorKing = currentPlayer.val;
      

      // top
      let crossedFriend = false;
      let pointer = { ...coordKing };
      pointer.y += 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.top.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-rook' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-rook' || piece === 'white-queen'))) {
                        defendersKing.top.isDefenders = true;
                        defendersKing.top.validMoves = [];
                        while (pointer.y !== coordKing.y) {
                              defendersKing.top.validMoves.push({ ...pointer });
                              pointer.y -= 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y += 1;
      }

      // topRight
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.y += 1;
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.topRight.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-bishop' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-bishop' || piece === 'white-queen'))) {
                        defendersKing.topRight.isDefenders = true;
                        defendersKing.topRight.validMoves = [];
                        while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                              defendersKing.topRight.validMoves.push({ ...pointer });
                              pointer.y -= 1;
                              pointer.x -= 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y += 1;
            pointer.x += 1;
      }

      // right
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.right.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-rook' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-rook' || piece === 'white-queen'))) {
                        defendersKing.right.isDefenders = true;
                        defendersKing.right.validMoves = [];
                        while (pointer.x !== coordKing.x) {
                              defendersKing.right.validMoves.push({ ...pointer });
                              pointer.x -= 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.x += 1;
      }

      // botRight
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.y -= 1;
      pointer.x += 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.botRight.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-bishop' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-bishop' || piece === 'white-queen'))) {
                        defendersKing.botRight.isDefenders = true;
                        defendersKing.botRight.validMoves = [];
                        while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                              defendersKing.botRight.validMoves.push({ ...pointer });
                              pointer.y += 1;
                              pointer.x -= 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y -= 1;
            pointer.x += 1;
      }

      // bot
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.y -= 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.bot.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-rook' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-rook' || piece === 'white-queen'))) {
                        defendersKing.bot.isDefenders = true;
                        defendersKing.bot.validMoves = [];
                        while (pointer.y !== coordKing.y) {
                              defendersKing.bot.validMoves.push({ ...pointer });
                              pointer.y += 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y -= 1;
      }

      // botLeft
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.y -= 1;
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.botLeft.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-bishop' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-bishop' || piece === 'white-queen'))) {
                        defendersKing.botLeft.isDefenders = true;
                        defendersKing.botLeft.validMoves = [];
                        while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                              defendersKing.botLeft.validMoves.push({ ...pointer });
                              pointer.y += 1;
                              pointer.x += 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y -= 1;
            pointer.x -= 1;
      }

      // left
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.left.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-rook' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-rook' || piece === 'white-queen'))) {
                        defendersKing.left.isDefenders = true;
                        defendersKing.left.validMoves = [];
                        while (pointer.x !== coordKing.x) {
                              defendersKing.left.validMoves.push({ ...pointer });
                              pointer.x += 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.x -= 1;
      }

      // topLeft
      crossedFriend = false;
      pointer = { ...coordKing };
      pointer.y += 1;
      pointer.x -= 1;
      while (!hasBorder(pointer)) {
            const piece = realBoardMatrix.val[8-pointer.y][pointer.x-1];
            if (piece) {
                  if (!crossedFriend) {
                  if ((colorKing === 'white' && /white/.test(piece)) || (colorKing === 'black' && /black/.test(piece))) {
                        defendersKing.topLeft.coordDefenders = { ...pointer };
                        crossedFriend = true;
                  } else { break; }
                  } else {
                  if ((colorKing === 'white' && /black/.test(piece) && (piece === 'black-bishop' || piece === 'black-queen')) ||
                        (colorKing === 'black' && /white/.test(piece) && (piece === 'white-bishop' || piece === 'white-queen'))) {
                        defendersKing.topLeft.isDefenders = true;
                        defendersKing.topLeft.validMoves = [];
                        while (pointer.y !== coordKing.y && pointer.x !== coordKing.x) {
                              defendersKing.topLeft.validMoves.push({ ...pointer });
                              pointer.y -= 1;
                              pointer.x += 1;
                        }
                        break;
                  } else { break; }
                  }
            }
            pointer.y += 1;
            pointer.x -= 1;
      }

      return defendersKing;
}


// checks
export function hasCheck(){
      const coordKing = getCoordKing();
      if (!coordKing) {
            return false
      };
      const infoAttack = getInfoAttackOnKing(coordKing);
      for (const i in infoAttack) {
            const j = i as keyof typeof infoAttack;
            if (infoAttack[j].isAttack) {
                  return true
            }
      }
      return false
}
type AllInfoEnemyPiece = {
      piece: Pieces;
      coord: Coordinates;
}[];
export function hasCheckMate() {
      const allInfoEnemyPiece: AllInfoEnemyPiece = [];
      for (const i in realBoardMatrix.val) {
            for (const i2 in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][i2] !== null) {
                        const color = currentPlayer.val;
                        if (color === 'white') {
                              if (/black/.test(realBoardMatrix.val[i][i2])) {
                                    continue
                              }
                        }else if(color === 'black'){
                              if (/white/.test(realBoardMatrix.val[i][i2])) {
                                    continue
                              }
                        }
                        const coord2 = {
                              x: Number(i2) + 1,
                              y: 8 - Number(i),
                        }
                        const coord3 = isOne_eight(coord2);
                        if (coord3) {
                              allInfoEnemyPiece.push({
                                    piece: realBoardMatrix.val[i][i2],
                                    coord: coord3,
                              })
                        }
                        
                  }
            }
      }

      
      for (const i of allInfoEnemyPiece) {
            const allOptions = optionsMoving(i.piece, i.coord);
            if (allOptions.allMoving.length > 0) {
                  return false
            }
            if (allOptions.allEating.length > 0) {
                  return false
            }
      }
      if (hasCheck()) {
            return true
      }
      return false
}
export function hasStaleMate() {
      const allInfoEnemyPiece: AllInfoEnemyPiece = [];
      for (const i in realBoardMatrix.val) {
            for (const i2 in realBoardMatrix.val[i]) {
                  if (realBoardMatrix.val[i][i2] !== null) {
                        const color = currentPlayer.val;
                        if (color === 'white') {
                              if (/black/.test(realBoardMatrix.val[i][i2])) {
                                    continue
                              }
                        }else if(color === 'black'){
                              if (/white/.test(realBoardMatrix.val[i][i2])) {
                                    continue
                              }
                        }
                        const coord2 = {
                              x: Number(i2) + 1,
                              y: 8 - Number(i),
                        }
                        const coord3 = isOne_eight(coord2);
                        if (coord3) {
                              allInfoEnemyPiece.push({
                                    piece: realBoardMatrix.val[i][i2],
                                    coord: coord3,
                              })
                        }
                        
                  }
            }
      }

      
      for (const i of allInfoEnemyPiece) {
            const allOptions = optionsMoving(i.piece, i.coord);
            if (allOptions.allMoving.length > 0) {
                  return false
            }
            if (allOptions.allEating.length > 0) {
                  return false
            }
      }
      if (!hasCheck()) {
            return true
      }
      return false
}