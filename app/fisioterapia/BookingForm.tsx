'use client';
import { useState } from 'react';

const especialidades = ['Ortopédica e dor', 'Esportiva', 'Pilates clínico', 'Pós-operatório', 'Neurológica', 'Ainda não sei'];
const periodos = ['Manhã', 'Tarde', 'Noite'];

export default function BookingForm() {
  const [esp, setEsp] = useState('');
  const [per, setPer] = useState('');
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="rounded-[28px] bg-[var(--ink)] p-8 text-[var(--bg)] md:p-12">
        <p className="text-sm uppercase tracking-[.18em] opacity-60">Demonstração</p>
        <p className="mt-4 [font-family:'Fraunces_Variable',serif] text-4xl leading-tight">Pedido recebido. <em className="text-[var(--accent-soft)]">Até logo.</em></p>
        <p className="mt-4 opacity-70">Em um site real, a recepção confirmaria o horário pelo WhatsApp. Aqui nenhum dado foi enviado.</p>
        <button onClick={() => { setSent(false); setEsp(''); setPer(''); }} className="mt-8 rounded-full border border-current px-5 py-2 text-sm">Simular de novo</button>
      </div>
    );
  }

  const chip = (v: string, cur: string, set: (s: string) => void, name: string) => (
    <label key={v} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--accent)] ${cur === v ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]' : 'border-[var(--ink)]/20 hover:border-[var(--ink)]'}`}>
      <input type="radio" name={name} value={v} checked={cur === v} onChange={() => set(v)} className="sr-only" required />
      {v}
    </label>
  );

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[28px] bg-white/70 p-6 shadow-[0_1px_0_rgba(0,0,0,.04),0_30px_60px_-30px_rgba(90,40,20,.25)] ring-1 ring-black/5 md:p-10" aria-label="Simulação de agendamento">
      <fieldset>
        <legend className="text-sm font-semibold">Qual atendimento você procura?</legend>
        <div className="mt-4 flex flex-wrap gap-2">{especialidades.map((v) => chip(v, esp, setEsp, 'esp'))}</div>
      </fieldset>
      <fieldset className="mt-8">
        <legend className="text-sm font-semibold">Melhor período</legend>
        <div className="mt-4 flex flex-wrap gap-2">{periodos.map((v) => chip(v, per, setPer, 'per'))}</div>
      </fieldset>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">Nome
          <input required autoComplete="name" className="rounded-2xl border border-[var(--ink)]/15 bg-white px-4 py-3.5 text-base font-normal outline-none focus:border-[var(--accent)]" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">WhatsApp
          <input required type="tel" autoComplete="tel" placeholder="(35) 9 0000-0000" className="rounded-2xl border border-[var(--ink)]/15 bg-white px-4 py-3.5 text-base font-normal outline-none focus:border-[var(--accent)]" />
        </label>
      </div>
      <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-6 py-4 text-base font-semibold text-white transition-transform hover:-translate-y-0.5">
        Pedir horário <span aria-hidden>→</span>
      </button>
      <p className="mt-3 text-center text-xs opacity-55">Demonstração: nenhum dado é enviado.</p>
    </form>
  );
}
