import Link from "next/link";
import MenuLink from "./MenuLink";

type Destino = { href: string; label: string };

const principais: Destino[] = [
  { href: "/vagas", label: "Vagas" },
  { href: "/empresas", label: "Empresas" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

const conta: Destino[] = [
  { href: "/entrar", label: "Entrar" },
  { href: "/cadastro", label: "Criar conta" },
  { href: "/painel", label: "Painel" },
];

/* Todas as rotas de página ficam aqui. O menu "Mais" garante que nada fique
   de fora quando a largura esconde os links secundários. Rotas dinâmicas
   (/vagas/[id], /empresas/[slug], /empresas/[slug]/editar) são alcançadas
   pelos seus índices: /vagas e /empresas. */
const todos: Destino[] = [
  { href: "/", label: "Início" },
  ...principais,
  ...conta,
  { href: "/vagas/nova", label: "Publicar vaga" },
  { href: "/privacidade", label: "Privacidade" },
  { href: "/termos", label: "Termos de uso" },
];

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <Link className="brand" href="/" aria-label="Leque de Vagas, página inicial">
        <span className="brand-mark" aria-hidden="true">✳</span>
        <span>leque<span className="highlight">.</span></span>
      </Link>

      <nav aria-label="Navegação principal">
        <div className="nav-principal">
          {principais.map(({ href, label }) => (
            <MenuLink key={href} href={href}>{label}</MenuLink>
          ))}
        </div>

        <div className="nav-conta">
          {conta.map(({ href, label }) => (
            <MenuLink key={href} href={href}>{label}</MenuLink>
          ))}
        </div>

        <details className="nav-mais">
          <summary>Mais</summary>
          <div className="nav-mais-menu">
            {todos.map(({ href, label }) => (
              <MenuLink key={href} href={href}>{label}</MenuLink>
            ))}
          </div>
        </details>

        <Link className="nav-cta" href="/vagas">
          Explorar vagas <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
