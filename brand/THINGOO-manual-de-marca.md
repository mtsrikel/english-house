# THINGOO · Manual de aplicação da marca (v1.0, dez/2026)

Este é o guia para aplicar a marca THINGOO no app, no site e nas lojas. Os arquivos citados estão no pacote `thingoo-logo-final.zip`, nas pastas `svg/` e `png/`.

---

## 1. Conceito

**THINGOO: Learn English through everything.**
O "oo" do nome vira um par de **olhos curiosos** olhando para as coisas em volta. A marca é moderna, amigável e curiosa, sem parecer infantil. O **Paddy**, a ovelha, é o **mascote**. Ele não faz parte do logo.

---

## 2. Versões do logo

| Arquivo | Quando usar |
|---|---|
| `thingoo-logo-transparente-verde` (svg/png) | **Versão principal.** Fundos claros: creme, branco ou amarelo. |
| `thingoo-logo-transparente-creme` (svg/png) | Fundos escuros, como o verde #16302B ou fotos escuras. |
| `thingoo-logo-claro` | Logo já aplicado sobre fundo creme, para apresentações. |
| `thingoo-logo-escuro` | Logo já aplicado sobre fundo verde, para apresentações. |
| `thingoo-logo-mono-preto` | Impressão em 1 cor e documentos. |
| `thingoo-logo-mono-branco` | Sobre fotos ou cores não previstas na paleta. |
| `thingoo-simbolo-olhos` | Só os olhos, para avatar, loading, selos e marca d'água. |

- Os PNGs vêm em duas larguras: **800 px** (web e UI) e **2400 px** (alta resolução).
- No código, **prefira os SVGs**.
- O logo é sempre em **minúsculas**: `thingoo`. Em texto corrido, escreva **THINGOO** ou **Thingoo**.

### Área de proteção
Deixe em volta do logo um espaço livre com a altura de um "o" do logo. Nenhum texto, borda ou elemento deve entrar nessa área.

### Tamanho mínimo
- **Logo:** 96 px de largura na tela, ou 25 mm impresso.
- **Símbolo dos olhos:** 20 px.
- Abaixo de 96 px de largura, use o símbolo ou o ícone do app no lugar do logo.

---

## 3. Cores

| Nome | HEX | RGB | Uso |
|---|---|---|---|
| Forest Green | `#16302B` | 22, 48, 43 | Cor principal: logo, textos, botões primários, fundos escuros |
| Warm Yellow | `#FFD166` | 255, 209, 102 | Fundo do ícone, destaques, conquistas, pupilas no modo escuro |
| Coral | `#FF7A59` | 255, 122, 89 | Pupilas do logo claro e acentos pontuais (badges, notificações) |
| Cream | `#F7F3E8` | 247, 243, 232 | Fundo padrão do app |
| Charcoal | `#2D2D2D` | 45, 45, 45 | Pupilas do ícone e texto secundário |

**Contraste (WCAG)**

- Verde sobre creme: 12.7:1. Aprovado para qualquer texto.
- Verde sobre amarelo: 9.8:1. Aprovado.
- Coral sobre verde: 5.5:1. Aprovado para textos a partir de 14 px em bold.
- Coral sobre creme: 2.3:1. **Nunca use para texto.** Só para elementos decorativos.

### Tokens para o código
```css
:root {
  --thg-green:  #16302B;  /* primary */
  --thg-yellow: #FFD166;  /* accent / icon bg */
  --thg-coral:  #FF7A59;  /* highlight, decorative only on light bg */
  --thg-cream:  #F7F3E8;  /* app background */
  --thg-charcoal: #2D2D2D;/* secondary text */
  --thg-font: "Outfit", system-ui, sans-serif;
  --thg-radius: 16px;     /* cards; 12px inputs; 999px pills */
}
```

**Modo escuro:** use fundo `#16302B`, texto `#F7F3E8` e acentos `#FFD166`.

---

## 4. Tipografia

- **Fonte:** Outfit (Google Fonts, licença gratuita SIL OFL).
- **Logo:** Outfit Bold (700), já convertido em curvas nos arquivos. Não redigite o logo com a fonte.
- **Títulos:** Outfit SemiBold ou Bold (600–700).
- **Texto e interface:** Outfit Regular ou Medium (400–500), com mínimo de 16 px no corpo do texto.
- **Import:** `https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap`

---

## 5. Ícone do app

O ícone padrão é o **amarelo**: olhos verdes com pupilas carvão. O ícone **verde** é a alternativa para modo escuro e para materiais de marketing.

| Plataforma | Arquivo |
|---|---|
| **App Store (iOS)** | `thingoo-icone-amarelo-loja-1024.png`. É quadrado e sem transparência, porque a Apple arredonda os cantos. No Xcode, basta 1 imagem de 1024. |
| **Google Play** | `thingoo-icone-amarelo-512.png` na ficha da loja. |
| **Android, ícone adaptativo** | Foreground: `thingoo-android-foreground-432.png` ou svg. Background: `thingoo-android-background-432.png`, que é amarelo liso (#FFD166). Monochrome (Android 13+): `thingoo-android-monochrome-432.png`. |
| **PWA / manifest** | `thingoo-icone-amarelo-192.png` e `thingoo-icone-amarelo-512.png` |
| **apple-touch-icon** | `thingoo-icone-amarelo-180.png` |
| **Favicon** | `favicon.ico` (16, 32 e 48) e `thingoo-icone-amarelo-32.png` |

Os ícones arredondados (`thingoo-icone-amarelo-*.png`) servem para mockups, para o site e para redes sociais. Nas lojas, use as versões `-loja`.

**Splash screen:** fundo `#FFD166` com o símbolo dos olhos centralizado em verde, ocupando cerca de 30% da largura. Outra opção é fundo `#16302B` com o logo creme.

---

## 6. Paddy, o mascote

- O Paddy aparece **nas telas e em campanhas**: onboarding, estados vazios, conquistas, mensagens de erro e celebrações.
- **Ele não substitui o logo** e não deve aparecer junto com o logo no mesmo bloco.
- Mantenha as características dele: lã creme, rosto e pernas em carvão, boné verde com detalhe amarelo. Não redesenhe o personagem.
- Ele combina bem com o fundo creme e com cartões amarelos.

---

## 7. Interface (base)

- **Fundo:** creme `#F7F3E8`. **Cartões:** branco ou creme mais claro, com raio de 16 px e sombra suave ou nenhuma.
- **Botão primário:** fundo verde e texto creme. **Botão secundário:** contorno verde de 2 px.
- **Destaques e progresso:** amarelo. **Alertas leves e badges:** coral.
- **Ícones de interface:** traço arredondado de 2 px em verde (Lucide e Phosphor funcionam bem).
- **Bônus:** os olhos podem virar um loading animado, com as pupilas girando ou olhando para os lados.

---

## 8. Não faça

- Não mude as cores do logo fora das versões listadas acima.
- Não troque a fonte do logo nem o redigite.
- Não estique, gire, aplique sombra, contorno ou gradiente.
- Não coloque o logo verde em fundo escuro, nem o logo creme em fundo claro.
- Não remova as pupilas nem mude a posição delas. Elas olham para cima e para a direita.
- Não use coral para texto sobre fundo claro.
- Não use o Paddy como ícone do app.
- Não aplique o logo sobre fotos muito detalhadas sem uma faixa sólida por trás.

---

## 9. Checklist rápido para o dev

1. Importe a fonte Outfit e os tokens de cor (seção 3).
2. Use `thingoo-logo-transparente-verde.svg` no header claro e a versão `-creme` no modo escuro.
3. Configure os ícones: iOS 1024 `-loja`, Android adaptativo (foreground + background amarelo + monochrome), PWA 192/512, favicon.
4. Faça a splash em amarelo com os olhos.
5. Use o Paddy nos estados vazios e nas conquistas, não no logo.
