import type { ComponentProps } from "react";

/* O design system do Leque de Vagas começa aqui (aula 08): um botão, três
   jeitos. Quem usa escolhe a VARIANTE, não as classes — e no dia em que o
   botão mudar, ele muda neste arquivo só. */
const VARIANTES = {
  primario: "botao botao-primario",
  secundario: "botao botao-secundario",
  perigo: "botao botao-perigo",
};

type Props = ComponentProps<"button"> & {
  variante?: keyof typeof VARIANTES;
};

/* O className de quem usa serve para margem e posição, NUNCA para mudar a
   cara. Mudar a cara é variante nova. */
export default function Botao({
  variante = "primario",
  type = "button",
  className = "",
  ...props
}: Props) {
  return (
    <button
      // type="button" por padrão: dentro de um <form>, botão sem type envia
      // o formulário. Quem envia de propósito pede type="submit".
      type={type}
      className={`${VARIANTES[variante]} ${className}`.trim()}
      {...props}
    />
  );
}
