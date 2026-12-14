import { useMemo, useState } from "react";
import { CALC } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";
import { BoltIcon, ChartIcon, ShieldIcon, SparkIcon } from "./Icons";
import { cn } from "@/utils/cn";

const inr = (n: number, digits = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Number.isFinite(n) ? n : 0);

const num = (n: number, digits = 0) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Number.isFinite(n) ? n : 0);

type FieldProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  onChange: (v: number) => void;
  hint?: string;
};

function SliderField({
  id,
  label,
  value,
  min,
  max,
  step,
  prefix,
  suffix,
  onChange,
  hint,
}: FieldProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-forest-950">
          {label}
        </label>
        <div className="flex items-center rounded-xl border border-ink-200 bg-white px-3 py-1.5 shadow-sm focus-within:border-forest-500">
          {prefix && <span className="text-sm font-semibold text-ink-400">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const raw = Number(e.target.value);
              if (Number.isNaN(raw)) return;
              onChange(Math.min(max, Math.max(min, raw)));
            }}
            className="w-20 bg-transparent px-1 text-right text-sm font-bold text-forest-900 outline-none"
          />
          {suffix && <span className="text-sm font-semibold text-ink-400">{suffix}</span>}
        </div>
      </div>

      <input
        type="range"
        aria-label={`${label} slider`}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="calc-range mt-3 w-full"
        style={{
          background: `linear-gradient(to right, var(--color-forest-600) 0%, var(--color-forest-600) ${pct}%, var(--color-ink-200) ${pct}%, var(--color-ink-200) 100%)`,
        }}
      />

      {hint && <p className="mt-2 text-[0.72rem] text-ink-500">{hint}</p>}
    </div>
  );
}

export function Calculator() {
  const [bill, setBill] = useState<number>(CALC.defaults.bill);
  const [rate, setRate] = useState<number>(CALC.defaults.rate);
  const [size, setSize] = useState<number>(CALC.defaults.size);

  const results = useMemo(() => {
    const unitsConsumed = rate > 0 ? bill / rate : 0;
    const generationUnits = size * CALC.unitsPerKwMonth;
    const offset = unitsConsumed > 0 ? Math.min(1, generationUnits / unitsConsumed) : 0;

    const monthlySavings = bill * offset;
    const yearlySavings = monthlySavings * 12;
    const systemCost = size * CALC.costPerKw;
    const payback = yearlySavings > 0 ? systemCost / yearlySavings : 0;
    const recommendedSize = Math.max(1, Math.ceil(unitsConsumed / CALC.unitsPerKwMonth));
    const newBill = bill - monthlySavings;

    return {
      unitsConsumed,
      generationUnits,
      offset: offset * 100,
      monthlySavings,
      yearlySavings,
      systemCost,
      payback,
      recommendedSize,
      newBill,
    };
  }, [bill, rate, size]);

  const reset = () => {
    setBill(CALC.defaults.bill);
    setRate(CALC.defaults.rate);
    setSize(CALC.defaults.size);
  };

  return (
    <section id="calculator" className="relative overflow-hidden bg-ink-50 py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-forest-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-solar-200/40 blur-3xl" />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Solar Savings Calculator"
            title={
              <>
                See How Much You Could <span className="text-gradient">Save</span>
              </>
            }
            description="Move the sliders to match your electricity bill and the system size you have in mind. We will estimate your savings, payback and recommended capacity instantly."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
          {/* Inputs */}
          <Reveal>
            <div className="h-full rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <SparkIcon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-forest-950">Your Details</h3>
              </div>

              <div className="mt-7 space-y-7">
                <SliderField
                  id="bill"
                  label="Monthly electricity bill"
                  value={bill}
                  min={CALC.limits.bill.min}
                  max={CALC.limits.bill.max}
                  step={CALC.limits.bill.step}
                  prefix="₹"
                  onChange={setBill}
                  hint="Your average monthly electricity bill amount."
                />
                <SliderField
                  id="rate"
                  label="Electricity rate per unit"
                  value={rate}
                  min={CALC.limits.rate.min}
                  max={CALC.limits.rate.max}
                  step={CALC.limits.rate.step}
                  prefix="₹"
                  suffix="/unit"
                  onChange={setRate}
                  hint="Tariff you pay per unit (kWh). Check your bill for the exact figure."
                />
                <SliderField
                  id="size"
                  label="Estimated system size"
                  value={size}
                  min={CALC.limits.size.min}
                  max={CALC.limits.size.max}
                  step={CALC.limits.size.step}
                  suffix="kW"
                  onChange={setSize}
                  hint="Not sure? Use the recommended capacity shown in the results."
                />
              </div>

              <div className="mt-8 flex items-center justify-between gap-3 rounded-2xl bg-ink-50 px-4 py-3">
                <div className="flex items-center gap-2.5 text-sm text-ink-600">
                  <ChartIcon className="h-4.5 w-4.5 text-forest-600" />
                  <span>
                    Units consumed:{" "}
                    <strong className="text-forest-900">
                      {num(results.unitsConsumed)} kWh/month
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-600 transition-colors hover:border-forest-300 hover:text-forest-700"
                >
                  Reset
                </button>
              </div>
            </div>
          </Reveal>

          {/* Results */}
          <Reveal delay={120}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-forest-950 p-6 shadow-soft sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-solar-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-forest-500/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-solar-300 ring-1 ring-white/15">
                    <BoltIcon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-bold text-white">Estimated Results</h3>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <ResultCard
                    label="Estimated Solar Capacity"
                    value={`${num(results.recommendedSize, 1)} kW`}
                    sub={`Recommended · you selected ${num(size, 1)} kW`}
                  />
                  <ResultCard
                    label="Estimated Monthly Savings"
                    value={inr(results.monthlySavings)}
                    sub={`Bill ≈ ${inr(results.newBill)} after solar`}
                    highlight
                  />
                  <ResultCard
                    label="Estimated Yearly Savings"
                    value={inr(results.yearlySavings)}
                    sub={`${num(results.offset)}% of your usage offset`}
                  />
                  <ResultCard
                    label="Approximate Payback"
                    value={
                      results.payback > 0 && results.payback < 50
                        ? `${results.payback.toFixed(1)} yrs`
                        : "—"
                    }
                    sub={`System cost ≈ ${inr(results.systemCost)}`}
                  />
                </div>

                {/* Bill comparison */}
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-forest-100/70">
                    <span>Bill Comparison</span>
                    <span>per month</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    <CompareBar
                      label="Without solar"
                      amount={bill}
                      max={bill}
                      tone="muted"
                    />
                    <CompareBar
                      label="With solar (est.)"
                      amount={results.newBill}
                      max={bill}
                      tone="solar"
                    />
                  </div>
                  <p className="mt-4 text-xs text-forest-100/70">
                    Recommended capacity for your usage:{" "}
                    <strong className="text-solar-300">
                      ≈ {results.recommendedSize} kW
                    </strong>
                  </p>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-solar-400/10 p-4 ring-1 ring-solar-400/25">
                  <ShieldIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-solar-300" />
                  <p className="text-[0.75rem] leading-relaxed text-forest-100/80">
                    <strong className="text-solar-200">Please note:</strong> These are
                    indicative estimates only, not guaranteed savings. Actual generation
                    and savings depend on site conditions, shading, orientation, equipment
                    and local tariffs. Government subsidy, if applicable, may further
                    reduce the payback period. A site assessment gives you an accurate figure.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ResultCard({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        highlight
          ? "border-solar-400/40 bg-solar-400/12"
          : "border-white/10 bg-white/[0.05]"
      )}
    >
      <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-forest-100/70">
        {label}
      </p>
      <p
        className={cn(
          "mt-1.5 font-display text-xl font-extrabold leading-none sm:text-2xl",
          highlight ? "text-solar-300" : "text-white"
        )}
      >
        {value}
      </p>
      <p className="mt-1.5 text-[0.72rem] text-forest-100/65">{sub}</p>
    </div>
  );
}

function CompareBar({
  label,
  amount,
  max,
  tone,
}: {
  label: string;
  amount: number;
  max: number;
  tone: "muted" | "solar";
}) {
  const pct = max > 0 ? Math.max(4, (amount / max) * 100) : 4;
  return (
    <div>
      <div className="flex items-center justify-between text-[0.78rem]">
        <span className="font-medium text-forest-100/85">{label}</span>
        <span className="font-bold text-white">{inr(amount)}</span>
      </div>
      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            tone === "solar"
              ? "bg-gradient-to-r from-forest-400 to-solar-400"
              : "bg-white/25"
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
