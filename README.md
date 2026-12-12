# Prévia de Site para Empresas de Guincho

Página de apresentação (one-page) focada em conversão para empresas de guincho.
O visual usa fotos reais de atendimento, chamadas diretas para WhatsApp e telefone
e uma estrutura curta: hero, benefícios, cobertura/atendimento e CTA final.

## Como personalizar

Todo o conteúdo editável fica em `src/data/content.js`, no bloco `businessInfo`:

| Campo | O que alterar |
| --- | --- |
| `name` | Nome da empresa exibido no site |
| `city` | Cidade usada nas frases curtas |
| `cityState` | Cidade e estado (ex.: `Campinas - SP`) |
| `phoneDisplay` | Telefone exibido nos botões |
| `whatsappNumber` | DDI + DDD + número, somente dígitos |
| `areasServed` | Bairros, regiões e rodovias atendidas |

O link do WhatsApp, o link de ligação e o título da página são atualizados
automaticamente a partir desses dados.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```

A observação "Prévia demonstrativa desenvolvida para apresentação." fica no
rodapé e pode ser removida em `src/components/Footer.jsx` após a aprovação.
