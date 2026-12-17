import { useId, type ComponentProps } from "react";

type Props = ComponentProps<"textarea"> & {
  rotulo: string;
  erro?: string;
};

/* O irmão do Campo para texto longo (aula 08, frente 2). Mesmo rótulo, mesmo
   erro, mesma ligação pelo id — só a entrada é um <textarea>. Se um dia o
   Campo mudar o jeito de mostrar erro, este muda junto, no mesmo commit. */
export default function AreaDeTexto({ rotulo, erro, className = "", ...props }: Props) {
  const id = useId();
  const idDoErro = `${id}-erro`;

  return (
    <div className="campo">
      <label htmlFor={id} className="campo-rotulo">
        {rotulo}
      </label>
      <textarea
        id={id}
        rows={5}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? idDoErro : undefined}
        className={`campo-entrada ${className}`.trim()}
        {...props}
      />
      {erro && (
        <p id={idDoErro} className="campo-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
