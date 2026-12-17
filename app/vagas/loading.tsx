export default function Loading() {
  // Esqueleto do site: a mesma altura do conteúdo real evita que a página
  // pule quando os dados chegam.
  return (
    <ul className="lista">
      {[1, 2, 3, 4].map((n) => (
        <li key={n} className="cartao esqueleto" />
      ))}
    </ul>
  );
}
