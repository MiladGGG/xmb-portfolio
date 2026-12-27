export type ChessRemark = "start" | "check" | "win" | "lose"

/** Shown beside the board. The menu label stays on the chess item. */
export const chessOpponent = "Milad (Bot)"

/** Stockfish UCI_Elo. The chess item description and the win trophy use this too. */
export const chessElo = 1320

/** How long the engine may think, in milliseconds. */
export const chessThinkMs = 300

export const chessRemarks: Record<ChessRemark, string> = {
  start: "Challenge accepted. Your move first!",
  check: "CHECK! 😏",
  win: "Uh-oh. You got me. Well played 🤝",
  lose: "Aaaaaand that's checkmate! Well played 🤝",
}
