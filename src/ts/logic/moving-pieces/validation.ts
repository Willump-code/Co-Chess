import type { Coordinates, Pieces } from "../../types/types.ts";
import { optionsMoving } from "./options-moving";


// ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


export function validationPieces(piece: Pieces, startCoordinates: Coordinates, clickCoordinates: Coordinates): boolean | 'enemy'{
      const allOptions = optionsMoving(piece, startCoordinates)
      for (const i of allOptions.allMoving) {
            if (i.x === clickCoordinates.x && i.y === clickCoordinates.y) {
                  return true
            }
      } 
      for (const i of allOptions.allEating) {
            if (i.x === clickCoordinates.x && i.y === clickCoordinates.y) {
                  return 'enemy'
            }
      }
      return false
}

