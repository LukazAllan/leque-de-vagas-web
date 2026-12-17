/* O esqueleto tem mais ou menos a altura do conteúdo real: um "Carregando..."
   de uma linha no lugar de um bloco grande faz a página pular quando o dado
   chega. */
export default function Carregando() {
  return (
    <div className="detalhes" aria-busy="true">
      <div className="esqueleto esqueleto-titulo" />
      <div className="esqueleto esqueleto-linha" />
      <div className="esqueleto esqueleto-linha" />
      <div className="esqueleto esqueleto-curto" />
    </div>
  );
}
