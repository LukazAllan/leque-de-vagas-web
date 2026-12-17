import type { Empresa } from "@/lib/tipos";
import CardDeEmpresa from "./CardDeEmpresas";

export default function MuralDeEmpresas({ empresas }: { empresas: Empresa[] }) {
  return (
    <section>
      <p className="numeros">
        <strong>{empresas.length}</strong> empresas conosco
      </p>

      {empresas.length === 0 ? (
        <p>Seu requerimento obteve nenhuma empresa</p>
      ) : (
        <ul className="lista">
          {empresas.map((empresa) => (
            <CardDeEmpresa key={empresa.slug} empresa={empresa} />
          ))}
        </ul>
      )}
    </section>
  );
}
