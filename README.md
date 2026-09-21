# Maria Vitória — Fisioterapia Pélvica Infantil

Site institucional de página única. HTML, CSS e JavaScript puros, sem build e sem dependência —
abrir o `index.html` no navegador já funciona.

## Estrutura

```
index.html
assets/
  css/style.css
  js/main.js
  img/            <- as fotos entram aqui
```

## Imagens a adicionar

Enquanto os arquivos não existirem, o site mostra um placeholder tracejado no lugar
(não quebra o layout).

| Arquivo | Onde aparece | Proporção sugerida |
|---|---|---|
| `assets/img/maria-vitoria-hero.jpg` | Topo, foto principal | vertical, ~4:4.7 (ex.: 900×1060) |
| `assets/img/maria-vitoria-retrato.jpg` | Seção "Quem sou" | vertical, ~4:4.8 (ex.: 800×960) |

## O que ainda precisa ser preenchido

Todos os pontos estão marcados com `<!-- EDITAR: ... -->` no `index.html`:

- **WhatsApp** — trocar `5500000000000` em todos os links `wa.me` (formato: 55 + DDD + número).
- **CREFITO** — número real, na seção "Quem sou" e no rodapé.
- **Contato** — telefone, e-mail e Instagram no rodapé.
- **Endereço e horários** — rodapé.
- **Convênio** — confirmar a política na pergunta do FAQ.
- **Textos da seção "Quem sou"** — precisam de aprovação da Maria Vitória antes de publicar.

## Publicar no GitHub Pages

Depois de subir o repositório: *Settings → Pages → Source: Deploy from a branch → `main` / `root`*.
O site fica em `https://<usuario>.github.io/<repositorio>/`.

## Decisões de design

- Paleta quente (âmbar, terracota e creme) para fugir do roxo/azul/verde padrão da área da saúde.
- Tipografia: **Fraunces** nos títulos e **Figtree** no texto.
- Sem seções escuras, sem gradiente de fundo e sem ícone genérico — os ícones são SVG
  desenhados para este projeto.
- O público do site são os **pais**, não as crianças: linguagem adulta, direta e sem infantilização.
