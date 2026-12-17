import Link from "next/link";

export const metadata = {
  title: "Privacidade · Leque de Vagas",
};

export default function Privacidade() {
  return (
    <>
      <p className="pagina-numero">Institucional</p>
      <h1>Política de privacidade</h1>
      <p className="atualizacao">Atualizada em janeiro de 2026</p>

      <p>
        O Leque de Vagas existe para aproximar pessoas e oportunidades. Para
        isso, guardamos apenas o que é necessário e não vendemos nem compartilhamos
        seus dados com terceiros.
      </p>

      <section>
        <h2>O que fica guardado</h2>
        <p>
          Desde a aula 06, o que você escreve no site fica guardado num banco de
          dados: a sua conta (nome, e-mail e a senha cifrada — nunca a senha em
          si), as candidaturas que você envia e as vagas que você publica.
        </p>
      </section>

      <section>
        <h2>Como você entra</h2>
        <p>
          O login usa um cookie cifrado, que o JavaScript da página não consegue
          ler. Ele guarda só quem você é; o resto é consultado no banco a cada
          pedido. Assim, uma mudança de papel ou de empresa vale na hora.
        </p>
      </section>

      <section>
        <h2>Candidaturas</h2>
        <p>
          Ao se candidatar, a empresa recebe o nome, o e-mail e as habilidades
          que você marcou na vaga. Nada além disso é enviado. Suas candidaturas
          ficam visíveis para você na sua área.
        </p>
      </section>

      <p>
        Dúvidas? <a href="mailto:contato@lequedevagas.com.br">Fale com o time</a>.
        Ver também os <Link href="/termos">termos de uso</Link>.
      </p>

      <Link className="volta" href="/">
        ← voltar ao início
      </Link>
    </>
  );
}
