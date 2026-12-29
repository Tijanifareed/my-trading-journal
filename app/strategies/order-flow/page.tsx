import type { Metadata } from 'next'
import OrderFlowMatrix from '@/components/OrderFlowMatrix'
import PreTradeScorecard from '@/components/PreTradeScorecard'

export const metadata: Metadata = {
  title: 'Supply & Demand + Order Flow | Trade Journal',
  description: '6-step execution routine, order flow decision matrix, 5-point scorecard, and chart layout playbook',
}

interface StepItem {
  num: string
  badge: string
  title: string
  summary: string
  subChecks?: { label: string; detail: string; accent: string }[]
  triggers?: string[]
}

const EXECUTION_STEPS: StepItem[] = [
  {
    num: '01',
    badge: 'Daily Timeframe',
    title: 'Lock In Macro Direction',
    summary:
      'Identify the higher-timeframe trend (higher highs/higher lows vs. lower highs/lower lows) and mark major swing highs, swing lows, and untouched liquidity pools. Your default bias is to trade with this direction unless price is hitting a major Daily Supply or Demand level.',
  },
  {
    num: '02',
    badge: '4H Timeframe',
    title: 'Map Structure & Primary Zones',
    summary:
      'Confirm whether 4H structure aligns with the Daily bias. Mark your major 4H swing highs/lows and draw the primary 4H Supply and Demand zones where institutional reactions are most likely to happen.',
  },
  {
    num: '03',
    badge: '1H + Coinglass',
    title: 'Refine Zones & Check Fuel',
    summary:
      'Drop to the 1H chart to sharpen your exact 1H Supply and Demand zones inside the 4H areas. Before setting alerts, do two 10-second checks:',
    subChecks: [
      {
        label: 'Liquidation Heatmap (24h–7d)',
        detail:
          'Spot any bright yellow liquidation clusters sitting just above your Supply or just below your Demand—price frequently sweeps those bands first before reversing.',
        accent: 'var(--color-neutral)',
      },
      {
        label: 'Funding Rate Filter',
        detail:
          'Check whether the crowd is already overheated (typically above +0.03% for crowded longs, or -0.03% and lower for crowded shorts). Avoid joining an already overcrowded side.',
        accent: 'var(--color-loss)',
      },
    ],
  },
  {
    num: '04',
    badge: '1H / 15m Order Flow',
    title: 'Read Order Flow at the Zone',
    summary:
      'Wait patiently for price to reach your 1H zone—never force trades in mid-air between zones. Once price enters the zone, watch Open Interest, Volume Delta, and Volume together using the decision matrix below to separate a liquidation flush or absorption trap from a real breakout.',
  },
  {
    num: '05',
    badge: '15m Timeframe',
    title: 'Wait for the Execution Trigger',
    summary:
      'Do not enter solely because price touched a zone or a heatmap band. Wait for a closed 15m candle confirming the reaction:',
    triggers: [
      'A quick liquidity sweep beyond the zone followed by a fast close back inside.',
      'A volume spike + long rejection wick right as OI drops and flattens.',
      'A clean minor Market Structure Shift (MSS / CHoCH) in your trade direction.',
    ],
  },
  {
    num: '06',
    badge: 'Pre-Entry',
    title: 'Set Stop-Loss, Sizing & Targets',
    summary:
      'Calculate your position size from a fixed percentage of your account you are willing to lose if wrong. Place your stop-loss beyond the swept wick or full zone invalidation (never right on the edge of the zone). Set take-profit targets at the nearest opposing 1H/4H zone or the nearest opposing bright liquidation cluster.',
  },
]

const CHART_PANES = [
  {
    pane: 'Main Pane',
    tools: 'TradingView or Coinalyze',
    detail: 'Price candles + standard Volume bars + your marked Supply/Demand zones and swing highs/lows.',
    heightClass: 'min-h-[88px]',
    accent: 'var(--color-profit)',
  },
  {
    pane: 'Middle Pane',
    tools: 'Aggregated Open Interest',
    detail:
      'Crypto Open Interest · Agg on TradingView or Aggregated Open Interest on Coinalyze to see whether leveraged contracts are entering or getting wiped out.',
    heightClass: 'min-h-[72px]',
    accent: 'var(--color-neutral)',
  },
  {
    pane: 'Bottom Pane',
    tools: 'Volume Delta',
    detail:
      'On TradingView, use the built-in Volume Delta indicator—enable tick-based calculation and the Delta divergence highlight in settings to spot absorption bars automatically; on Coinalyze, use Buy vs Sell Volume or CVD.',
    heightClass: 'min-h-[72px]',
    accent: '#60A5FA',
  },
]

const SIDE_TABS = [
  {
    title: 'Coinglass Liquidation Heatmap',
    spec: '24h–7d range',
    detail: 'Spot bright yellow sweep clusters above Supply or below Demand before placing alerts.',
  },
  {
    title: 'Aggregated Funding Rates',
    spec: 'Normalized to 8h · Coinalyze or Coinglass',
    detail: 'Filter overcrowded positioning (+0.03% longs / -0.03% shorts) rather than treating funding as a standalone signal.',
  },
]

const ACCOUNT_RULES = [
  {
    num: '01',
    title: 'Price Action is always the boss',
    detail: 'Never trade an OI spike, a VD bar, a Funding rate, or a heatmap band by itself in the middle of nowhere.',
  },
  {
    num: '02',
    title: 'Flat OI after a drop beats catching a falling knife',
    detail: 'Wait until the big red OI liquidation candles actually stop printing and flatten out before stepping in against a fast move.',
  },
  {
    num: '03',
    title: 'Funding is a filter, not an entry button',
    detail:
      'Funding can stay extreme for days during strong trends. Use it to avoid crowded entries or spot bonus squeeze fuel—never short only because funding is positive.',
  },
  {
    num: '04',
    title: 'One loss cannot hurt you',
    detail: 'Decide your exact stop-loss and fixed dollar risk before opening the position, and never widen your stop once price moves against you.',
  },
]

const QUICK_LINKS = [
  { href: '#routine', label: '1. 6-Step Routine' },
  { href: '#matrix', label: '2. Order Flow Matrix' },
  { href: '#scorecard', label: '3. 5-Point Scorecard' },
  { href: '#layout', label: '4. Chart Layout' },
  { href: '#guardrails', label: '5. Account Rules' },
]

export default function OrderFlowPlaybookPage() {
  return (
    <div className="space-y-6">
      {/* Page Header + Section Jump Pills */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[#1F252D] pb-5">
        <div>
          <div className="text-[11px] text-[#7C8695] uppercase tracking-wider font-mono">Strategy Ruleset</div>
          <h1 className="font-display font-bold text-2xl tracking-tight mt-1">Supply &amp; Demand + Order Flow</h1>
          <p className="text-sm text-[#7C8695] mt-1 max-w-2xl">
            Top-down Supply &amp; Demand execution filtered by Aggregated Open Interest, Volume Delta, Liquidation Heatmaps, and Funding Rates.
          </p>
        </div>

        <nav aria-label="Playbook sections" className="flex flex-wrap gap-1.5">
          {QUICK_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-mono text-[#9BA3B0] hover:text-[#E7EAEE] bg-[#12161C] border border-[#1F252D] hover:border-[#3A4250] rounded-md px-2.5 py-1.5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Main Playbook Grid: Routine + Matrix (Left Row 1), Scorecard (Sticky Right), Layout + Rules (Left Row 2) */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Section 1: 6-Step Execution Routine */}
          <section id="routine" className="bg-[#12161C] border border-[#1F252D] rounded-lg overflow-hidden scroll-mt-6">
            <div className="px-5 py-4 border-b border-[#1F252D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-display font-medium text-base text-[#E7EAEE]">The 6-Step Execution Routine</h2>
                <p className="text-xs text-[#7C8695] mt-0.5">Sequential workflow from Daily macro bias to 15m execution</p>
              </div>
              <span
                className="text-[11px] font-mono px-2.5 py-1 rounded border self-start sm:self-auto"
                style={{
                  color: 'var(--color-neutral)',
                  background: 'rgba(227,166,75,0.08)',
                  borderColor: 'rgba(227,166,75,0.28)',
                }}
              >
                Earlier step fails → stop &amp; skip
              </span>
            </div>

            <div className="divide-y divide-[#1F252D]">
              {EXECUTION_STEPS.map(step => (
                <div key={step.num} className="p-5 flex gap-4">
                  <div className="shrink-0 pt-0.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0B0E11] border border-[#1F252D] font-mono text-xs font-semibold text-[var(--color-neutral)]">
                      {step.num}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display font-medium text-sm text-[#E7EAEE]">{step.title}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#0B0E11] border border-[#1F252D] text-[#7C8695]">
                        {step.badge}
                      </span>
                    </div>

                    <p className="text-sm text-[#C4CAD3] leading-relaxed">{step.summary}</p>

                    {step.subChecks && (
                      <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                        {step.subChecks.map(check => (
                          <div
                            key={check.label}
                            className="bg-[#0B0E11] border border-[#1F252D] rounded-md p-3 space-y-1"
                          >
                            <div className="font-mono text-[11px] font-medium" style={{ color: check.accent }}>
                              {check.label}
                            </div>
                            <p className="text-xs text-[#9BA3B0] leading-relaxed">{check.detail}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {step.triggers && (
                      <ul className="space-y-1.5 pt-1">
                        {step.triggers.map(trigger => (
                          <li
                            key={trigger}
                            className="flex items-start gap-2.5 bg-[#0B0E11] border border-[#1F252D] rounded-md px-3 py-2 text-xs text-[#D0D6DF]"
                          >
                            <span className="font-mono text-[var(--color-profit)] mt-px shrink-0">▸</span>
                            <span className="leading-relaxed">{trigger}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Master Order Flow Decision Matrix */}
          <OrderFlowMatrix />
        </div>

        {/* Sticky Right Column: Interactive 5-Point Pre-Trade Scorecard */}
        <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-6 self-start">
          <PreTradeScorecard />
        </div>

        {/* Lower Main Column: Chart Layout + Account Guardrails */}
        <div className="lg:col-span-8 lg:col-start-1 space-y-6">
          {/* Section 3: Clean Chart & Tool Layout */}
          <section id="layout" className="bg-[#12161C] border border-[#1F252D] rounded-lg overflow-hidden scroll-mt-6">
            <div className="px-5 py-4 border-b border-[#1F252D]">
              <h2 className="font-display font-medium text-base text-[#E7EAEE]">Clean Chart &amp; Tool Layout</h2>
              <p className="text-xs text-[#7C8695] mt-0.5">
                Keep your workspace stripped down to the four tools that actually do the work—nothing redundant
              </p>
            </div>

            <div className="p-5 grid md:grid-cols-12 gap-4">
              {/* Visual 3-pane workspace stack */}
              <div className="md:col-span-7 space-y-2">
                <div className="text-[10px] text-[#7C8695] uppercase tracking-wider font-mono mb-1">
                  Chart Stack · TradingView / Coinalyze
                </div>
                {CHART_PANES.map(item => (
                  <div
                    key={item.pane}
                    className={`bg-[#0B0E11] border border-[#1F252D] rounded-md p-3.5 flex flex-col justify-between ${item.heightClass}`}
                    style={{ borderLeftWidth: '3px', borderLeftColor: item.accent }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-display font-medium text-xs text-[#E7EAEE]">{item.pane}</span>
                      <span className="font-mono text-[10px] text-[#7C8695]">{item.tools}</span>
                    </div>
                    <p className="text-xs text-[#9BA3B0] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              {/* Side Tabs */}
              <div className="md:col-span-5 flex flex-col gap-2">
                <div className="text-[10px] text-[#7C8695] uppercase tracking-wider font-mono mb-1">
                  Side Tabs · Pre-Trade Checks Only
                </div>
                {SIDE_TABS.map(tab => (
                  <div
                    key={tab.title}
                    className="bg-[#0B0E11] border border-[#1F252D] rounded-md p-3.5 space-y-1.5 flex-1"
                  >
                    <div className="font-display font-medium text-xs text-[#E7EAEE]">{tab.title}</div>
                    <div className="font-mono text-[10px] text-[var(--color-neutral)]">{tab.spec}</div>
                    <p className="text-xs text-[#9BA3B0] leading-relaxed">{tab.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Four Rules That Protect Your Account */}
          <section id="guardrails" className="bg-[#12161C] border border-[#1F252D] rounded-lg overflow-hidden scroll-mt-6">
            <div className="px-5 py-4 border-b border-[#1F252D]">
              <h2 className="font-display font-medium text-base text-[#E7EAEE]">Four Rules That Protect Your Account</h2>
              <p className="text-xs text-[#7C8695] mt-0.5">Non-negotiable risk &amp; execution guardrails</p>
            </div>

            <div className="p-5 grid sm:grid-cols-2 gap-3">
              {ACCOUNT_RULES.map(rule => (
                <div key={rule.num} className="bg-[#0B0E11] border border-[#1F252D] rounded-md p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[var(--color-loss)] border border-[rgba(240,85,95,0.3)] bg-[rgba(240,85,95,0.08)] px-1.5 py-0.5 rounded">
                      RULE {rule.num}
                    </span>
                    <h3 className="font-display font-medium text-sm text-[#E7EAEE]">{rule.title}</h3>
                  </div>
                  <p className="text-xs text-[#9BA3B0] leading-relaxed pt-0.5">{rule.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
