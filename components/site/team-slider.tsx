"use client";

import { useState } from "react";

const slides = [
  { name: "Philip Oladele", text: "Strategy, growth and client success.", image: "/philip-oladele.jpg", pos: "center 14%" },
  { name: "Esthanova", text: "UI/UX, customer service and content strategy.", image: "/esthanova.jpg", pos: "center 12%" },
  { name: "Daniel Oladele", text: "Graphics, motion and trailers.", image: "/daniel-oladele.jpg", pos: "center" },
];

export function TeamSlider() {
  const [i, setI] = useState(0);
  const s = slides[i];
  return (
    <div>
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.image} alt={s.name} style={{ objectPosition: s.pos }} className="h-[28rem] w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
          <p className="text-xs uppercase tracking-[0.2em] opacity-80">0{i + 1}</p>
          <h3 className="font-serif text-2xl">{s.name}</h3>
          <p className="text-sm opacity-90">{s.text}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {slides.map((x, n) => (
          <button key={x.name} type="button" aria-label={x.name} onClick={() => setI(n)}
            className={`h-2.5 rounded-full transition-all ${n === i ? "w-8 bg-primary" : "w-2.5 bg-border"}`} />
        ))}
      </div>
    </div>
  );
}
