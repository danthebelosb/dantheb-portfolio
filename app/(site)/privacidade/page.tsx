import type { Metadata } from 'next';
import { linkExt } from '../../../lib/site';
import { Footer, Header } from '../_components/Chrome';

export const metadata: Metadata = { title: 'Política de privacidade' };

export default function Privacidade() {
  const base = linkExt ? 'index.html' : './';
  return (
    <>
      <Header base={base} />
      <main className="mx-auto max-w-3xl px-5 py-20 md:py-28">
        <h1 className="text-5xl font-semibold tracking-[-.045em] md:text-6xl">Política de privacidade</h1>
        <p className="mt-4 text-sm text-[var(--ink)]/65">Última atualização: 27 de novembro de 2026 · Texto sujeito a revisão profissional.</p>
        <div className="mt-12 grid gap-8 text-lg leading-relaxed text-[var(--ink)]/80 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-[var(--ink)]">
          <section><h2>Quem somos</h2><p className="mt-3">Danthe Dev é o serviço de criação de sites de Danthe, com base em Poços de Caldas, MG.</p></section>
          <section><h2>Que dados coletamos</h2><p className="mt-3">Este site não tem cadastro e não armazena os dados do formulário de contato. Ao enviar o formulário, as informações que você digitou (nome, empresa e mensagem) abrem uma conversa no WhatsApp ou um e-mail, e só passam a existir lá, por decisão sua.</p></section>
          <section><h2>Para que usamos</h2><p className="mt-3">Usamos as informações que você enviar apenas para responder ao seu contato e, se você quiser, preparar uma proposta.</p></section>
          <section><h2>Cookies e métricas</h2><p className="mt-3">Este site não usa cookies de publicidade. Se forem adicionadas métricas de acesso, esta página será atualizada antes.</p></section>
          <section><h2>Seus direitos</h2><p className="mt-3">Você pode pedir a qualquer momento para ver, corrigir ou apagar as informações que nos enviou, pelo mesmo canal em que entrou em contato. Seguimos a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p></section>
        </div>
      </main>
      <Footer base={base} />
    </>
  );
}
