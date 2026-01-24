import type { Coordinates, Pieces } from "../types/types";
import { currentPlayer, isRunGame, realBoardMatrix, startTimerState} from "../data/state";
import { eatingPieces, stepPieces, transformationPawns } from "../logic/moving-pieces/moving";
import { optionsMoving } from "../logic/moving-pieces/options-moving";
import { checkActivePlayer } from "../logic/status-player";
import { validationPieces } from "../logic/moving-pieces/validation";
import { isOne_eight } from "../utilits/utilits";
import { boardWrap, buttonSettingLocalGame, gameRoot, homeRoot, popUpSettingLocalGame, timeListSettingLocalGame, transformPawnsBlackList, transformPawnsWhiteList} from "./elements";
import { deleteIllumination, illuminationEat, illuminationLocalGameTimeItem, illuminationStep, illuminationTimer, removeLoader, removeLocalGamePopUp, renderBlackPieceTransform, renderBoard, renderLocalGamePopUp, renderTimer, renderVictoryPopUp, renderWhitePieceTransform} from "./render";
import { changeTimer } from "../logic/timer";
import { logicEndGame } from "../logic/end-game";
import { hasCheckMate, hasStaleMate } from "../logic/moving-pieces/king-interaction";
import { getStartTimer, saveStartTimer } from "../data/storage";
import { logicStartGame } from "../logic/start-game";
import { updateBanCastling } from "../logic/moving-pieces/confines-for-moving";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

// pages
export function configEventsLoadPages(){
      
      window.addEventListener('load', ()=>{
            removeLoader()
      })
}

// meta game
export function configEventsStartGame(){
      document.addEventListener('DOMContentLoaded', ()=>{
            if (gameRoot) {      
                  if (!isRunGame.val) {
                        logicStartGame()
                  }
                  renderBoard(realBoardMatrix.val);      
                  changeTimer();
                  illuminationTimer();
                  renderTimer();
            }
      })          
}
export function configEventsEndGame(){
      document.addEventListener('DOMContentLoaded', ()=>{
            if (homeRoot) {
                  const dataWin = localStorage.getItem('whoWin');
                  if (dataWin === 'white' || dataWin === 'black' || dataWin === 'draw') {
                        renderVictoryPopUp(dataWin);
                        localStorage.removeItem('whoWin')
                  }
            }
      })
}

// in game
interface InfoPressPiece{
      isClickPiece: boolean;
      piece: Pieces | null;
      coordinates: Coordinates | null;
      isClickEating: boolean;
}
const infoPressPiece: InfoPressPiece = {
      isClickPiece: false,
      piece: null,
      coordinates: null,
      isClickEating: false,
}
function clearInfoPressPiece(){
      infoPressPiece.isClickPiece = false,
      infoPressPiece.piece = null,
      infoPressPiece.coordinates = null
}
export function configEventsClickInGame() {
      if (boardWrap) {
            boardWrap.addEventListener('click', async (e)=>{
                  updateBanCastling()
                  const element = e.target as HTMLElement;
                  const cell = element.closest('.board__cell') as HTMLElement;
                  const pieces = cell.dataset.pieces as Pieces;
                  const x = Number(cell.dataset.x);
                  const y = Number(cell.dataset.y);
                  const coord = isOne_eight({x:x, y:y});
                  // если хотим передвинуть фигуру
                  if (infoPressPiece.isClickPiece && infoPressPiece && infoPressPiece.piece && infoPressPiece.coordinates && coord) { 
                        if (validationPieces(infoPressPiece.piece, infoPressPiece.coordinates, coord) === 'enemy') {
                              if (checkActivePlayer(infoPressPiece.piece)) {
                                    eatingPieces(coord);
                                    stepPieces(infoPressPiece.coordinates, coord);
                                    
                                    if (hasCheckMate()) {
                                          if (currentPlayer.val === 'white') {
                                                logicEndGame('black')
                                          }
                                          if (currentPlayer.val === 'black') {
                                                logicEndGame('white')
                                          }
                                    }
                                    if (hasStaleMate()) {
                                          logicEndGame('draw')
                                    }

                                    // пешка доходит до конца поля
                                    if (pieces !== 'white-king' && pieces !== 'black-king') {
                                          if (infoPressPiece.piece === 'white-pawns') {
                                                if (coord.y === 8) {
                                                      transformationPawns(coord, 'white-queen') // значение по умолчанию
                                                      transformationPawns(coord, await renderWhitePieceTransform())
                                                }
                                          }else if (infoPressPiece.piece === 'black-pawns'){
                                                if (coord.y === 1) {
                                                      transformationPawns(coord, 'black-queen') // значение по умолчанию
                                                      transformationPawns(coord, await renderBlackPieceTransform())
                                                }
                                          }      
                                    }

                                    clearInfoPressPiece()
                                    infoPressPiece.isClickEating = true;
                                    renderBoard(realBoardMatrix.val);
                              }
                              
                        } else if (validationPieces(infoPressPiece.piece, infoPressPiece.coordinates, coord) === true) {
                              if (checkActivePlayer(infoPressPiece.piece)) {
                                    stepPieces(infoPressPiece.coordinates, coord)
                                    if (hasCheckMate()) {
                                          if (currentPlayer.val === 'white') {
                                                logicEndGame('black')
                                          }
                                          if (currentPlayer.val === 'black') {
                                                logicEndGame('white')
                                          }
                                    }
                                    if (hasStaleMate()) {
                                          logicEndGame('draw')
                                    }

                                    // пешка доходит до конца поля
                                    if (infoPressPiece.piece === 'white-pawns') {
                                          if (coord.y === 8) {
                                                transformationPawns(coord, 'white-queen') // значение по умолчанию
                                                transformationPawns(coord, await renderWhitePieceTransform())
                                          }
                                    }else if (infoPressPiece.piece === 'black-pawns'){
                                          if (coord.y === 1) {
                                                transformationPawns(coord, 'black-queen') // значение по умолчанию
                                                transformationPawns(coord, await renderBlackPieceTransform())
                                          }
                                    }
                                    clearInfoPressPiece()
                                    renderBoard(realBoardMatrix.val)
                              }
                              
                        }
                  }            
                  // если выделили фигуру
                  else if (pieces) { 
                        if (coord && !infoPressPiece.isClickEating) {
                              if (checkActivePlayer(pieces)) {
                                    const allStep = optionsMoving(pieces, coord)
                                    deleteIllumination()
                                    illuminationStep(allStep.allMoving)
                                    illuminationEat(allStep.allEating)

                                    infoPressPiece.isClickPiece = true;
                                    infoPressPiece.piece = pieces;
                                    infoPressPiece.coordinates = coord;
                              }
                        }
                        infoPressPiece.isClickEating = false;
                  };
            })
      }
      window.addEventListener('click', (e)=>{
            const element = e.target as HTMLElement;
            const cell = element.closest('.board__cell') as HTMLElement;
            if (cell instanceof HTMLElement) {
                  const x = Number(cell.dataset.x);
                  const y = Number(cell.dataset.y);
                  const coord = isOne_eight({x:x, y:y});
                  if (infoPressPiece.isClickPiece && infoPressPiece.piece && infoPressPiece.coordinates && coord) {
                        if (!validationPieces(infoPressPiece.piece, infoPressPiece.coordinates, coord)) {
                              deleteIllumination()
                              clearInfoPressPiece()
                        };
                  }
            }else if (infoPressPiece.isClickPiece && infoPressPiece.piece && infoPressPiece.coordinates) {                
                        deleteIllumination()
                        clearInfoPressPiece()
            }  
      }, true)
}
export async function configEventsChoiseTransformPawns(color: 'white' | 'black'): Promise<Pieces> {
      return new Promise((resolve) => {
            function whiteF(e: any) {
                  if (e.target) {
                        const clickElement = e.target as HTMLElement;
                        const clickItem = clickElement.closest('.transform-pawns-pop-up__item') as HTMLElement; 
                        transformPawnsWhiteList.removeEventListener('click', whiteF)
                        resolve(clickItem.dataset.piece as Pieces)
                  }
            }
            function blackF(e: any) {      
                  if (e.target) {
                        const clickElement = e.target as HTMLElement;
                        const clickItem = clickElement.closest('.transform-pawns-pop-up__item') as HTMLElement; 
                        transformPawnsWhiteList.removeEventListener('click', blackF)
                        resolve(clickItem.dataset.piece as Pieces)
                  }
            }        
            if (color === 'white') {
                  transformPawnsWhiteList.addEventListener('click', whiteF)
            }else{
                  transformPawnsBlackList.addEventListener('click', blackF)
            }
      })     
}

// setting local game
export function configEventsSettingGame() {
      buttonSettingLocalGame?.addEventListener('click', ()=>{
            renderLocalGamePopUp();
            if (startTimerState.val) {
                  illuminationLocalGameTimeItem(startTimerState.val)
            }
      })
      popUpSettingLocalGame?.addEventListener('click', (e)=>{
            const element = e.target;
            if (element instanceof HTMLElement) {
                  removeLocalGamePopUp()
                  if (element.closest('.local-pop-up')) {
                        renderLocalGamePopUp()
                  }
            }
      })
      timeListSettingLocalGame?.addEventListener('click', (e)=>{
            const element = e.target;
            if (element instanceof HTMLElement) {
                  const item = element.closest('.local-pop-up__time-item');                    
                  if (item instanceof HTMLElement) {
                        saveStartTimer(Number(item.dataset.localTime))
                        startTimerState.val = getStartTimer()
                        if (startTimerState.val) {
                              illuminationLocalGameTimeItem(startTimerState.val)  
                        }
                        logicStartGame()
                  }
            }
      })
}