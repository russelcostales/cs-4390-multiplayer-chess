// gameState.ts - game types shared by the UI
// Mirrors backend/lobby.py Color.
export type Color = 'white' | 'black';

// matches the termination values the server sends in move_made,
// plus opponent_disconnected for when the other player leaves
export type GameOverReason =
  | 'checkmate'
  | 'resignation'
  | 'stalemate'
  | 'insufficient_material'
  | 'seventyfive_moves'
  | 'fivefold_repetition'
  | 'draw_agreement'
  | 'opponent_disconnected';

export interface GameOver {
  // null means the game was drawn.
  winner: Color | null;
  reason: GameOverReason;
}

export type DrawOfferState = 'none' | 'offered_by_me' | 'offered_by_opponent';
