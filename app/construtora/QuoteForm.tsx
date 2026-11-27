'use client';
import { useState } from 'react';

const steps = ['Tipo de obra', 'Momento', 'Contato'] as const;
const tipos = ['Residência', 'Edifício residencial', 'Comercial / galpão', 'Reforma ou ampliação', 'Laudo / projeto'];
const momentos = ['Tenho só o terreno', 'Tenho projeto aprovado', 'Obra em andamento', 'Ainda estou pesquisando'];

export default function QuoteForm() {
  const [step, setStep] = useState(0);
  const [tipo, setTipo] = useState('');
  const [momento, setMomento] = useState('');
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="border border-white/15 p-8 md:p-12" role="status">
        <p className="font-mono text-xs tracking-[.2em] text-[var(--accent)]">PEDIDO REGISTRADO · DEMONSTRAÇÃO</p>
        <p className="mt-6 text-3xl font-semibold leading-tight md:text-4xl">Obrigado. Um engenheiro retornaria em até 1 dia útil.</p>
        <p className="mt-4 text-white/60">Este é um site conceitual: nenhum dado foi enviado ou armazenado.</p>
        <button onClick={() => { setDone(false); setStep(0); setTipo(''); setMomento(''); }} className="mt-8 font-mono text-xs tracking-[.2em] underline underline-offset-4">REFAZER SIMULAÇÃO</button>
      </div>
    );
  }

  const Option = ({ value, current, onPick }: { value: string; current: string; onPick: (v: string) => void }) => (
    <button
      type="button"
      onClick={() => { onPick(value); setStep((s) => s + 1); }}
      aria-pressed={current === value}
      className={`group flex w-full items-center justify-between border-b border-white/15 py-5 text-left text-xl transition-colors hover:text-[var(--accent)] md:text-2xl ${current === value ? 'text-[var(--accent)]' : ''}`}
    >
      {value}
      <span aria-hidden className="font-mono text-sm transition-transform group-hover:translate-x-1">→</span>
    </button>
  );

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setDone(true); }}
      className="border border-white/15 p-6 md:p-10"
      aria-label="Simulação de pedido de orçamento"
    >
      <div className="mb-8 flex items-center gap-3 font-mono text-[11px] tracking-[.2em]">
        {steps.map((s, i) => (
          <button key={s} type="button" disabled={i > step} onClick={() => setStep(i)} className={`flex items-center gap-2 ${i === step ? 'text-[var(--accent)]' : i < step ? 'text-white' : 'text-white/55'}`}>
            <span>0{i + 1}</span><span className="hidden sm:inline">{s.toUpperCase()}</span>
            {i < steps.length - 1 && <span aria-hidden className="ml-1 inline-block h-px w-6 bg-current opacity-40" />}
          </button>
        ))}
      </div>

      {step === 0 && (<fieldset><legend className="mb-4 text-white/60">O que você quer construir?</legend>{tipos.map((t) => <Option key={t} value={t} current={tipo} onPick={setTipo} />)}</fieldset>)}
      {step === 1 && (<fieldset><legend className="mb-4 text-white/60">Em que momento está o projeto?</legend>{momentos.map((t) => <Option key={t} value={t} current={momento} onPick={setMomento} />)}</fieldset>)}
      {step === 2 && (
        <div className="grid gap-6">
          <p className="text-white/60">{tipo} · {momento}</p>
          {[
            { id: 'nome', label: 'Seu nome', type: 'text', auto: 'name' },
            { id: 'tel', label: 'WhatsApp', type: 'tel', auto: 'tel' },
            { id: 'cidade', label: 'Cidade da obra', type: 'text', auto: 'address-level2' },
          ].map((f) => (
            <label key={f.id} className="grid gap-2">
              <span className="font-mono text-[11px] tracking-[.2em] text-white/60">{f.label.toUpperCase()}</span>
              <input required id={f.id} name={f.id} type={f.type} autoComplete={f.auto} className="border-b border-white/30 bg-transparent py-3 text-xl outline-none transition-colors focus:border-[var(--accent)]" />
            </label>
          ))}
          <button type="submit" className="mt-2 inline-flex items-center justify-between bg-[var(--accent)] px-6 py-5 text-lg font-semibold text-[#0E0E0C] transition-transform hover:-translate-y-0.5">
            Enviar pedido de visita técnica <span aria-hidden>→</span>
          </button>
          <p className="text-xs text-white/45">Demonstração: ao enviar, nada é transmitido.</p>
        </div>
      )}
    </form>
  );
}
