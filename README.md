# Maria Vitória | Fisioterapia Pélvica Infantil

Portfólio profissional de página única, feito para a Maria Vitória enviar a clínicas.
HTML, CSS e JavaScript puros, sem build e sem dependência: abrir o `index.html` no
navegador já funciona.

## Estrutura

```
index.html
assets/
  css/style.css
  js/main.js
  img/
    maria-vitoria-hero.jpg      (topo)
    maria-vitoria-retrato.jpg   (Quem sou)
    favicon.svg
```

A logo definitiva ainda não existe. O sol do cabeçalho é um desenho feito para este projeto,
na linha da referência enviada. Quando a logo dela ficar pronta, substitui o `svg.marca__sol`
no `index.html` (o comentário `ESPAÇO DA LOGO` marca o lugar).

## O que ainda precisa ser preenchido

Marcado com `<!-- EDITAR: ... -->` no `index.html`:

- **WhatsApp** — trocar `5500000000000` em todos os links `wa.me` (formato: 55 + DDD + número).
- **CREFITO** — número real, na seção "Quem sou" e no rodapé.
- **Cursos de atualização** — a linha do tempo diz "cinco cursos" de forma genérica. Quando os
  certificados estiverem em mão, listar nome e ano de cada um.
- **Textos da seção "Quem sou"** — precisam de aprovação da Maria Vitória antes do envio.
- **`<meta name="robots" content="noindex, nofollow">`** — tirar quando os dados reais entrarem,
  hoje ele impede o Google de indexar a versão de rascunho.

## Publicar no GitHub Pages

O repositório precisa ser público (Pages não publica repositório privado em conta free).
Depois: *Settings → Pages → Source: Deploy from a branch → `main` / `root`*.
O site fica em `https://<usuario>.github.io/<repositorio>/`.

## Decisões de design

- Público do portfólio: **clínicas e recrutadores**, não pacientes.
- Paleta quente (âmbar, terracota e creme) para fugir do roxo, azul e verde padrão da saúde.
- Tipografia: **Fraunces** nos títulos e **Figtree** no texto.
- Sem seção escura e sem travessão no texto.
- Duas faixas ficam montadas por cima da emenda entre dobras: a faixa branca de informações
  rápidas (topo) e o bloco amarelo de contato (final).
