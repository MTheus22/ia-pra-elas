export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-xl font-semibold text-foreground">
          Página não encontrada
        </h2>
        <p className="text-sm text-muted-foreground">
          A página que você procura não existe.
        </p>
      </div>
    </div>
  );
}
