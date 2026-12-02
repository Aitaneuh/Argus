/**
 * A real search by Argus v6 (native build, one second): the Giuoco Pianissimo after
 * 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d3, Black to move. Shown on the home page.
 */
export const SEARCH_FEN = 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R b KQkq - 0 5'

export interface SearchLine {
  depth: number
  cp: number // From the side to move (Black)
  nodes: number
  nps: number
  time: number
  pv: string[]
}

export const SEARCH_LINES: SearchLine[] = [
  { depth: 1, cp: 63, nodes: 41, nps: 0, time: 0, pv: ['e8g8'] },
  { depth: 3, cp: 39, nodes: 717, nps: 0, time: 0, pv: ['e8g8', 'd3d4', 'd7d5'] },
  { depth: 5, cp: 7, nodes: 5242, nps: 5242000, time: 1, pv: ['d7d5', 'e4d5', 'f6d5', 'd3d4', 'e5d4'] },
  { depth: 7, cp: 2, nodes: 34777, nps: 3477700, time: 10, pv: ['e8g8', 'b2b4', 'c5b6', 'b4b5', 'd7d5'] },
  { depth: 8, cp: -21, nodes: 115042, nps: 2675395, time: 43, pv: ['c5b6', 'e1g1', 'e8g8', 'd3d4', 'e5d4'] },
  { depth: 9, cp: -24, nodes: 178905, nps: 2555785, time: 70, pv: ['c5b6', 'e1g1', 'e8g8', 'c1g5', 'd7d6'] },
  { depth: 10, cp: -18, nodes: 333742, nps: 2472162, time: 135, pv: ['c5b6', 'e1g1', 'e8g8', 'd3d4', 'f6e4'] },
  { depth: 11, cp: -7, nodes: 711018, nps: 2530313, time: 281, pv: ['c5b6', 'e1g1', 'e8g8', 'b2b4', 'a7a6'] },
  { depth: 12, cp: -19, nodes: 1278060, nps: 2530811, time: 505, pv: ['c5b6', 'e1g1', 'e8g8', 'd3d4', 'f6e4'] },
  { depth: 13, cp: -15, nodes: 2459708, nps: 2551564, time: 964, pv: ['c5b6', 'e1g1', 'e8g8', 'b2b4', 'a7a6'] },
]

export const BEST_MOVE = 'c5b6'
