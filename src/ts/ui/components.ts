import { currentPlayer, isTouchScreen } from "../data/state";
import type { ChessBoard } from "../types/types";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function createBoard(boardMatrix: ChessBoard) {
      const content = document.createElement('div');
      content.classList.add('board__content');
      let y: number = 8;
      let x: number = 1;
      for (const i of boardMatrix) {
            const line = document.createElement('div')
            line.classList.add('board__line')
            for (const j of i) {
                  const cell = document.createElement('div');
                  cell.classList.add('board__cell');
                  cell.dataset.x = `${x}`;
                  cell.dataset.y = `${y}`;

                  // color ceil
                  if (x % 2 == 0) {
                        if (y % 2 == 0) {
                              cell.classList.add('board__blackCell')
                        }else{
                              cell.classList.add('board__whiteCell')
                        }
                  }else{
                        if (y % 2 == 0) {
                              cell.classList.add('board__whiteCell')
                        }else{
                              cell.classList.add('board__blackCell')
                        }
                  }

                  //  nums
                  if (x === 8) {
                        const numb = document.createElement('div');
                        numb.style.position = 'absolute';
                        numb.style.fontSize = 'clamp(7px, 2.5vw, 16px)'
                        numb.style.color = '#00000094'
                        numb.append(`${y}`);
                        numb.style.right = '0';
                        numb.style.top = '0';
                        numb.style.userSelect = 'none';
                        numb.draggable = false;
                        cell.append(numb)
                        
                  }

                  // letters
                  if (y === 1) {
                        const numb = document.createElement('div');
                        numb.style.position = 'absolute';
                        numb.style.fontSize = 'clamp(8px, 2.5vw, 16px)'
                        numb.style.color = '#00000094'
                        numb.style.userSelect = 'none';
                        numb.draggable = false;
                        let val;
                        switch (x) {
                              case 1:
                                    val = 'a';
                                    break;
                              case 2:
                                    val = 'b';
                                    break;
                              case 3:
                                    val = 'c';
                                    break;
                              case 4:
                                    val = 'd';
                                    break;
                              case 5:
                                    val = 'e';
                                    break;
                              case 6:
                                    val = 'f';
                                    break;
                              case 7:
                                    val = 'g';
                                    break;
                              case 8:
                                    val = 'h';
                                    break;
                        }
                        if (val) {
                              numb.append(val);
                        }
                        numb.style.bottom = '0';
                        numb.style.left = '0';
                        cell.append(numb)
                  }

                  // pieces
                  switch (j) {
                        case 'black-pawns': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-pawns.png'
                              cell.dataset.pieces = 'black-pawns'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'black-rook': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-rook.png'
                              cell.dataset.pieces = 'black-rook'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'black-knight': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-knight.png'
                              cell.dataset.pieces = 'black-knight'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'black-bishop': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-bishop.png'
                              cell.dataset.pieces = 'black-bishop'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'black-queen': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-queen.png'
                              cell.dataset.pieces = 'black-queen'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'black-king': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/black-king.png'
                              cell.dataset.pieces = 'black-king'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-pawns': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-pawns.png'
                              cell.dataset.pieces = 'white-pawns'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-rook': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-rook.png'
                              cell.dataset.pieces = 'white-rook'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-knight': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-knight.png'
                              cell.dataset.pieces = 'white-knight'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-bishop': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-bishop.png'
                              cell.dataset.pieces = 'white-bishop'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-queen': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-queen.png'
                              cell.dataset.pieces = 'white-queen'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        case 'white-king': {
                              const pieces = document.createElement('img')
                              pieces.src = './img/pieces/white-king.png'
                              cell.dataset.pieces = 'white-king'
                              if (isTouchScreen && currentPlayer.val === 'black') {
                                    pieces.style.transform = 'rotateZ(180deg)';
                              }
                              cell.append(pieces)
                              break;
                        }
                        
                        default:
                              break;
                  }

                  x++;
                  line.append(cell)
            }
            content.append(line);
            x = 1;
            y --;
      }
      
      return(content)
}