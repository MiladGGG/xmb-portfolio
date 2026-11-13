export type ChessRemark = "start" | "check" | "win" | "lose"

/** Shown beside the board. The menu label stays on the chess item. */
export const chessOpponent = "Cornelius"

export const chessPortrait = "/placeholders/portrait.svg"

/** Stockfish UCI_Elo. The chess item description and the win trophy use this too. */
export const chessElo = 1320

/** How long the engine may think, in milliseconds. */
export const chessThinkMs = 400

export const chessInfo = "This is a chess engine, tuned to my skill level. Good luck..."

export const chessRemarks: Record<ChessRemark, string> = {
  start: "You have White. I'll take Black.",
  check: "I have you in check.",
  win: "That's mate. You got me.",
  lose: "That's mate. I have this one.",
}
