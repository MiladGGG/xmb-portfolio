"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Chess } from "chess.js"
import { Chessboard } from "react-chessboard"
import { unlockTrophy } from "@/components/trophies/trophies"
import { chessElo, chessThinkMs, type ChessRemark } from "@/content/chess"

const ENGINE = "/engine/stockfish-19-lite-single.js"

export type { ChessRemark }
export type ChessResult = "win" | "lose"

function remarkFor(game: Chess): ChessRemark | null {
  if (game.isCheckmate()) return game.turn() === "b" ? "win" : "lose"
  if (game.turn() === "w" && game.isCheck()) return "check"
  return null
}

export function ChessGame({
  onRemark,
  onResult,
}: {
  onRemark?: (remark: ChessRemark) => void
  onResult?: (result: ChessResult) => void
}) {
  const game = useRef(new Chess())
  const workerRef = useRef<Worker | null>(null)
  const engineReady = useRef(false)
  const pendingFen = useRef<string | null>(null)
  const settled = useRef(false)
  const [position, setPosition] = useState(game.current.fen())
  const [thinking, setThinking] = useState(false)

  const settle = useCallback(() => {
    if (settled.current || !game.current.isCheckmate()) return
    settled.current = true
    const result: ChessResult = game.current.turn() === "b" ? "win" : "lose"
    if (result === "win") unlockTrophy("chessTrophy")
    onResult?.(result)
  }, [onResult])

  const search = useCallback((worker: Worker, fen: string) => {
    setThinking(true)
    worker.postMessage(`position fen ${fen}`)
    worker.postMessage(`go movetime ${chessThinkMs}`)
  }, [])

  const askEngine = useCallback(
    (fen: string) => {
      if (game.current.isGameOver() || game.current.turn() !== "b") return
      const worker = workerRef.current
      if (!worker || !engineReady.current) {
        pendingFen.current = fen
        setThinking(true)
        return
      }
      search(worker, fen)
    },
    [search],
  )

  useEffect(() => {
    const worker = new Worker(ENGINE)
    workerRef.current = worker

    worker.onmessage = (event) => {
      const line = String(event.data)

      if (line === "uciok") {
        worker.postMessage("setoption name UCI_LimitStrength value true")
        worker.postMessage(`setoption name UCI_Elo value ${chessElo}`)
        worker.postMessage("isready")
      }

      if (line === "readyok") {
        engineReady.current = true
        if (pendingFen.current) {
          const fen = pendingFen.current
          pendingFen.current = null
          search(worker, fen)
        }
      }

      if (!line.startsWith("bestmove ")) return
      setThinking(false)
      const match = line.match(/^bestmove ([a-h][1-8])([a-h][1-8])([qrbn])?/)
      if (!match || game.current.turn() !== "b" || game.current.isGameOver()) return
      const [, from, to, promotion] = match
      try {
        game.current.move(promotion ? { from, to, promotion } : { from, to })
        setPosition(game.current.fen())
        settle()
        const remark = remarkFor(game.current)
        if (remark) onRemark?.(remark)
      } catch {
        // The engine reply did not match the board. Leave the position as it is.
      }
    }

    worker.postMessage("uci")

    return () => {
      worker.terminate()
      workerRef.current = null
      engineReady.current = false
    }
  }, [onRemark, search, settle])

  useEffect(() => {
    onRemark?.("start")
  }, [onRemark])

  const onPieceDrop = useCallback(
    ({ sourceSquare, targetSquare }: { sourceSquare: string; targetSquare: string | null }) => {
      if (!targetSquare || thinking || game.current.turn() !== "w" || game.current.isGameOver()) return false
      try {
        game.current.move({
          from: sourceSquare,
          to: targetSquare,
          promotion: "q",
        })
      } catch {
        return false
      }

      const fen = game.current.fen()
      setPosition(fen)
      settle()
      const remark = remarkFor(game.current)
      if (remark) onRemark?.(remark)
      if (!game.current.isGameOver()) askEngine(fen)
      return true
    },
    [askEngine, onRemark, settle, thinking],
  )

  const options = useMemo(
    () => ({
      position,
      onPieceDrop,
      allowDragging: !thinking && !game.current.isGameOver() && game.current.turn() === "w",
      canDragPiece: ({ piece }: { piece: { pieceType: string } }) => piece.pieceType.startsWith("w"),
      darkSquareStyle: { backgroundColor: "#769656" },
      lightSquareStyle: { backgroundColor: "#eeeed2" },
    }),
    [position, onPieceDrop, thinking],
  )

  return (
    <div>
      <p className="mb-2 text-center text-sm tracking-[0.16em] text-white/70 uppercase">
        {status(game.current, thinking)}
      </p>
      <div className="rounded-3xl bg-black/20 p-3">
      <div className="aspect-square overflow-hidden rounded-lg">
        <Chessboard options={options} />
      </div>
      </div>

    </div>
  )
}

function status(game: Chess, thinking: boolean) {
  const side = game.turn() === "w" ? "White" : "Black"
  if (game.isCheckmate()) return `${side === "White" ? "Black" : "White"} wins by checkmate`
  if (game.isStalemate()) return "Draw by stalemate"
  if (game.isInsufficientMaterial()) return "Draw by insufficient material"
  if (game.isThreefoldRepetition()) return "Draw by repetition"
  if (game.isDrawByFiftyMoves()) return "Draw by the fifty-move rule"
  if (game.isDraw()) return "Draw"
  if (thinking) return "Black is thinking"
  if (game.isCheck()) return `${side} is in check`
  return `${side} to move`
}
