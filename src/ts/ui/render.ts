import type { Coordinates, ChessBoard, Pieces } from '../types/types';
import { currentPlayer, isTouchScreen, timerState1, timerState2 } from '../data/state';
import { createBoard } from './components'
import {boardWrap, desctopWrapTimer1, desctopWrapTimer2, desktopTimer1, desktopTimer2, loader, mobileTimer1, mobileTimer2, mobileWrapTimer1, mobileWrapTimer2, popUpSettingLocalGame, timeItemsSettingLocalGame, transformPawnsBlackList, transformPawnsTitle, transformPawnsWhiteList, transformPawnsWrap, victoryContent, victoryPopUp} from './elements'
import { conversionToMinute } from '../logic/timer';
import { configEventsChoiseTransformPawns } from './events';


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


// piece
export async function renderWhitePieceTransform(): Promise<Pieces> {     
      if (transformPawnsWrap && transformPawnsTitle) {
            transformPawnsWrap.style.display = 'block';
            transformPawnsTitle.classList.add('transform-pawns-pop-up__content-white');
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-black')
            transformPawnsWhiteList.style.display = 'flex';
            transformPawnsBlackList.style.display = 'none';
      }
      const transformPiece = await configEventsChoiseTransformPawns('white');
      if (transformPawnsWrap && transformPawnsTitle) {
            transformPawnsWrap.style.display = 'none';
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-white');
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-black')
            transformPawnsWhiteList.style.display = 'none';
            transformPawnsBlackList.style.display = 'none';
      }
      if (!transformPiece) {
           return 'white-queen' 
      }
      return transformPiece
}
export async function renderBlackPieceTransform(): Promise<Pieces> {
      if (transformPawnsWrap && transformPawnsTitle) {
            if (isTouchScreen) {
                  transformPawnsWrap.classList.add('transform-pawns-pop-up__wrap-revert')
            }
            transformPawnsWrap.style.display = 'block';
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-white');
            transformPawnsTitle.classList.add('transform-pawns-pop-up__content-black');
            transformPawnsWhiteList.style.display = 'none';
            transformPawnsBlackList.style.display = 'flex';
      }
      const transformPiece = await configEventsChoiseTransformPawns('black');
      if (transformPawnsWrap && transformPawnsTitle) {
            transformPawnsWrap.style.display = 'none';
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-white');
            transformPawnsTitle.classList.remove('transform-pawns-pop-up__content-black')
            transformPawnsWhiteList.style.display = 'none';
            transformPawnsBlackList.style.display = 'none';
            transformPawnsWrap.classList.remove('transform-pawns-pop-up__wrap-revert')
      }
      return transformPiece
}
// board
export function renderBoard(boardMatrix: ChessBoard){
      if (boardWrap) {
            boardWrap.innerHTML = '';
            boardWrap.append(createBoard(boardMatrix));
      }
}
export function illuminationStep(coordinates: Coordinates[]){     
      for (const i of coordinates) {
            if (document.querySelector(`[data-x='${i.x}'][data-y='${i.y}']`)) {
                  document.querySelector(`[data-x='${i.x}'][data-y='${i.y}']`)?.classList.add('illuminationStep')
            }     
      }
}
export function illuminationEat(coordinates: Coordinates[]){
      for (const i of coordinates) {
            if (document.querySelector(`[data-x='${i.x}'][data-y='${i.y}']`)) {
                  document.querySelector(`[data-x='${i.x}'][data-y='${i.y}']`)?.classList.add('illuminationEat')
            }if (isTouchScreen && currentPlayer.val === 'black') {
                  document.querySelector(`[data-x='${i.x}'][data-y='${i.y}']`)?.classList.add('illuminationRevertEat')
            }
      }
}
export function deleteIllumination(){
      const cells = document.querySelectorAll<HTMLElement>('.board__cell');
      for (const i of cells) {
            if (i.classList.contains('illuminationStep')) {
                  i.classList.remove('illuminationStep')
            }
            if (i.classList.contains('illuminationEat')) {
                  i.classList.remove('illuminationEat')
            }
      }
}
// timer
export function renderTimer() {
      setInterval(() => {
            if (desktopTimer1 && desktopTimer2 && mobileTimer1 && mobileTimer2 && timerState1.val && timerState2.val) {
                  desktopTimer1.innerHTML = '';
                  desktopTimer2.innerHTML = '';
                  mobileTimer1.innerHTML = '';
                  mobileTimer2.innerHTML = '';
                  desktopTimer1.append(`${conversionToMinute(timerState1.val).minute}:${conversionToMinute(timerState1.val).sec}`)
                  desktopTimer2.append(`${conversionToMinute(timerState2.val).minute}:${conversionToMinute(timerState2.val).sec}`)
                  mobileTimer1.append(`${conversionToMinute(timerState1.val).minute}:${conversionToMinute(timerState1.val).sec}`)
                  mobileTimer2.append(`${conversionToMinute(timerState2.val).minute}:${conversionToMinute(timerState2.val).sec}`)
            }
            
      }, 100);
}
export function illuminationTimer() {
      setInterval(() => {
            if (mobileWrapTimer2 && desctopWrapTimer2 && mobileWrapTimer1 && desctopWrapTimer1) {
                  if (currentPlayer.val === 'white') {
                        mobileWrapTimer1.classList.remove('timer-active');
                        desctopWrapTimer1.classList.remove('timer-active')
                        mobileWrapTimer2.classList.add('timer-active');
                        desctopWrapTimer2.classList.add('timer-active')
                  }
                  if (currentPlayer.val === 'black') {
                        mobileWrapTimer1.classList.add('timer-active');
                        desctopWrapTimer1.classList.add('timer-active')

                        mobileWrapTimer2.classList.remove('timer-active');
                        desctopWrapTimer2.classList.remove('timer-active')
                  }
            }
      }, 100);

}
// victory
export function renderVictoryPopUp(whoWin: 'white' | 'black' | 'draw') {
      if (victoryContent) {
            victoryPopUp.style.display = 'block'
            if (whoWin === 'white') {
                  victoryContent.append('Белые победили')                 
                  victoryContent.classList.add('victory-pop-up-content-white')
            }else if(whoWin === 'black'){
                  victoryContent.append('Чёрные победили')     
                  victoryContent.classList.add('victory-pop-up-content-black') 
            }else{
                  victoryContent.append('Пат')     
                  victoryContent.classList.add('victory-pop-up-content-draw') 
            }
            
      }
      setTimeout(() => {
            if (victoryContent) {
                  victoryContent.innerHTML = ''
                  victoryPopUp.style.display = 'none'
                  victoryContent.classList.remove('victory-pop-up-content-black') 
                  victoryContent.classList.remove('victory-pop-up-content-white')
                  victoryContent.classList.remove('victory-pop-up-content-draw') 
            }
      }, 5_000);
}
// setting local game
export function renderLocalGamePopUp() {
      popUpSettingLocalGame.style.display = 'block';
}
export function removeLocalGamePopUp() {
      popUpSettingLocalGame.style.display = 'none';
}
export function illuminationLocalGameTimeItem(val: number) {
      for (const i of timeItemsSettingLocalGame) {
            if (i instanceof HTMLElement) {
                  if (Number(i.dataset.localTime) === val) {
                        i.classList.add('active')
                  }else{
                        i.classList.remove('active')
                  }
            }
            
      }
}
// loader 
export function removeLoader() {
      setTimeout(()=>{
            if (loader instanceof HTMLElement) {
                  
                  loader.style.display = 'none'
            }
      }, 500)
}