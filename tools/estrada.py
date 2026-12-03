"""Gera o caminho ondulado dos sinais (lembra o intestino) em SVG.
Uso: python3 tools/estrada.py  -> imprime os dois SVGs (largo e estreito)."""
import math

SINAIS = [
    "Xixi na cama depois dos 5 anos",
    "Escapes de xixi durante o dia",
    "Segura até o último minuto",
    "Intestino preso ou com dor",
    "Infecção urinária que volta",
    "Medo de dormir fora de casa",
]

def svg(W, xL, xR, y0, gap, A, meias, larg, fonte, classe):
    L = xR - xL
    h = L / meias
    k = 0.364
    def onda(y, ida=True):
        # meia onda a meia onda, com tangente horizontal nos picos
        pts = []
        sinal = 1
        xs = [xL + i * h for i in range(meias + 1)]
        if not ida:
            xs = xs[::-1]
        ys = []
        for i, x in enumerate(xs):
            j = i if ida else meias - i
            ys.append(y + (A if j % 2 == 0 else -A))
        d = ""
        for i in range(meias):
            x0, x1 = xs[i], xs[i + 1]
            dx = x1 - x0
            d += " C%.1f %.1f %.1f %.1f %.1f %.1f" % (x0 + dx * k, ys[i], x1 - dx * k, ys[i + 1], x1, ys[i + 1])
        return xs, ys, d
    r = gap / 2
    caminho = ""
    textos = ""
    n = len(SINAIS)
    for i in range(n):
        y = y0 + i * gap
        ida = (i % 2 == 0)
        xs, ys, d = onda(y, ida)
        if i == 0:
            caminho += "M%.1f %.1f" % (xs[0], ys[0])
        caminho += d
        if i < n - 1:
            # curva em U ligando à próxima linha
            yfim = ys[-1]
            caminho += " A%.1f %.1f 0 0 %d %.1f %.1f" % (r, r, 1 if ida else 0, xs[-1], yfim + gap)
        # linha guia do texto: sempre da esquerda para a direita
        gx, gy, gd = onda(y, True)
        textos += '<path id="%s-t%d" d="M%.1f %.1f%s"/>' % (classe, i, gx[0], gy[0], gd)
    H = y0 + (n - 1) * gap + y0
    out = ['<svg class="estrada %s" viewBox="0 0 %d %d" role="img" aria-label="Sinais de alerta">' % (classe, W, H)]
    out.append('<defs>%s</defs>' % textos)
    out.append('<path class="estrada__sombra" d="%s" stroke-width="%d"/>' % (caminho, larg))
    out.append('<path class="estrada__tubo" d="%s" stroke-width="%d"/>' % (caminho, larg))
    out.append('<path class="estrada__miolo" d="%s" stroke-width="%d"/>' % (caminho, larg * 0.7))
    for i, t in enumerate(SINAIS):
        y = y0 + i * gap
        # o número fica no começo da linha, em cima do caminho
        cx = xL + 26
        fase = (cx - xL) / h  # 0..1 dentro da primeira meia onda
        cy = y + A * math.cos(math.pi * fase)
        out.append('<g class="estrada__item"><circle cx="%.1f" cy="%.1f" r="%d"/><text class="estrada__n" x="%.1f" y="%.1f">%d</text>' % (cx, cy, fonte * 0.85, cx, cy, i + 1))
        out.append('<text class="estrada__txt" font-size="%d"><textPath href="#%s-t%d" startOffset="%.1f%%" text-anchor="middle">%s</textPath></text></g>' % (fonte, classe, i, 50 + 26 * 100 / L, t))
    out.append('</svg>')
    return "".join(out)

print(svg(1000, 110, 890, 72, 112, 13, 5, 84, 27, "estrada--larga"))
print(svg(520, 84, 436, 62, 100, 9, 3, 76, 20, "estrada--estreita"))
