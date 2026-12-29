'use client'
import { useState } from 'react'

type Direction = 'short' | 'long'
type ActionTier = 'a_plus' | 'valid' | 'skip'
type FlowTone = 'profit' | 'loss' | 'neutral'

interface MatrixRow {
  priceAtZone: string
  oi: string
  oiTone: FlowTone
  vd: string
  vdTone: FlowTone
  meaning: string
  action: string
  tier: ActionTier
}

interface DirectionConfig {
  label: string
  zoneLabel: string
  subtitle: string
  rows: MatrixRow[]
}

const MATRIX_CONFIG: Record<Direction, DirectionConfig> = {
  short: {
    label: 'Short at 1H Supply',
    zoneLabel: 'Price at Supply',
    subtitle: 'Looking for a SHORT at 1H Supply — separate squeeze traps & absorption from real breakouts',
    rows: [
      {
        priceAtZone: 'Wicks above / Stalls',
        oi: 'Drops sharply, then flattens',
        oiTone: 'neutral',
        vd: 'Green fading → flips Red',
        vdTone: 'loss',
        meaning: 'Short squeeze just cleared overhead liquidations; aggressive sellers stepping back in',
        action: 'A+ Short (on 15m reclaim/MSS)',
        tier: 'a_plus',
      },
      {
        priceAtZone: 'Stalls / Upper Wicks',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Green bars',
        vdTone: 'profit',
        meaning: 'Bearish Absorption: FOMO longs hammering Market Buy into a wall of limit sellers',
        action: 'A+ Short (wait for 15m break down)',
        tier: 'a_plus',
      },
      {
        priceAtZone: 'Rejects cleanly',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Red bars',
        vdTone: 'loss',
        meaning: 'Aggressive sellers actively opening new shorts right at Supply',
        action: "Valid Short (verify funding isn't deeply negative)",
        tier: 'valid',
      },
      {
        priceAtZone: 'Strong candle close above',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Green bars + high Volume',
        vdTone: 'profit',
        meaning: 'Genuine breakout driven by fresh leveraged buying',
        action: 'No Trade (step aside)',
        tier: 'skip',
      },
    ],
  },
  long: {
    label: 'Long at 1H Demand',
    zoneLabel: 'Price at Demand',
    subtitle: 'Looking for a LONG at 1H Demand — separate liquidation flushes & absorption from real breakdowns',
    rows: [
      {
        priceAtZone: 'Wicks below / Reclaims',
        oi: 'Drops sharply, then flattens',
        oiTone: 'neutral',
        vd: 'Red fading → flips Green',
        vdTone: 'profit',
        meaning: 'Long liquidation flush just cleared stops below support; forced selling is exhausted',
        action: 'A+ Long (on 15m reclaim/MSS)',
        tier: 'a_plus',
      },
      {
        priceAtZone: 'Holds floor / Lower Wicks',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Red bars',
        vdTone: 'loss',
        meaning: 'Bullish Absorption: Late shorts aggressively selling into a wall of passive limit buyers',
        action: 'A+ Long (wait for 15m break up)',
        tier: 'a_plus',
      },
      {
        priceAtZone: 'Bounces cleanly',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Green bars',
        vdTone: 'profit',
        meaning: 'Aggressive buyers opening fresh longs off Demand',
        action: "Valid Long (verify funding isn't overheated positive)",
        tier: 'valid',
      },
      {
        priceAtZone: 'Strong candle close below',
        oi: 'Rising (Green OI)',
        oiTone: 'profit',
        vd: 'Strong Red bars + high Volume',
        vdTone: 'loss',
        meaning: 'Genuine breakdown driven by active short-selling',
        action: 'No Trade (step aside)',
        tier: 'skip',
      },
    ],
  },
}

function toneDotColor(tone: FlowTone): string {
  if (tone === 'profit') return 'var(--color-profit)'
  if (tone === 'loss') return 'var(--color-loss)'
  return 'var(--color-neutral)'
}

function actionStyle(tier: ActionTier, direction: Direction): { color: string; background: string; borderColor: string } {
  if (tier === 'a_plus') {
    return direction === 'short'
      ? { color: 'var(--color-loss)', background: 'rgba(240,85,95,0.14)', borderColor: 'rgba(240,85,95,0.35)' }
      : { color: 'var(--color-profit)', background: 'rgba(52,195,147,0.14)', borderColor: 'rgba(52,195,147,0.35)' }
  }
  if (tier === 'valid') {
    return { color: 'var(--color-neutral)', background: 'rgba(227,166,75,0.12)', borderColor: 'rgba(227,166,75,0.3)' }
  }
  return { color: '#9CA3AF', background: 'rgba(124,134,149,0.1)', borderColor: '#2A313C' }
}

/** Interactive Short/Long Order Flow decision matrix for Step 4 at 1H zones. */
export default function OrderFlowMatrix() {
  const [direction, setDirection] = useState<Direction>('short')
  const active = MATRIX_CONFIG[direction]

  return (
    <section id="matrix" className="bg-[#12161C] border border-[#1F252D] rounded-lg overflow-hidden scroll-mt-6">
      <div className="px-5 py-4 border-b border-[#1F252D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#1A2029] text-[var(--color-neutral)] border border-[#28303D]">
              Step 4 Reference
            </span>
            <h2 className="font-display font-medium text-base text-[#E7EAEE]">Master Order Flow Decision Matrix</h2>
          </div>
          <p className="text-xs text-[#7C8695] mt-1">{active.subtitle}</p>
        </div>

        <div className="flex gap-1.5 bg-[#0B0E11] p-1 rounded-md border border-[#1F252D] shrink-0">
          {(['short', 'long'] as const).map(dir => {
            const isSelected = direction === dir
            const isShort = dir === 'short'
            return (
              <button
                key={dir}
                type="button"
                onClick={() => setDirection(dir)}
                aria-pressed={isSelected}
                className="px-3 py-1.5 rounded text-xs font-mono transition-colors border"
                style={{
                  borderColor: isSelected
                    ? isShort
                      ? 'rgba(240,85,95,0.45)'
                      : 'rgba(52,195,147,0.45)'
                    : 'transparent',
                  color: isSelected
                    ? isShort
                      ? 'var(--color-loss)'
                      : 'var(--color-profit)'
                    : '#7C8695',
                  background: isSelected
                    ? isShort
                      ? 'rgba(240,85,95,0.1)'
                      : 'rgba(52,195,147,0.1)'
                    : 'transparent',
                }}
              >
                {isShort ? '▼ Short · 1H Supply' : '▲ Long · 1H Demand'}
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[10px] text-[#7C8695] uppercase tracking-wider font-mono border-b border-[#1F252D] bg-[#0E1217]">
              <th className="text-left px-5 py-2.5 font-normal w-[17%]">{active.zoneLabel}</th>
              <th className="text-left px-3 py-2.5 font-normal w-[19%]">Open Interest (OI)</th>
              <th className="text-left px-3 py-2.5 font-normal w-[19%]">Volume Delta (VD)</th>
              <th className="text-left px-3 py-2.5 font-normal w-[25%]">What Is Happening</th>
              <th className="text-left px-4 py-2.5 font-normal w-[20%]">Your Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1F252D]">
            {active.rows.map(row => {
              const badge = actionStyle(row.tier, direction)
              const isSkip = row.tier === 'skip'
              return (
                <tr key={row.priceAtZone} className={isSkip ? 'bg-[#0D1015]/60 opacity-75' : 'hover:bg-[#161B23] transition-colors'}>
                  <td className="px-5 py-3.5 align-top font-medium text-[#E7EAEE] text-[13px]">{row.priceAtZone}</td>
                  <td className="px-3 py-3.5 align-top text-xs font-mono text-[#C4CAD3]">
                    <span className="inline-flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: toneDotColor(row.oiTone) }} />
                      <span>{row.oi}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3.5 align-top text-xs font-mono text-[#C4CAD3]">
                    <span className="inline-flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: toneDotColor(row.vdTone) }} />
                      <span>{row.vd}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3.5 align-top text-xs text-[#9BA3B0] leading-relaxed">{row.meaning}</td>
                  <td className="px-4 py-3.5 align-top">
                    <span
                      className="inline-block text-[11px] font-mono leading-snug px-2.5 py-1 rounded border"
                      style={badge}
                    >
                      {row.action}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden divide-y divide-[#1F252D]">
        {active.rows.map(row => {
          const badge = actionStyle(row.tier, direction)
          const isSkip = row.tier === 'skip'
          return (
            <div key={row.priceAtZone} className={`p-4 space-y-2.5 ${isSkip ? 'bg-[#0D1015]/60 opacity-80' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="font-medium text-sm text-[#E7EAEE]">{row.priceAtZone}</div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded border shrink-0" style={badge}>
                  {row.action}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="bg-[#0B0E11] border border-[#1F252D] rounded px-2.5 py-1.5">
                  <div className="text-[10px] text-[#7C8695] uppercase mb-0.5">Open Interest</div>
                  <div className="flex items-start gap-1.5 text-[#C4CAD3]">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: toneDotColor(row.oiTone) }} />
                    <span>{row.oi}</span>
                  </div>
                </div>
                <div className="bg-[#0B0E11] border border-[#1F252D] rounded px-2.5 py-1.5">
                  <div className="text-[10px] text-[#7C8695] uppercase mb-0.5">Volume Delta</div>
                  <div className="flex items-start gap-1.5 text-[#C4CAD3]">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: toneDotColor(row.vdTone) }} />
                    <span>{row.vd}</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#9BA3B0] leading-relaxed">{row.meaning}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
