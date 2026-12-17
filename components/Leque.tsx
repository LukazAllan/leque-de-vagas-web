import type { CSSProperties } from "react";

/**
 * O motivo gráfico do Leque: leitos de arcos que se abrem a partir de um
 * único ponto. É SVG puro, sem cliente e sem imagem externa — a mesma marca
 * aparece na capa, nas páginas de entrada e no perfil dos criadores.
 */
export default function Leque({
  className = "",
  raios = 13,
}: {
  className?: string;
  raios?: number;
}) {
  const pivô = { x: 200, y: 292 };
  const início = -160;
  const fim = -20;
  const ângulos = Array.from({ length: raios }, (_, i) =>
    início + ((fim - início) * i) / (raios - 1),
  );

  function ponto(ângulo: number, raio: number) {
    const radiano = (ângulo * Math.PI) / 180;
    return {
      x: +(pivô.x + raio * Math.cos(radiano)).toFixed(1),
      y: +(pivô.y + raio * Math.sin(radiano)).toFixed(1),
    };
  }

  function arco(raio: number) {
    const a = ponto(início, raio);
    const b = ponto(fim, raio);
    return `M ${a.x} ${a.y} A ${raio} ${raio} 0 0 1 ${b.x} ${b.y}`;
  }

  return (
    <svg
      className={`leque ${className}`.trim()}
      viewBox="0 0 400 310"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="leque-raios">
        {ângulos.map((ângulo, i) => {
          const p = ponto(ângulo, 210);
          return (
            <line
              key={i}
              x1={pivô.x}
              y1={pivô.y}
              x2={p.x}
              y2={p.y}
              style={{ "--i": i } as CSSProperties}
            />
          );
        })}
      </g>
      <g className="leque-arcos">
        {[64, 106, 148, 190].map((raio, i) => (
          <path key={raio} d={arco(raio)} style={{ "--i": i } as CSSProperties} />
        ))}
      </g>
      <g className="leque-pontos">
        {ângulos
          .filter((_, i) => i % 2 === 0)
          .map((ângulo) => {
            const p = ponto(ângulo, 210);
            return <circle key={ângulo} cx={p.x} cy={p.y} r="3" />;
          })}
      </g>
      <circle className="leque-pivo" cx={pivô.x} cy={pivô.y} r="6" />
    </svg>
  );
}
