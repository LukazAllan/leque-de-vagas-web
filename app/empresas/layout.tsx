export default function LayoutEmpresas({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="pagina">
      <p className="secao">Empresas</p>
      {children}
    </section>
  );
}
