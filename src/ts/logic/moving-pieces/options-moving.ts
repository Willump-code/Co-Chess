import { enPassant } from "../../data/state";
import type { AllOptions, Coordinates, Pieces } from "../../types/types";
import { isOne_eight } from "../../utilits/utilits";
import { hasBorder, hasPieces, canKingGoTo, isEnemy, isValidMovesDefendersKing, isMoveResolveCheck, canLongWhiteCastling, canShortWhiteCastling, canLongBlackCastling, canShortBlackCastling } from "./confines-for-moving";
import { hasCheck } from "./king-interaction";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function optionsMoving(piece: Pieces, coordinates: Coordinates): AllOptions{
      const allOptions: AllOptions = {
            allMoving: [],
            allEating: [],
      };
      
      switch (piece) {
            // pawns
            case 'white-pawns': {
                  // steps
                        const normalStep = isOne_eight({x: coordinates.x, y: coordinates.y+1});  
                        if (normalStep && !hasPieces(normalStep) && !hasBorder(normalStep) && isValidMovesDefendersKing(coordinates, {...normalStep})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...normalStep})) {
                                    allOptions.allMoving.push(normalStep);
                              }
                              if (coordinates.y == 2){
                                    const bigStep = isOne_eight({x: coordinates.x, y: coordinates.y+2});
                                    if (bigStep && !hasPieces(bigStep) && !hasBorder(bigStep) && isValidMovesDefendersKing(coordinates, {...bigStep})) {
                                          if (!hasCheck() || hasCheck() && isMoveResolveCheck({...bigStep})) {
                                                allOptions.allMoving.push(bigStep);
                                          }
                                    }
                              }
                        }

                        // en passant
                        const leftStep = isOne_eight({x: coordinates.x-1, y: coordinates.y+1});
                        if (leftStep && leftStep.x === enPassant.val?.x && leftStep.y === enPassant.val?.y) {
                              allOptions.allMoving.push(leftStep)
                        }
                        const rightStep = isOne_eight({x: coordinates.x+1, y: coordinates.y+1});
                        if (rightStep && rightStep.x === enPassant.val?.x && rightStep.y === enPassant.val?.y) {
                              allOptions.allMoving.push(rightStep)
                        }
                        

                  // eats
                        const leftEat = isOne_eight({x: coordinates.x-1, y: coordinates.y+1});
                        if (leftEat && hasPieces(leftEat) && isEnemy(leftEat, "white") && isValidMovesDefendersKing(coordinates, {...leftEat})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftEat})) {
                                    allOptions.allEating.push(leftEat);
                              }
                        }
                        const rightEat = isOne_eight({x: coordinates.x+1, y: coordinates.y+1});
                        if (rightEat && hasPieces(rightEat) && isEnemy(rightEat, "white") && isValidMovesDefendersKing(coordinates, {...rightEat})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightEat})) {
                                    allOptions.allEating.push(rightEat)
                              }
                        }

                  return allOptions
            }
            case 'black-pawns': {
                  // steps
                        const normalStep = isOne_eight({x: coordinates.x, y: coordinates.y-1});
                        if (normalStep && !hasPieces(normalStep) && !hasBorder(normalStep) && isValidMovesDefendersKing(coordinates, {...normalStep})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...normalStep})) {
                                    allOptions.allMoving.push(normalStep);
                              }
                              if (coordinates.y == 7){         
                                    const bigStep = isOne_eight({x: coordinates.x, y: coordinates.y-2}); 
                                    if (bigStep && !hasPieces(bigStep) && !hasBorder(bigStep) && isValidMovesDefendersKing(coordinates, {...bigStep})) {
                                          if (!hasCheck() || hasCheck() && isMoveResolveCheck({...bigStep})) {
                                                allOptions.allMoving.push(bigStep);
                                          }
                                    } 
                              }
                        }

                        // en passant
                        const leftStep = isOne_eight({x: coordinates.x+1, y: coordinates.y-1});
                        if (leftStep && leftStep.x === enPassant.val?.x && leftStep.y === enPassant.val?.y) {
                              allOptions.allMoving.push(leftStep)
                        }
                        const rightStep = isOne_eight({x: coordinates.x-1, y: coordinates.y-1});
                        if (rightStep && rightStep.x === enPassant.val?.x && rightStep.y === enPassant.val?.y) {
                              allOptions.allMoving.push(rightStep)
                        }


                  // eats
                        const leftEat = isOne_eight({x: coordinates.x+1, y: coordinates.y-1});
                        if (leftEat && hasPieces(leftEat) && isEnemy(leftEat, "black") && isValidMovesDefendersKing(coordinates, {...leftEat})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftEat})) {
                                    allOptions.allEating.push(leftEat)
                              }
                        }
                        const rightEat = isOne_eight({x: coordinates.x-1, y: coordinates.y-1});
                        if (rightEat && hasPieces(rightEat) && isEnemy(rightEat, "black") && isValidMovesDefendersKing(coordinates, {...rightEat})) {
                              if (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightEat})) {
                                    allOptions.allEating.push(rightEat)
                              }
                        }
                  
                  return allOptions
            }

            // rook
            case 'white-rook': {
                  // top
                  let topPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        topPointer.y += 1
                        if (hasBorder(topPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...topPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...topPointer})) {
                              break
                        }
                        if (hasPieces(topPointer)) {
                              if (isEnemy(topPointer, "white") && isValidMovesDefendersKing(coordinates, {...topPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(topPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topPointer)));
                  } while (!hasPieces(topPointer) && !hasBorder(topPointer) && isValidMovesDefendersKing(coordinates, {...topPointer}));

                  // bot
                  let botPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        botPointer.y -= 1
                        if (hasBorder(botPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...botPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...botPointer})) {
                              break
                        }
                        if (hasPieces(botPointer)) {
                              if (isEnemy(botPointer, "white") && isValidMovesDefendersKing(coordinates, {...botPointer})){
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(botPointer)));
                              }; 
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botPointer)));
                  } while (!hasPieces(botPointer) && !hasBorder(botPointer) && isValidMovesDefendersKing(coordinates, {...botPointer}));

                  // left
                  let leftPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        leftPointer.x -= 1
                        if (hasBorder(leftPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...leftPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                              break
                        }
                        if (hasPieces(leftPointer)) {
                              if ( isEnemy(leftPointer, "white") && isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(leftPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(leftPointer)));
                  } while (!hasPieces(leftPointer) && !hasBorder(leftPointer) && isValidMovesDefendersKing(coordinates, {...leftPointer}));

                  // right
                  let rightPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        rightPointer.x += 1
                        if (hasBorder(rightPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...rightPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                              break
                        }
                        if (hasPieces(rightPointer)) {
                              if (isEnemy(rightPointer, "white") && isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(rightPointer)));
                              }     
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(rightPointer)));                        
                  } while (!hasPieces(rightPointer) && !hasBorder(rightPointer) && isValidMovesDefendersKing(coordinates, {...rightPointer}));


                  return allOptions
            }
            case 'black-rook': {
                  // top
                  let topPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        topPointer.y += 1;
                        if (hasBorder(topPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...topPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...topPointer})) {
                              break
                        }
                        if (hasPieces(topPointer)) {
                              if (isEnemy(topPointer, "black") && isValidMovesDefendersKing(coordinates, {...topPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(topPointer)));
                              }   
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topPointer)));
                  } while (!hasPieces(topPointer) && !hasBorder(topPointer) && isValidMovesDefendersKing(coordinates, {...topPointer}));

                  // bot
                  let botPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        botPointer.y -= 1
                        if (hasBorder(botPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...botPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...botPointer})) {
                              break
                        }
                        if (hasPieces(botPointer)) {
                              if (isEnemy(botPointer, "black") && isValidMovesDefendersKing(coordinates, {...botPointer})){
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(botPointer)));
                              }; 
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botPointer)));
                  } while (!hasPieces(botPointer) && !hasBorder(botPointer) && isValidMovesDefendersKing(coordinates, {...botPointer}));

                  // left
                  let leftPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        leftPointer.x -= 1
                        if (hasBorder(leftPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...leftPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                              break
                        }
                        if (hasPieces(leftPointer)) {
                              if ( isEnemy(leftPointer, "black") && isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(leftPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(leftPointer)));
                  } while (!hasPieces(leftPointer) && !hasBorder(leftPointer) && isValidMovesDefendersKing(coordinates, {...leftPointer}));

                  // right
                  let rightPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        rightPointer.x += 1
                        if (hasBorder(rightPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...rightPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                              break
                        }
                        if (hasPieces(rightPointer)) {
                              if (isEnemy(rightPointer, "black") && isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(rightPointer)));
                              }     
                              break
                        }

                        allOptions.allMoving.push(JSON.parse(JSON.stringify(rightPointer)));                        
                  } while (!hasPieces(rightPointer) && !hasBorder(rightPointer) && isValidMovesDefendersKing(coordinates, {...rightPointer}));

                  
                  return allOptions
            }

            // knight
            case 'white-knight': {
                  const topRight: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  topRight.x += 1;
                  topRight.y += 2;
                  if (!hasBorder(topRight) && isValidMovesDefendersKing(coordinates, {...topRight}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...topRight}))) {
                        if (hasPieces(topRight)) {
                              if (isEnemy(topRight, 'white')) {
                                    allOptions.allEating.push(topRight)
                              }
                        } else{
                              allOptions.allMoving.push(topRight)
                        }
                        
                  }

                  const rightTop: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  rightTop.x += 2;
                  rightTop.y += 1;
                  if (!hasBorder(rightTop) && isValidMovesDefendersKing(coordinates, {...rightTop}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightTop}))) {
                        if (hasPieces(rightTop)) {
                              if (isEnemy(rightTop, 'white')) {
                                    allOptions.allEating.push(rightTop)
                              }
                        }else{
                              allOptions.allMoving.push(rightTop)
                        }
                  }

                  const rightBot: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  rightBot.x += 2;
                  rightBot.y -= 1;
                  if (!hasBorder(rightBot) && isValidMovesDefendersKing(coordinates, {...rightBot}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightBot}))) {
                        if (hasPieces(rightBot)) {
                              if (isEnemy(rightBot, 'white')) {
                                    allOptions.allEating.push(rightBot)
                              }
                        }else{
                               allOptions.allMoving.push(rightBot)
                        }
                       
                  }
                  
                  const botRight: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  botRight.x += 1;
                  botRight.y -= 2;
                  if (!hasBorder(botRight) && isValidMovesDefendersKing(coordinates, {...botRight}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...botRight}))) {
                        if (hasPieces(botRight)) {
                              if (isEnemy(botRight, 'white')) {
                                    allOptions.allEating.push(botRight)
                              }
                        }else{
                              allOptions.allMoving.push(botRight)
                        }
                        
                  }
                  
                  const botLeft: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  botLeft.x -= 1;
                  botLeft.y -= 2;
                  if (!hasBorder(botLeft) && isValidMovesDefendersKing(coordinates, {...botLeft}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...botLeft}))) {
                        if (hasPieces(botLeft)) {
                              if (isEnemy(botLeft, 'white')) {
                                    allOptions.allEating.push(botLeft)
                              }
                        }else{
                              allOptions.allMoving.push(botLeft)
                        }
                        
                  }

                  const leftBot: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  leftBot.x -= 2;
                  leftBot.y -= 1;
                  if (!hasBorder(leftBot) && isValidMovesDefendersKing(coordinates, {...leftBot}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftBot}))) {
                        if (hasPieces(leftBot)) {
                              if (isEnemy(leftBot, 'white')) {
                                    allOptions.allEating.push(leftBot)
                              }
                        }else{
                              allOptions.allMoving.push(leftBot)
                        }
                        
                  }

                  const leftTop: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  leftTop.x -= 2;
                  leftTop.y += 1;
                  if (!hasBorder(leftTop) && isValidMovesDefendersKing(coordinates, {...leftTop}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftTop}))) {
                        if (hasPieces(leftTop)) {
                              if (isEnemy(leftTop, 'white')) {
                                    allOptions.allEating.push(leftTop)
                              }
                        }else{
                              allOptions.allMoving.push(leftTop)
                        }
                        
                  }

                  const topLeft: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  topLeft.x -= 1;
                  topLeft.y += 2;
                  if (!hasBorder(topLeft) && isValidMovesDefendersKing(coordinates, {...topLeft}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...topLeft}))) {
                        if (hasPieces(topLeft)) {
                              if (isEnemy(topLeft, 'white')) {
                                    allOptions.allEating.push(topLeft)
                              }
                        }else{
                              allOptions.allMoving.push(topLeft)
                        }
                        
                  }
                  return allOptions
            }
            case 'black-knight': {
                  const topRight: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  topRight.x += 1;
                  topRight.y += 2;
                  if (!hasBorder(topRight) && isValidMovesDefendersKing(coordinates, {...topRight}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...topRight}))) {
                        if (hasPieces(topRight)) {
                              if (isEnemy(topRight, 'black')) {
                                    allOptions.allEating.push(topRight)
                              }
                        } else{
                              allOptions.allMoving.push(topRight)
                        }
                        
                  }

                  const rightTop: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  rightTop.x += 2;
                  rightTop.y += 1;
                  if (!hasBorder(rightTop) && isValidMovesDefendersKing(coordinates, {...rightTop}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightTop}))) {
                        if (hasPieces(rightTop)) {
                              if (isEnemy(rightTop, 'black')) {
                                    allOptions.allEating.push(rightTop)
                              }
                        }else{
                              allOptions.allMoving.push(rightTop)
                        }
                  }

                  const rightBot: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  rightBot.x += 2;
                  rightBot.y -= 1;
                  if (!hasBorder(rightBot) && isValidMovesDefendersKing(coordinates, {...rightBot}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...rightBot}))) {
                        if (hasPieces(rightBot)) {
                              if (isEnemy(rightBot, 'black')) {
                                    allOptions.allEating.push(rightBot)
                              }
                        }else{
                               allOptions.allMoving.push(rightBot)
                        }
                       
                  }
                  
                  const botRight: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  botRight.x += 1;
                  botRight.y -= 2;
                  if (!hasBorder(botRight) && isValidMovesDefendersKing(coordinates, {...botRight}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...botRight}))) {
                        if (hasPieces(botRight)) {
                              if (isEnemy(botRight, 'black')) {
                                    allOptions.allEating.push(botRight)
                              }
                        }else{
                              allOptions.allMoving.push(botRight)
                        }
                        
                  }
                  
                  const botLeft: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  botLeft.x -= 1;
                  botLeft.y -= 2;
                  if (!hasBorder(botLeft) && isValidMovesDefendersKing(coordinates, {...botLeft}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...botLeft}))) {
                        if (hasPieces(botLeft)) {
                              if (isEnemy(botLeft, 'black')) {
                                    allOptions.allEating.push(botLeft)
                              }
                        }else{
                              allOptions.allMoving.push(botLeft)
                        }
                        
                  }

                  const leftBot: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  leftBot.x -= 2;
                  leftBot.y -= 1;
                  if (!hasBorder(leftBot) && isValidMovesDefendersKing(coordinates, {...leftBot}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftBot}))) {
                        if (hasPieces(leftBot)) {
                              if (isEnemy(leftBot, 'black')) {
                                    allOptions.allEating.push(leftBot)
                              }
                        }else{
                              allOptions.allMoving.push(leftBot)
                        }
                        
                  }

                  const leftTop: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  leftTop.x -= 2;
                  leftTop.y += 1;
                  if (!hasBorder(leftTop) && isValidMovesDefendersKing(coordinates, {...leftTop}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...leftTop}))) {
                        if (hasPieces(leftTop)) {
                              if (isEnemy(leftTop, 'black')) {
                                    allOptions.allEating.push(leftTop)
                              }
                        }else{
                              allOptions.allMoving.push(leftTop)
                        }
                        
                  }

                  const topLeft: Coordinates = JSON.parse(JSON.stringify(coordinates));
                  topLeft.x -= 1;
                  topLeft.y += 2;
                  if (!hasBorder(topLeft) && isValidMovesDefendersKing(coordinates, {...topLeft}) && (!hasCheck() || hasCheck() && isMoveResolveCheck({...topLeft}))) {
                        if (hasPieces(topLeft)) {
                              if (isEnemy(topLeft, 'black')) {
                                    allOptions.allEating.push(topLeft)
                              }
                        }else{
                              allOptions.allMoving.push(topLeft)
                        }
                        
                  }
                  return allOptions
            }

            // bishop
            case 'white-bishop': {
                  // top-right
                  let topRightPointer = JSON.parse(JSON.stringify(coordinates));
                  topRightPointer.x += 1;
                  topRightPointer.y += 1;
                  while (!hasBorder(topRightPointer) && isValidMovesDefendersKing(coordinates, { ...topRightPointer })) {
                        if (hasPieces(topRightPointer) && !isEnemy(topRightPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topRightPointer })) {
                              topRightPointer.x += 1;
                              topRightPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topRightPointer) && isEnemy(topRightPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topRightPointer)));
                        topRightPointer.x += 1;
                        topRightPointer.y += 1;
                  }

                  // bot-right
                  let botRightPointer = JSON.parse(JSON.stringify(coordinates));
                  botRightPointer.x += 1;
                  botRightPointer.y -= 1;
                  while (!hasBorder(botRightPointer) && isValidMovesDefendersKing(coordinates, { ...botRightPointer })) {
                        if (hasPieces(botRightPointer) && !isEnemy(botRightPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botRightPointer })) {
                              botRightPointer.x += 1;
                              botRightPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botRightPointer) && isEnemy(botRightPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botRightPointer)));
                        botRightPointer.x += 1;
                        botRightPointer.y -= 1;
                  }

                  // bot-left
                  let botLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  botLeftPointer.x -= 1;
                  botLeftPointer.y -= 1;
                  while (!hasBorder(botLeftPointer) && isValidMovesDefendersKing(coordinates, { ...botLeftPointer })) {
                        if (hasPieces(botLeftPointer) && !isEnemy(botLeftPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botLeftPointer })) {
                              botLeftPointer.x -= 1;
                              botLeftPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botLeftPointer) && isEnemy(botLeftPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botLeftPointer)));
                        botLeftPointer.x -= 1;
                        botLeftPointer.y -= 1;
                  }

                  // top-left
                  let topLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  topLeftPointer.x -= 1;
                  topLeftPointer.y += 1;
                  while (!hasBorder(topLeftPointer) && isValidMovesDefendersKing(coordinates, { ...topLeftPointer })) {
                        if (hasPieces(topLeftPointer) && !isEnemy(topLeftPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topLeftPointer })) {
                              topLeftPointer.x -= 1;
                              topLeftPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topLeftPointer) && isEnemy(topLeftPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topLeftPointer)));
                        topLeftPointer.x -= 1;
                        topLeftPointer.y += 1;
                  }

                  return allOptions;
            }
            case 'black-bishop': {
                  // top-right
                  let topRightPointer = JSON.parse(JSON.stringify(coordinates));
                  topRightPointer.x += 1;
                  topRightPointer.y += 1;
                  while (!hasBorder(topRightPointer) && isValidMovesDefendersKing(coordinates, { ...topRightPointer })) {
                        if (hasPieces(topRightPointer) && !isEnemy(topRightPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topRightPointer })) {
                              topRightPointer.x += 1;
                              topRightPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topRightPointer) && isEnemy(topRightPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topRightPointer)));
                        topRightPointer.x += 1;
                        topRightPointer.y += 1;
                  }

                  // bot-right
                  let botRightPointer = JSON.parse(JSON.stringify(coordinates));
                  botRightPointer.x += 1;
                  botRightPointer.y -= 1;
                  while (!hasBorder(botRightPointer) && isValidMovesDefendersKing(coordinates, { ...botRightPointer })) {
                        if (hasPieces(botRightPointer) && !isEnemy(botRightPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botRightPointer })) {
                              botRightPointer.x += 1;
                              botRightPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botRightPointer) && isEnemy(botRightPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botRightPointer)));
                        botRightPointer.x += 1;
                        botRightPointer.y -= 1;
                  }

                  // bot-left
                  let botLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  botLeftPointer.x -= 1;
                  botLeftPointer.y -= 1;
                  while (!hasBorder(botLeftPointer) && isValidMovesDefendersKing(coordinates, { ...botLeftPointer })) {
                        if (hasPieces(botLeftPointer) && !isEnemy(botLeftPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botLeftPointer })) {
                              botLeftPointer.x -= 1;
                              botLeftPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botLeftPointer) && isEnemy(botLeftPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botLeftPointer)));
                        botLeftPointer.x -= 1;
                        botLeftPointer.y -= 1;
                  }

                  // top-left
                  let topLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  topLeftPointer.x -= 1;
                  topLeftPointer.y += 1;
                  while (!hasBorder(topLeftPointer) && isValidMovesDefendersKing(coordinates, { ...topLeftPointer })) {
                        if (hasPieces(topLeftPointer) && !isEnemy(topLeftPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topLeftPointer })) {
                              topLeftPointer.x -= 1;
                              topLeftPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topLeftPointer) && isEnemy(topLeftPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topLeftPointer)));
                        topLeftPointer.x -= 1;
                        topLeftPointer.y += 1;
                  }

                  return allOptions;
            }

            // queen
            case 'white-queen': {
                  // top
                  let topPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        topPointer.y += 1
                        if (hasBorder(topPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...topPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...topPointer})) {
                              break
                        }
                        if (hasPieces(topPointer)) {
                              if (isEnemy(topPointer, "white") && isValidMovesDefendersKing(coordinates, {...topPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(topPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topPointer)));
                  } while (!hasPieces(topPointer) && !hasBorder(topPointer) && isValidMovesDefendersKing(coordinates, {...topPointer}));

                  // bot
                  let botPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        botPointer.y -= 1
                        if (hasBorder(botPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...botPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...botPointer})) {
                              break
                        }
                        if (hasPieces(botPointer)) {
                              if (isEnemy(botPointer, "white") && isValidMovesDefendersKing(coordinates, {...botPointer})){
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(botPointer)));
                              }; 
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botPointer)));
                  } while (!hasPieces(botPointer) && !hasBorder(botPointer) && isValidMovesDefendersKing(coordinates, {...botPointer}));

                  // left
                  let leftPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        leftPointer.x -= 1
                        if (hasBorder(leftPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...leftPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                              break
                        }
                        if (hasPieces(leftPointer)) {
                              if ( isEnemy(leftPointer, "white") && isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(leftPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(leftPointer)));
                  } while (!hasPieces(leftPointer) && !hasBorder(leftPointer) && isValidMovesDefendersKing(coordinates, {...leftPointer}));

                  // right
                  let rightPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        rightPointer.x += 1
                        if (hasBorder(rightPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...rightPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                              break
                        }
                        if (hasPieces(rightPointer)) {
                              if (isEnemy(rightPointer, "white") && isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(rightPointer)));
                              }     
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(rightPointer)));                        
                  } while (!hasPieces(rightPointer) && !hasBorder(rightPointer) && isValidMovesDefendersKing(coordinates, {...rightPointer}));

                  // top-right
                  let topRightPointer = JSON.parse(JSON.stringify(coordinates));
                  topRightPointer.x += 1;
                  topRightPointer.y += 1;
                  while (!hasBorder(topRightPointer) && isValidMovesDefendersKing(coordinates, { ...topRightPointer })) {
                        if (hasPieces(topRightPointer) && !isEnemy(topRightPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topRightPointer })) {
                              topRightPointer.x += 1;
                              topRightPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topRightPointer) && isEnemy(topRightPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topRightPointer)));
                        topRightPointer.x += 1;
                        topRightPointer.y += 1;
                  }

                  // bot-right
                  let botRightPointer = JSON.parse(JSON.stringify(coordinates));
                  botRightPointer.x += 1;
                  botRightPointer.y -= 1;
                  while (!hasBorder(botRightPointer) && isValidMovesDefendersKing(coordinates, { ...botRightPointer })) {
                        if (hasPieces(botRightPointer) && !isEnemy(botRightPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botRightPointer })) {
                              botRightPointer.x += 1;
                              botRightPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botRightPointer) && isEnemy(botRightPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botRightPointer)));
                        botRightPointer.x += 1;
                        botRightPointer.y -= 1;
                  }

                  // bot-left
                  let botLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  botLeftPointer.x -= 1;
                  botLeftPointer.y -= 1;
                  while (!hasBorder(botLeftPointer) && isValidMovesDefendersKing(coordinates, { ...botLeftPointer })) {
                        if (hasPieces(botLeftPointer) && !isEnemy(botLeftPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botLeftPointer })) {
                              botLeftPointer.x -= 1;
                              botLeftPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botLeftPointer) && isEnemy(botLeftPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botLeftPointer)));
                        botLeftPointer.x -= 1;
                        botLeftPointer.y -= 1;
                  }

                  // top-left
                  let topLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  topLeftPointer.x -= 1;
                  topLeftPointer.y += 1;
                  while (!hasBorder(topLeftPointer) && isValidMovesDefendersKing(coordinates, { ...topLeftPointer })) {
                        if (hasPieces(topLeftPointer) && !isEnemy(topLeftPointer, 'white')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topLeftPointer })) {
                              topLeftPointer.x -= 1;
                              topLeftPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topLeftPointer) && isEnemy(topLeftPointer, 'white')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topLeftPointer)));
                        topLeftPointer.x -= 1;
                        topLeftPointer.y += 1;
                  }

                  return allOptions;

            }
            case 'black-queen': {
                  // top
                  let topPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        topPointer.y += 1;
                        if (hasBorder(topPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...topPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...topPointer})) {
                              break
                        }
                        if (hasPieces(topPointer)) {
                              if (isEnemy(topPointer, "black") && isValidMovesDefendersKing(coordinates, {...topPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(topPointer)));
                              }   
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topPointer)));
                  } while (!hasPieces(topPointer) && !hasBorder(topPointer) && isValidMovesDefendersKing(coordinates, {...topPointer}));

                  // bot
                  let botPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        botPointer.y -= 1
                        if (hasBorder(botPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...botPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...botPointer})) {
                              break
                        }
                        if (hasPieces(botPointer)) {
                              if (isEnemy(botPointer, "black") && isValidMovesDefendersKing(coordinates, {...botPointer})){
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(botPointer)));
                              }; 
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botPointer)));
                  } while (!hasPieces(botPointer) && !hasBorder(botPointer) && isValidMovesDefendersKing(coordinates, {...botPointer}));

                  // left
                  let leftPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        leftPointer.x -= 1
                        if (hasBorder(leftPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...leftPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                              break
                        }
                        if (hasPieces(leftPointer)) {
                              if ( isEnemy(leftPointer, "black") && isValidMovesDefendersKing(coordinates, {...leftPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(leftPointer)));
                              }
                              break
                        }
                        
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(leftPointer)));
                  } while (!hasPieces(leftPointer) && !hasBorder(leftPointer) && isValidMovesDefendersKing(coordinates, {...leftPointer}));

                  // right
                  let rightPointer:Coordinates = JSON.parse(JSON.stringify(coordinates));
                  do{
                        rightPointer.x += 1
                        if (hasBorder(rightPointer)) {
                              break
                        }
                        if (hasCheck() && !isMoveResolveCheck({...rightPointer})) {
                              continue
                        }
                        if (!isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                              break
                        }
                        if (hasPieces(rightPointer)) {
                              if (isEnemy(rightPointer, "black") && isValidMovesDefendersKing(coordinates, {...rightPointer})) {
                                    allOptions.allEating.push(JSON.parse(JSON.stringify(rightPointer)));
                              }     
                              break
                        }

                        allOptions.allMoving.push(JSON.parse(JSON.stringify(rightPointer)));                        
                  } while (!hasPieces(rightPointer) && !hasBorder(rightPointer) && isValidMovesDefendersKing(coordinates, {...rightPointer}));
                  
                  // top-right
                  let topRightPointer = JSON.parse(JSON.stringify(coordinates));
                  topRightPointer.x += 1;
                  topRightPointer.y += 1;
                  while (!hasBorder(topRightPointer) && isValidMovesDefendersKing(coordinates, { ...topRightPointer })) {
                        if (hasPieces(topRightPointer) && !isEnemy(topRightPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topRightPointer })) {
                              topRightPointer.x += 1;
                              topRightPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topRightPointer) && isEnemy(topRightPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topRightPointer)));
                        topRightPointer.x += 1;
                        topRightPointer.y += 1;
                  }

                  // bot-right
                  let botRightPointer = JSON.parse(JSON.stringify(coordinates));
                  botRightPointer.x += 1;
                  botRightPointer.y -= 1;
                  while (!hasBorder(botRightPointer) && isValidMovesDefendersKing(coordinates, { ...botRightPointer })) {
                        if (hasPieces(botRightPointer) && !isEnemy(botRightPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botRightPointer })) {
                              botRightPointer.x += 1;
                              botRightPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botRightPointer) && isEnemy(botRightPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botRightPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botRightPointer)));
                        botRightPointer.x += 1;
                        botRightPointer.y -= 1;
                  }

                  // bot-left
                  let botLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  botLeftPointer.x -= 1;
                  botLeftPointer.y -= 1;
                  while (!hasBorder(botLeftPointer) && isValidMovesDefendersKing(coordinates, { ...botLeftPointer })) {
                        if (hasPieces(botLeftPointer) && !isEnemy(botLeftPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...botLeftPointer })) {
                              botLeftPointer.x -= 1;
                              botLeftPointer.y -= 1;
                              continue;
                        }
                        if (hasPieces(botLeftPointer) && isEnemy(botLeftPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(botLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(botLeftPointer)));
                        botLeftPointer.x -= 1;
                        botLeftPointer.y -= 1;
                  }

                  // top-left
                  let topLeftPointer = JSON.parse(JSON.stringify(coordinates));
                  topLeftPointer.x -= 1;
                  topLeftPointer.y += 1;
                  while (!hasBorder(topLeftPointer) && isValidMovesDefendersKing(coordinates, { ...topLeftPointer })) {
                        if (hasPieces(topLeftPointer) && !isEnemy(topLeftPointer, 'black')) {
                              break;
                        }
                        if (hasCheck() && !isMoveResolveCheck({ ...topLeftPointer })) {
                              topLeftPointer.x -= 1;
                              topLeftPointer.y += 1;
                              continue;
                        }
                        if (hasPieces(topLeftPointer) && isEnemy(topLeftPointer, 'black')) {
                              allOptions.allEating.push(JSON.parse(JSON.stringify(topLeftPointer)));
                              break;
                        }
                        allOptions.allMoving.push(JSON.parse(JSON.stringify(topLeftPointer)));
                        topLeftPointer.x -= 1;
                        topLeftPointer.y += 1;
                  }

                  return allOptions;

            }
            
            // king
            case 'white-king': {
                  // top
                  const top = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x, y: coordinates.y+1})))
                  if (top && !hasBorder(top) && canKingGoTo(coordinates, top)) {
                        if (hasPieces(top)) {
                              if (isEnemy(top, 'white')) {
                                    allOptions.allEating.push(top)
                              }
                              
                        }else{
                              allOptions.allMoving.push(top)
                        }
                  }
                  // topLeft
                  const topLeft = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y+1})))
                  if (topLeft && !hasBorder(topLeft) && canKingGoTo(coordinates, topLeft)) {
                        if (hasPieces(topLeft)) {
                              if (isEnemy(topLeft, 'white')) {
                                    allOptions.allEating.push(topLeft)
                              }
                              
                        }else{
                              allOptions.allMoving.push(topLeft)
                        }
                  }
                  // left
                  const left = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y})))
                  if (left && !hasBorder(left) && canKingGoTo(coordinates, left)) {
                        if (hasPieces(left)) {
                              if (isEnemy(left, 'white')) {
                                    allOptions.allEating.push(left)
                              }
                              
                        }else{
                              allOptions.allMoving.push(left)
                        }
                  }
                  // botLeft
                  const botLeft = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y-1})))
                  if (botLeft && !hasBorder(botLeft) && canKingGoTo(coordinates, botLeft)) {
                        if (hasPieces(botLeft)) {
                              if (isEnemy(botLeft, 'white')) {
                                    allOptions.allEating.push(botLeft)
                              }
                              
                        }else{
                              allOptions.allMoving.push(botLeft)
                        }
                  }
                  // bot
                  const bot = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x, y: coordinates.y-1})))
                  if (bot && !hasBorder(bot) && canKingGoTo(coordinates, bot)) {
                        if (hasPieces(bot)) {
                              if (isEnemy(bot, 'white')) {
                                    allOptions.allEating.push(bot)
                              }
                              
                        }else{
                              allOptions.allMoving.push(bot)
                        }
                  }
                  // botRight
                  const botRight = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y-1})))
                  if (botRight && !hasBorder(botRight) && canKingGoTo(coordinates, botRight)) {
                        if (hasPieces(botRight)) {
                              if (isEnemy(botRight, 'white')) {
                                    allOptions.allEating.push(botRight)
                              }
                              
                        }else{
                              allOptions.allMoving.push(botRight)
                        }
                  }
                  // right
                  const right = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y})))
                  if (right && !hasBorder(right) && canKingGoTo(coordinates, right)) {
                        if (hasPieces(right)) {
                              if (isEnemy(right, 'white')) {
                                    allOptions.allEating.push(right)
                              }
                              
                        }else{
                              allOptions.allMoving.push(right)
                        }
                  }
                  // topRight
                  const topRight = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y+1})))
                  if (topRight && !hasBorder(topRight) && canKingGoTo(coordinates, topRight)) {
                        if (hasPieces(topRight)) {
                              if (isEnemy(topRight, 'white')) {
                                    allOptions.allEating.push(topRight)
                              }
                              
                        }else{
                              allOptions.allMoving.push(topRight)
                        }
                  }
                  // castling
                  if (canLongWhiteCastling()) {
                        allOptions.allMoving.push({x: 3, y: 1})
                  }
                  if (canShortWhiteCastling()) {
                        allOptions.allMoving.push({x: 7, y: 1})
                  }

                  return allOptions
            }
            case 'black-king': {
                  // top
                  const top = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x, y: coordinates.y+1})))
                  if (top && !hasBorder(top) && canKingGoTo(coordinates, top)) {
                        if (hasPieces(top)) {
                              if (isEnemy(top, 'black')) {
                                    allOptions.allEating.push(top)
                              }
                              
                        }else{
                              allOptions.allMoving.push(top)
                        }
                  }
                  // topLeft
                  const topLeft = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y+1})))
                  if (topLeft && !hasBorder(topLeft) && canKingGoTo(coordinates, topLeft)) {
                        if (hasPieces(topLeft)) {
                              if (isEnemy(topLeft, 'black')) {
                                    allOptions.allEating.push(topLeft)
                              }
                              
                        }else{
                              allOptions.allMoving.push(topLeft)
                        }
                  }
                  // left
                  const left = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y})))
                  if (left && !hasBorder(left) && canKingGoTo(coordinates, left)) {
                        if (hasPieces(left)) {
                              if (isEnemy(left, 'black')) {
                                    allOptions.allEating.push(left)
                              }
                              
                        }else{
                              allOptions.allMoving.push(left)
                        }
                  }
                  // botLeft
                  const botLeft = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x-1, y: coordinates.y-1})))
                  if (botLeft && !hasBorder(botLeft) && canKingGoTo(coordinates, botLeft)) {
                        if (hasPieces(botLeft)) {
                              if (isEnemy(botLeft, 'black')) {
                                    allOptions.allEating.push(botLeft)
                              }
                              
                        }else{
                              allOptions.allMoving.push(botLeft)
                        }
                  }
                  // bot
                  const bot = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x, y: coordinates.y-1})))
                
                  if (bot && !hasBorder(bot) && canKingGoTo(coordinates, bot)) {
                        if (hasPieces(bot)) {
                              if (isEnemy(bot, 'black')) {
                                    allOptions.allEating.push(bot)
                              }
                              
                        }else{
                              allOptions.allMoving.push(bot)
                        }
                  }
                  // botRight
                  const botRight = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y-1})))
                  if (botRight && !hasBorder(botRight) && canKingGoTo(coordinates, botRight)) {
                        if (hasPieces(botRight)) {
                              if (isEnemy(botRight, 'black')) {
                                    allOptions.allEating.push(botRight)
                              }
                              
                        }else{
                              allOptions.allMoving.push(botRight)
                        }
                  }
                  // right
                  const right = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y})))
                  if (right && !hasBorder(right) && canKingGoTo(coordinates, right)) {
                        if (hasPieces(right)) {
                              if (isEnemy(right, 'black')) {
                                    allOptions.allEating.push(right)
                              }
                              
                        }else{
                              allOptions.allMoving.push(right)
                        }
                  }
                  // topRight
                  const topRight = isOne_eight(JSON.parse(JSON.stringify({x: coordinates.x+1, y: coordinates.y+1})))
                  if (topRight && !hasBorder(topRight) && canKingGoTo(coordinates, topRight)) {
                        if (hasPieces(topRight)) {
                              if (isEnemy(topRight, 'black')) {
                                    allOptions.allEating.push(topRight)
                              }
                              
                        }else{
                              allOptions.allMoving.push(topRight)
                        }
                  }
                  // castling
                  if (canLongBlackCastling()) {
                        allOptions.allMoving.push({x: 3, y: 8})
                  }
                  if (canShortBlackCastling()) {
                        allOptions.allMoving.push({x: 7, y: 8})
                  }

                  return allOptions
            }

  
            default: {
                  return allOptions
            }
      }    
}