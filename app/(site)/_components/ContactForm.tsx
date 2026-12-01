'use client';
import { useState } from 'react';

const tipos = ['Site', 'Landing page', 'Sistema ou app', 'Redesign', 'Ainda não sei'];

export default function ContactForm({ whatsapp, email }: { whatsapp: string; email: string }) {
  const [tipo, setTipo] = useState('');
  const [status, setStatus] = useState<'idle' | 'sem-canal'>('idle');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Olá, Danthe! Sou ${f.get('nome')}${f.get('empresa') ? ` (${f.get('empresa')})` : ''}. Tenho interesse em: ${tipo || 'um projeto'}.\n\n${f.get('mensagem') ?? ''}`;
    if (whatsapp) window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else if (email) window.location.href = `mailto:${email}?subject=${encodeURIComponent('Contato pelo portfólio')}&body=${encodeURIComponent(text)}`;
    else setStatus('sem-canal');
  }

  const input = 'w-full border-b border-[var(--ink)]/25 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-[var(--ink)]/35 focus:border-[var(--accent)]';
  return (
    <form onSubmit={onSubmit} className="grid gap-7" aria-label="Enviar mensagem">
      <fieldset>
        <legend className="text-sm font-medium text-[var(--ink)]/70">O que você precisa?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {tipos.map((t) => (
            <label key={t} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--accent)] ${tipo === t ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-[var(--ink)]/20 hover:border-[var(--ink)]'}`}>
              <input type="radio" name="tipo" value={t} checked={tipo === t} onChange={() => setTipo(t)} className="sr-only" />{t}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium text-[var(--ink)]/70">Seu nome<input required name="nome" autoComplete="name" className={input} /></label>
        <label className="grid gap-1 text-sm font-medium text-[var(--ink)]/70">Empresa<input name="empresa" autoComplete="organization" className={input} /></label>
      </div>
      <label className="grid gap-1 text-sm font-medium text-[var(--ink)]/70">Conte um pouco sobre o projeto<textarea name="mensagem" rows={3} className={`${input} resize-none`} placeholder="Ex.: tenho uma clínica e quero um site com agendamento pelo WhatsApp" /></label>
      <button className="group inline-flex items-center justify-between gap-6 rounded-full bg-[var(--ink)] py-2 pl-7 pr-2 text-lg font-medium text-[var(--paper)] transition-colors hover:bg-[var(--accent)] sm:w-fit">
        Enviar pelo WhatsApp
        <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-[var(--accent)] transition-colors group-hover:bg-[var(--paper)] group-hover:text-[var(--accent)]">→</span>
      </button>
      {status === 'sem-canal' && <p role="status" className="text-sm text-[var(--accent)]">O canal de contato ainda está sendo configurado. Volte em breve.</p>}
      <p className="text-xs text-[var(--ink)]/65">Seus dados vão direto para a conversa com o Danthe e não ficam guardados neste site. Veja a <a href="privacidade" className="underline">política de privacidade</a>.</p>
    </form>
  );
}
