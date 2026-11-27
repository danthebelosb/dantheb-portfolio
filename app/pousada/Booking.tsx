'use client';
import { useState } from 'react';

export default function Booking() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      aria-label="Simulação de pedido de reserva"
      className="grid gap-px overflow-hidden rounded-2xl bg-[#EFE6D2]/15 ring-1 ring-[#EFE6D2]/20 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.8fr_auto]"
    >
      {sent ? (
        <p role="status" className="col-span-full bg-[#0F1A17]/70 px-6 py-5 text-[#EFE6D2]">
          <span className="text-[#C9A45C]">Demonstração.</span> Em um site real, este pedido abriria uma conversa no WhatsApp da recepção. Nenhum dado foi enviado.
          <button type="button" onClick={() => setSent(false)} className="ml-3 underline underline-offset-4">Voltar</button>
        </p>
      ) : (
        <>
          <label className="grid gap-1 bg-[#0F1A17]/60 px-5 py-4 text-[11px] uppercase tracking-[.2em] text-[#EFE6D2]/60">Chegada
            <input required type="date" className="bg-transparent text-base normal-case tracking-normal text-[#EFE6D2] outline-none [color-scheme:dark]" />
          </label>
          <label className="grid gap-1 bg-[#0F1A17]/60 px-5 py-4 text-[11px] uppercase tracking-[.2em] text-[#EFE6D2]/60">Saída
            <input required type="date" className="bg-transparent text-base normal-case tracking-normal text-[#EFE6D2] outline-none [color-scheme:dark]" />
          </label>
          <label className="grid gap-1 bg-[#0F1A17]/60 px-5 py-4 text-[11px] uppercase tracking-[.2em] text-[#EFE6D2]/60">Hóspedes
            <select className="bg-transparent text-base normal-case tracking-normal text-[#EFE6D2] outline-none [&>option]:text-black" defaultValue="2">
              {['1', '2', '3', '4'].map((n) => <option key={n} value={n}>{n} {n === '1' ? 'adulto' : 'adultos'}</option>)}
            </select>
          </label>
          <button className="bg-[#C9A45C] px-8 py-5 font-semibold text-[#0F1A17] transition-colors hover:bg-[#E3C27C]">Consultar disponibilidade</button>
        </>
      )}
    </form>
  );
}
