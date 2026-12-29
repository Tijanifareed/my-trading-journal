'use client'
import { useState } from 'react'
import Link from 'next/link'

interface ScorecardCriterion {
  id: string
  title: string
  detail: string
}

const SCORECARD_ITEMS: ScorecardCriterion[] = [
  {
    id: 'htf',
    title: 'HTF Alignment',
    detail: 'Trade matches the Daily and/or 4H directional bias.',
  },
  {
    id: 'zone',
    title: 'Clean Zone',
    detail: 'Price has actually reached a marked 1H Supply or Demand zone (no chasing mid-range).',
  },
  {
    id: 'liquidity',
    title: 'Liquidity Context',
    detail: "A nearby heatmap cluster or swing high/low has either been swept or clearly supports your target direction, and Funding isn't heavily crowded against you.",
  },
  {
    id: 'order_flow',
    title: 'Order Flow Confirmation',
    detail: 'OI + Volume Delta clearly show either liquidation exhaustion (OI drop → flat), absorption (price stalls against heavy VD + rising OI), or fresh directional aggression in your favor.',
  },
  {
    id: 'trigger',
    title: '15m Price Trigger',
    detail: 'A closed 15m candle confirmed the rejection, reclaim, or structure shift with a clear stop-loss level and at least a 1:2 risk-to-reward ratio.',
  },
]

function getVerdict(score: number): { label: string; sub: string; color: string; bg: string; border: string } {
  if (score === 0) {
    return {
      label: 'AWAITING CHECKS',
      sub: 'Only pull the trigger on 4/5 or 5/5 setups',
      color: '#7C8695',
      bg: '#0B0E11',
      border: '#1F252D',
    }
  }
  if (score < 4) {
    return {
      label: `SKIP SETUP (${score}/5)`,
      sub: 'Below 4/5 threshold — wait for better confluence',
      color: 'var(--color-loss)',
      bg: 'rgba(240,85,95,0.08)',
      border: 'rgba(240,85,95,0.3)',
    }
  }
  if (score === 4) {
    return {
      label: 'VALID SETUP (4/5)',
      sub: 'Cleared to execute with fixed risk & ≥ 1:2 R:R',
      color: 'var(--color-profit)',
      bg: 'rgba(52,195,147,0.08)',
      border: 'rgba(52,195,147,0.3)',
    }
  }
  return {
    label: 'A+ SETUP (5/5)',
    sub: 'Full confluence — cleared to execute',
    color: 'var(--color-profit)',
    bg: 'rgba(52,195,147,0.12)',
    border: 'rgba(52,195,147,0.45)',
  }
}

/** Interactive 5-point pre-trade scorecard with live 4/5 clearance threshold. */
export default function PreTradeScorecard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  const score = SCORECARD_ITEMS.filter(item => checked[item.id]).length
  const verdict = getVerdict(score)

  function toggleItem(id: string) {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function resetAll() {
    setChecked({})
  }

  return (
    <aside
      id="scorecard"
      className="bg-[#12161C] border border-[#1F252D] rounded-lg overflow-hidden scroll-mt-6"
    >
      <div className="px-5 py-4 border-b border-[#1F252D] flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] text-[#7C8695] uppercase tracking-wider font-mono">Pre-Trade Filter</div>
          <h2 className="font-display font-medium text-base text-[#E7EAEE] mt-0.5">5-Point Scorecard</h2>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="font-mono text-lg font-semibold tabular-nums"
            style={{ color: score >= 4 ? 'var(--color-profit)' : score > 0 ? 'var(--color-loss)' : '#E7EAEE' }}
          >
            {score}/5
          </div>
          {score > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="text-[11px] font-mono text-[#7C8695] hover:text-[#E7EAEE] border border-[#1F252D] hover:border-[#3A4250] rounded px-2 py-0.5 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-3">
        {/* 5-segment score meter */}
        <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
          {SCORECARD_ITEMS.map((item, idx) => {
            const filled = idx < score
            const barColor = score >= 4 ? 'var(--color-profit)' : 'var(--color-neutral)'
            return (
              <div
                key={item.id}
                className="h-1.5 rounded-full transition-colors"
                style={{ background: filled ? barColor : '#1F252D' }}
              />
            )
          })}
        </div>

        {/* Verdict banner */}
        <div
          className="rounded-md px-3 py-2.5 border transition-colors"
          style={{ background: verdict.bg, borderColor: verdict.border }}
        >
          <div className="font-mono text-xs font-semibold tracking-wide" style={{ color: verdict.color }}>
            {verdict.label}
          </div>
          <div className="text-[11px] text-[#9BA3B0] mt-0.5">{verdict.sub}</div>
        </div>

        {/* Criteria toggles */}
        <div className="space-y-2">
          {SCORECARD_ITEMS.map(item => {
            const active = !!checked[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={active}
                className="w-full text-left rounded-md p-3 border transition-colors flex items-start gap-3"
                style={{
                  background: active ? 'rgba(52,195,147,0.06)' : '#0B0E11',
                  borderColor: active ? 'rgba(52,195,147,0.35)' : '#1F252D',
                }}
              >
                <span
                  className="w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-mono transition-colors"
                  style={{
                    borderColor: active ? 'var(--color-profit)' : '#3A4250',
                    background: active ? 'var(--color-profit)' : 'transparent',
                    color: active ? '#0B0E11' : 'transparent',
                  }}
                >
                  ✓
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-display font-medium text-xs ${active ? 'text-[#E7EAEE]' : 'text-[#D0D6DF]'}`}>
                      {item.title}
                    </span>
                    <span
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        color: active ? 'var(--color-profit)' : '#7C8695',
                        background: active ? 'rgba(52,195,147,0.12)' : '#12161C',
                      }}
                    >
                      +1
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7C8695] leading-relaxed mt-1">{item.detail}</p>
                </div>
              </button>
            )
          })}
        </div>

        <div className="pt-2 border-t border-[#1F252D] flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#7C8695]">Ready to size the trade?</span>
          <Link
            href="/calculator"
            className="text-xs font-mono text-[var(--color-profit)] hover:underline whitespace-nowrap"
          >
            R:R Calculator →
          </Link>
        </div>
      </div>
    </aside>
  )
}
