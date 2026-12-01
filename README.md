# Doce Viagem — Confeitaria Artesanal

> ⚠️ **Projeto demonstrativo de portfólio.** A marca Doce Viagem, os produtos, os números, o WhatsApp, o e-mail, o perfil do Instagram e a região de atendimento são **fictícios**.

One page para uma confeitaria artesanal de chocolates, doces finos e presentes personalizados, feita com HTML, CSS e JavaScript puros.

**Conceito:** transformar momentos especiais em experiências doces.

## Seções

1. **Hero**: "Pequenos momentos, grandes experiências." com chamadas para os produtos e para o WhatsApp
2. **Sobre a marca**: história, composição de fotos e contadores animados
3. **Vitrine**: seis produtos, cada um com botão de WhatsApp e mensagem própria
4. **Diferenciais**: produção artesanal, ingredientes, apresentação e personalização
5. **Ocasiões especiais**: aniversários, presentes e eventos
6. **Instagram**: grade de seis fotos simulando um feed
7. **Contato**: WhatsApp, Instagram, horário e região de atendimento
8. **Rodapé**: logotipo, navegação, redes sociais, contato e direitos

## Identidade visual

| Cor | Hex |
|---|---|
| Creme | `#F5E9DF` |
| Rosa antigo | `#D9A6A0` |
| Terracota | `#8B514B` |
| Marrom cacau | `#684638` |
| Off-white | `#FFFDF9` |

**Tipografia:** Playfair Display (títulos), DM Sans (textos) e Dancing Script (detalhes).

## Funcionalidades técnicas

| Funcionalidade | Implementação |
|---|---|
| Menu responsivo | Menu em tela cheia no mobile, com fechamento por `Esc` e `aria-expanded` |
| Navegação | `scroll-behavior: smooth`, com compensação do header fixo e link ativo por seção |
| Vitrine | CSS Grid: 3 colunas, depois 2, depois 1 |
| WhatsApp | Mensagem montada por produto a partir de `data-product` |
| Instagram | Links externos com `target="_blank"` e `rel="noopener"` |
| Animações | `IntersectionObserver` com efeito cascata; respeita `prefers-reduced-motion` |
| SEO | `title`, `description`, Open Graph e HTML semântico |
| Desempenho | `srcset` e `sizes` responsivos, `loading="lazy"`, `decoding="async"`, `width`/`height` contra layout shift e `preconnect` |

### Mensagem personalizada no WhatsApp

```html
<a href="#" class="btn btn--whats" data-product="Caixa Degustação">Consultar pelo WhatsApp</a>
```

```js
btn.href = whatsappUrl(`Olá! Tenho interesse na ${product} da Doce Viagem. Poderia me passar mais informações?`);
```

Para usar um número real, altere `WHATSAPP_NUMBER` em `assets/js/main.js`.

## Estrutura

```
doce-viagem/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/logo.svg
```

## Como executar

Abra o `index.html` no navegador, ou use a extensão Live Server do VS Code.

## Créditos

Fotos do [Unsplash](https://unsplash.com), usadas sob a Licença Unsplash e carregadas pelo CDN com tamanho e formato otimizados.

## Licença

Projeto livre para fins de estudo e portfólio.
