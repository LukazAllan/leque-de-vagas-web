import Link from "next/link";

export const metadata = {
  title: "Termos de uso · Leque de Vagas",
};

export default function Termos() {
  return (
    <>
      <p className="pagina-numero">Institucional</p>
      <h1>Termos de uso</h1>
      <p className="atualizacao">Atualizada em janeiro de 2026</p>

      <p>
        Estes termos valem para quem busca vagas e para quem publica por uma
        empresa. Ao usar o Leque de Vagas, você concorda com eles — e com a
        nossa <Link href="/privacidade">política de privacidade</Link>.
      </p>

      <section>
        <h2>Para quem procura</h2>
        <p>
          As informações que você envia numa candidatura devem ser suas e
          verdadeiras. Você pode se candidatar às vagas abertas com uma conta
          de candidata e acompanhar cada envio na sua área.
        </p>
      </section>

      <section>
        <h2>Para quem publica</h2>
        <p>
          A empresa é responsável pelo que escreve no anúncio. Descreva a vaga
          com clareza, respeite quem está começando e mantenha o perfil da
          empresa atualizado. Vagas arquivadas deixam de aparecer no mural.
        </p>
      </section>

      <section>
        <h2>Conteúdo do Leque</h2>
        <p>
          Vagas publicadas pelo time e textos do site podem ser usados como
          referência, mas não como substituto de uma conversa com a empresa.
          O projeto é um lugar de encontro — não uma promessa de contratação.
        </p>
      </section>

      <p>
        Precisa de algum esclarecimento?{" "}
        <a href="mailto:contato@lequedevagas.com.br">Escreva para o time</a>.
      </p>

      <Link className="volta" href="/">
        ← voltar ao início
      </Link>
    </>
  );
}
