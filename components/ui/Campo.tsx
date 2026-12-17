import { useId, type ComponentProps } from "react";

type Props = ComponentProps<"input"> & {
  rotulo: string;
  erro?: string;
};

/* O campo inteiro (aula 08): rótulo, entrada e erro, já ligados entre si.
   Quem liga é o id — e quem sorteia o id é o React, para dois formulários na
   mesma página não disputarem o mesmo nome. */
export default function Campo({ rotulo, erro, className = "", ...props }: Props) {
  const id = useId();
  const idDoErro = `${id}-erro`;

  return (
    <div className="campo">
      <label htmlFor={id} className="campo-rotulo">
        {rotulo}
      </label>
      <input
        id={id}
        // O leitor de tela diz "inválido" e, em seguida, lê a frase do erro.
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
