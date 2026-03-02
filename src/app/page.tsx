"use client";

import { useState } from "react";

const generateCard = (type: string) => {
  const prefixes: Record<string, string> = { visa: "4", mc: "5", amex: "34", discover: "6" };
  let num = prefixes[type] || "4";
  while (num.length < 15) num += Math.floor(Math.random() * 10);
  return { number: num.match(/.{1,4}/g)?.join(" ") || num, expiry: `${Math.floor(Math.random() * 12) + 1}/${Math.floor(Math.random() * 5) + 26}`, cvv: Math.floor(Math.random() * 9000 + 1000).toString() };
};

export default function Home() {
  const [type, setType] = useState("visa");
  const [card, setCard] = useState(generateCard("visa"));
  const [copied, setCopied] = useState("");

  const regenerate = () => setCard(generateCard(type));
  const copy = (val: string, label: string) => { navigator.clipboard.writeText(val); setCopied(label); setTimeout(() => setCopied(""), 2000); };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800"><div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl">💳</div><span className="text-xl font-bold">CreditCard.ai</span></div></header>
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-12"><h1 className="text-5xl font-bold mb-4">Fake Credit Card Generator</h1><p className="text-zinc-400 text-lg">Generate valid-looking test card numbers</p></div>
        <div className="flex gap-2 mb-8">{["visa", "mc", "amex", "discover"].map(t => <button key={t} onClick={() => { setType(t); setCard(generateCard(t)); }} className={`flex-1 py-3 rounded-xl font-medium uppercase ${type === t ? "bg-indigo-600" : "bg-zinc-800"}`}>{t}</button>)}</div>
        <div className="p-8 rounded-3xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 mb-8" style={{ background: type === "visa" ? "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" : type === "mc" ? "linear-gradient(135deg, #2d3436 0%, #636e72 100%)" : type === "amex" ? "linear-gradient(135deg, #004d40 0%, #00796b 100%)" : "linear-gradient(135deg, #1a1a1a 0%, #424242 100%)" }}>
          <div className="flex justify-between items-start mb-12"><div className="text-3xl font-bold">{type.toUpperCase()}</div><div className="text-2xl">💳</div></div>
          <div className="text-2xl font-mono mb-8 tracking-widest">{card.number}</div>
          <div className="flex justify-between"><div><div className="text-xs text-white/50">EXPIRES</div><div className="font-mono">{card.expiry}</div></div><div><div className="text-xs text-white/50">CVV</div><div className="font-mono">{card.cvv}</div></div></div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-8">{[{ l: "Number", v: card.number }, { l: "Expiry", v: card.expiry }, { l: "CVV", v: card.cvv }].map(x => <button key={x.l} onClick={() => copy(x.v, x.l)} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800">{copied === x.l ? "✓ Copied" : `Copy ${x.l}`}</button>)}</div>
        <button onClick={regenerate} className="w-full py-4 rounded-xl font-bold bg-indigo-600 hover:opacity-90">Generate New Card ↻</button>
        <p className="text-center text-zinc-500 text-sm mt-4">For testing only. Not real cards.</p>
      </div>
    </div>
  );
}
