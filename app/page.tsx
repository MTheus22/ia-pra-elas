export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <p className="text-sm uppercase tracking-[0.3em] text-rose-300">IA para Elas</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Base local-first para intake anônimo, chat empático e revisão administrativa.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-slate-300">
          Este esqueleto já nasce com Next.js App Router, Supabase local com migrations e a tabela
          inicial de sessões para armazenar formulário e histórico de conversa sem PII.
        </p>
      </div>
    </main>
  );
}