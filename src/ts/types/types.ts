// coord
export type One_eight = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export interface Coordinates {
      x: One_eight;
      y: One_eight;
}
export interface AllOptions{
      allMoving: {x: One_eight, y: One_eight}[];
      allEating: {x: One_eight, y: One_eight}[];
}
// piece
export type Pieces = 'white-pawns' | 'white-bishop' | 'white-knight' | 'white-rook' | 'white-queen' | 'white-king' |'black-pawns' | 'black-bishop' | 'black-knight' | 'black-rook' | 'black-queen' | 'black-king';
type PiecesForBoard = 'white-pawns' | 'white-bishop' | 'white-knight' | 'white-rook' | 'white-queen' | 'white-king' |'black-pawns' | 'black-bishop' | 'black-knight' | 'black-rook' | 'black-queen' | 'black-king' | null;
export type ChessBoard = PiecesForBoard[][];
// moves
export interface Castling{
      longWhite: boolean;
      shortWhite: boolean;
      longBlack: boolean;
      shortBlack: boolean;
}