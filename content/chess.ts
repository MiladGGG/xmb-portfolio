export type ChessRemark = "start" | "check" | "win" | "lose"

/** Shown beside the board. The menu label stays on the chess item. */
export const chessOpponent = "Milad (Bot)"

export const chessPortrait = "/previews/portrait.svg"

/** Stockfish UCI_Elo. The chess item description and the win trophy use this too. */
export const chessElo = 1320

/** How long the engine may think, in milliseconds. */
export const chessThinkMs = 300

export const chessInfo = "This is a chess engine tuned to my skill level. It all runs in the browser. See if you can beat me! This page also keeps score of all players who win/lose."

export const chessRemarks: Record<ChessRemark, string> = {
  start: "Challenge accepted. Your move first!",
  check: "CHECK! 😏",
  win: "Uh-oh. You got me. Well played 🤝",
  lose: "Aaaaaand that's checkmate! Well played 🤝",
}
