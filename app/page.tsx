"use client"

import { useState } from "react";

type Difficulty = "lesser" | "greater";

interface Solution {
  x1: number | null;
  x2: number | null;
  discriminant: number;
  type: "two-real" | "one-real" | "complex";
  x1Complex?: string;
  x2Complex?: string;
}

function solveQuadratic(a: number, b: number, c: number): Solution {
  const disc = b * b - 4 * a * c;

  if (disc > 0) {
    return {
      x1: (-b + Math.sqrt(disc)) / (2 * a),
      x2: (-b - Math.sqrt(disc)) / (2 * a),
      discriminant: disc,
      type: "two-real",
    };
  } else if (disc === 0) {
    return {
      x1: -b / (2 * a),
      x2: null,
      discriminant: disc,
      type: "one-real",
    };
  } else {
    const realPart = -b / (2 * a);
    const imagPart = Math.sqrt(-disc) / (2 * a);
    return {
      x1: null,
      x2: null,
      discriminant: disc,
      type: "complex",
      x1Complex: `${fmt(realPart)} + ${fmt(imagPart)}i`,
      x2Complex: `${fmt(realPart)} − ${fmt(imagPart)}i`,
    };
  }
}

function fmt(n: number): string {
  return parseFloat(n.toFixed(6)).toString();
}

export default function QuadraticSolver() {
  const [difficulty, setDifficulty] = useState<Difficulty>("lesser");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [result, setResult] = useState<Solution | null>(null);
  const [error, setError] = useState("");
  const [revealed, setRevealed] = useState(false);

  const isGreater = difficulty === "greater";

  const handleSolve = () => {
    setError("");
    setResult(null);
    setRevealed(false);

    const A = parseFloat(a);
    const B = parseFloat(b);
    const C = parseFloat(c);

    if (isNaN(A) || isNaN(B) || isNaN(C)) {
      setError("Please enter valid numbers for A, B, and C.");
      return;
    }
    if (A === 0) {
      setError("Coefficient A cannot be zero (not a quadratic equation).");
      return;
    }

    const sol = solveQuadratic(A, B, C);
    setResult(sol);
    setTimeout(() => setRevealed(true), 50);
  };

  const toggleDifficulty = () => {
    setDifficulty((d) => (d === "lesser" ? "greater" : "lesser"));
    setResult(null);
    setError("");
  };

  return (
    <div
      style={{ fontFamily: "'Courier New', monospace" }}
      className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6"
    >
      <div className="w-full max-w-lg">
        {/* Title */}
        <div className="mb-10 text-center">
          <div className="text-xs tracking-[0.4em] text-zinc-500 uppercase mb-2">
            Mathematical Solver
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">
            Quadratic
            <span className="text-amber-400"> ax² + bx + c</span>
          </h1>
          <div className="mt-3 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-40" />
        </div>

        {/* Difficulty toggle */}
        <div className="flex justify-end mb-6">
          <button
            onClick={toggleDifficulty}
            className={`
              relative px-5 py-2 text-xs tracking-widest uppercase border transition-all duration-300
              ${isGreater
                ? "border-red-500 text-red-400 bg-red-950/30 hover:bg-red-900/40"
                : "border-zinc-600 text-zinc-400 bg-zinc-900 hover:border-zinc-400 hover:text-zinc-200"
              }
            `}
          >
            <span className="mr-2 opacity-60">Mode:</span>
            {isGreater ? "⬆ Greater" : "⬇ Lesser"}
          </button>
        </div>

        {/* Input card */}
        <div className="border border-zinc-800 bg-zinc-900/60 p-8 backdrop-blur-sm">
          <div className={`grid gap-5 ${isGreater ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { label: "A", value: a, set: setA, desc: "Leading coeff." },
              { label: "B", value: b, set: setB, desc: "Linear coeff." },
              { label: "C", value: c, set: setC, desc: "Constant term" },
            ].map(({ label, value, set, desc }) => (
              <div key={label} className="flex flex-col gap-1">
                <label className="text-xs text-zinc-500 tracking-widest uppercase">
                  {label}
                  {isGreater && <span className="ml-2 text-zinc-600 normal-case tracking-normal">({desc})</span>}
                </label>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => { set(e.target.value); setResult(null); setError(""); }}
                  placeholder="0"
                  className="bg-zinc-950 border border-zinc-700 text-white text-xl px-4 py-3 outline-none focus:border-amber-400 transition-colors placeholder-zinc-700 w-full"
                />
              </div>
            ))}
          </div>

          {isGreater && (
            <div className="mt-5 p-4 border border-zinc-800 bg-zinc-950/50 text-zinc-400 text-sm leading-relaxed">
              <div className="text-amber-400 text-xs tracking-widest uppercase mb-2">Formula Reference</div>
              <div>Discriminant: <span className="text-zinc-200">Δ = B² − 4AC</span></div>
              <div className="mt-1">Roots: <span className="text-zinc-200">x = (−B ± √Δ) / 2A</span></div>
              <div className="mt-2 text-xs text-zinc-600">
                Δ &gt; 0 → two real roots &nbsp;|&nbsp; Δ = 0 → one root &nbsp;|&nbsp; Δ &lt; 0 → complex roots
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 px-4 py-3 border border-red-900 bg-red-950/40 text-red-400 text-sm">
              ⚠ {error}
            </div>
          )}

          <button
            onClick={handleSolve}
            className="mt-6 w-full py-4 bg-amber-400 text-zinc-950 font-bold text-sm tracking-[0.3em] uppercase hover:bg-amber-300 active:bg-amber-500 transition-colors duration-150"
          >
            ▶ Result
          </button>
        </div>

        {/* Result panel */}
        {result && (
          <div
            className={`mt-4 border bg-zinc-900/80 p-6 transition-all duration-500 ${
              revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            } ${
              result.type === "complex"
                ? "border-purple-700"
                : result.type === "one-real"
                ? "border-amber-600"
                : "border-emerald-700"
            }`}
            style={{ transform: revealed ? "translateY(0)" : "translateY(8px)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs tracking-widest uppercase text-zinc-500">Solution</div>
              <div
                className={`text-xs px-3 py-1 border tracking-wider uppercase ${
                  result.type === "complex"
                    ? "border-purple-700 text-purple-400 bg-purple-950/30"
                    : result.type === "one-real"
                    ? "border-amber-600 text-amber-400 bg-amber-950/30"
                    : "border-emerald-700 text-emerald-400 bg-emerald-950/30"
                }`}
              >
                {result.type === "complex"
                  ? "Complex roots"
                  : result.type === "one-real"
                  ? "One real root"
                  : "Two real roots"}
              </div>
            </div>

            {result.type === "two-real" && (
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "x₁", val: fmt(result.x1!) },
                  { label: "x₂", val: fmt(result.x2!) },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-zinc-950 p-4 border border-zinc-800">
                    <div className="text-xs text-zinc-600 mb-1">{label}</div>
                    <div className="text-2xl text-emerald-400 font-bold">{val}</div>
                  </div>
                ))}
              </div>
            )}

            {result.type === "one-real" && (
              <div className="bg-zinc-950 p-4 border border-zinc-800 inline-block min-w-32">
                <div className="text-xs text-zinc-600 mb-1">x</div>
                <div className="text-2xl text-amber-400 font-bold">{fmt(result.x1!)}</div>
              </div>
            )}

            {result.type === "complex" && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  { label: "x₁", val: result.x1Complex! },
                  { label: "x₂", val: result.x2Complex! },
                ].map(({ label, val }) => (
                  <div key={label} className="bg-zinc-950 p-4 border border-zinc-800">
                    <div className="text-xs text-zinc-600 mb-1">{label}</div>
                    <div className="text-xl text-purple-400 font-bold">{val}</div>
                  </div>
                ))}
              </div>
            )}

            {isGreater && (
              <div className="mt-4 pt-4 border-t border-zinc-800 text-sm text-zinc-500 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-zinc-700 text-xs mb-1">A</div>
                  <div className="text-zinc-300">{a}</div>
                </div>
                <div>
                  <div className="text-zinc-700 text-xs mb-1">B</div>
                  <div className="text-zinc-300">{b}</div>
                </div>
                <div>
                  <div className="text-zinc-700 text-xs mb-1">Δ</div>
                  <div className={result.discriminant >= 0 ? "text-emerald-400" : "text-purple-400"}>
                    {fmt(result.discriminant)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 text-center text-zinc-700 text-xs tracking-widest uppercase">
          Quadratic Equation Solver
        </div>
      </div>
    </div>
  );
}