import type { Castling } from "../types/types";
import { getBoard, getCurrentPlayer, getEnPassant, getHaveBanCastling, getIsRunGame, getStartTimer, getTimer1, getTimer2} from "./storage";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export const isTouchScreen = window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(hover: none)').matches;
// ---------------------------------------------------------
export const realBoardMatrix = {
      val: getBoard(),
};
// ----------------------------------------------------------
export const currentPlayer = {
      val: getCurrentPlayer(),
};
// ----------------------------------------------------------
export const isRunGame = {
      val: getIsRunGame(),
};
// ----------------------------------------------------------
export const startTimerState = {
      val: getStartTimer(),
};
export const timerState1 = {
      val: getTimer1(),
};
export const timerState2 = {
      val: getTimer2(),
};
// ----------------------------------------------------------
export const banCastling: Castling = {
      longWhite: getHaveBanCastling().longWhite,
      shortWhite: getHaveBanCastling().shortWhite,
      longBlack: getHaveBanCastling().longBlack,
      shortBlack: getHaveBanCastling().shortBlack,
};
// ----------------------------------------------------------
export const enPassant ={
      val: getEnPassant(),
};