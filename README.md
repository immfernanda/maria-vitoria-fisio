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
    maria-vitoria-hero.jpg      (foto original do topo)
    maria-vitoria-recorte.webp  (a mesma foto sem o fundo branco, usada no topo)
    gota.webp, gota-acenando.webp, gota-triste.webp  (o Gota, mascote do app, na seção "Conheça o Gota")
    gota-bexiga.webp, gota-bexiga-cheia.webp         (bexigas do app Gota; a cheia vai no cartão de incontinência)
    card-enurese.webp, card-infeccao.webp, card-constipacao.webp  (gotinha de xixi dormindo, bexiga doente e intestino preso, nos cartões)
tools/estrada.py                (gera o caminho ondulado dos sinais)
    maria-vitoria-retrato.jpg   (Quem sou)
    coluna.webp                 (desenho da coluna, fonte da máscara embutida no CSS)
    favicon.svg
```

A logo definitiva ainda não existe. O sol do cabeçalho é um desenho feito para este projeto,
na linha da referência enviada. Quando a logo dela ficar pronta, basta salvar o arquivo como
`assets/img/logo-sol.svg` (ou `.png`): o script troca o sol sozinho.

## O que ainda precisa ser preenchido

Marcado com `<!-- EDITAR: ... -->` no `index.html`:

- **WhatsApp** — trocar `5500000000000` em todos os links `wa.me` (formato: 55 + DDD + número).
- **CREFITO** — número real, na seção "Quem sou" e no rodapé.
- **Cursos de atualização** — a linha do tempo diz "cinco cursos" de forma genérica. Quando os
  certificados estiverem em mão, listar nome e ano de cada um.
- **Serviços do topo** — os selos sobre a foto (Trato urinário, Uroterapia, Biofeedback, Neuromodulação); confirmar com a Maria Vitória.
- **Textos da seção "Quem sou"** — precisam de aprovação da Maria Vitória antes do envio.
- **`<meta name="robots" content="noindex, nofollow">`** — tirar quando os dados reais entrarem,
  hoje ele impede o Google de indexar a versão de rascunho.

## Publicar no GitHub Pages

O repositório precisa ser público (Pages não publica repositório privado em conta free).
Depois: *Settings → Pages → Source: Deploy from a branch → `main` / `root`*.
O site fica em `https://<usuario>.github.io/<repositorio>/`.

## Elementos visuais

- **Coluna no canto esquerdo** (telas a partir de 1100px): o desenho enviado vira máscara e vai
  se preenchendo de cima para baixo conforme a pessoa rola a página. Para trocar o desenho,
  substituir `assets/img/coluna.webp` e regerar o `data:` no fim do `style.css`.
- **Estrada dos sinais**: um caminho ondulado que vai e volta como o intestino, centralizado, com o
  texto sempre lido da esquerda para a direita. Para mudar os sinais, editar a lista em
  `tools/estrada.py`, rodar `python3 tools/estrada.py` e colar os dois SVGs no lugar dos atuais.
- **Conheça o Gota**: seção antes dos sinais dizendo por que o app surgiu, com o botão "Experimente o Gota" (trocar o link em `EDITAR`).
- **Ordem da página (a história)**: topo, sinais, o que eu trato, uroterapia, Gota (a uroterapia continua em casa), quem sou, dúvidas e contato. A Nefrokids aparece na formação, em "Quem sou".
- **Cartões que viram** em "O que eu trato": no computador viram com o mouse, no celular com
  toque e viram carrossel de arrastar. As ilustrações seguem o traço das bexigas do Gota (contorno vinho, cores chapadas, rostinho de olhos fechados); são SVG dentro do `index.html` ou imagens do app; para usar
  foto de banco de imagem, trocar o `<svg class="giro__arte">` por `<img class="giro__arte" src="..." alt="">`.
- **Textos longos** ficam recolhidos em "Ler mais" (uroterapia e Quem sou).

## Decisões de design

- Público do portfólio: **clínicas e recrutadores**, não pacientes.
- Paleta quente (âmbar, terracota e creme) para fugir do roxo, azul e verde padrão da saúde.
- Tipografia: **Fraunces** nos títulos e **Figtree** no texto.
- Sem seção escura e sem travessão no texto.
- Superfícies foscas (grão leve por cima da página), vidro nos elementos que flutuam e sombras
  em camadas, para fugir do visual chapado.
