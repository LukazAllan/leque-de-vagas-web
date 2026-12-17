// Mesma altura dos cartões de verdade, para a página não pular quando eles
// chegarem. O pulso só anima para quem não pediu menos movimento.
export default function ListaEsqueleto() {
  return (
    <ul className="lista" aria-hidden="true">
      <li className="cartao esqueleto" />
      <li className="cartao esqueleto" />
      <li className="cartao esqueleto" />
    </ul>
  );
}
