# Partida

Landing page de um app gamificado para aprender placas de trânsito e se preparar para a prova teórica do Detran, com uma seção dedicada a parcerias com autoescolas.

> **Projeto conceitual de portfólio.** Os números, depoimentos e estatísticas exibidos na página são fictícios e servem apenas para ilustrar o design.

🔗 **Demo:** _adicione aqui o link da Vercel_

![Preview da Partida](public/logo.png)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- React 19 + TypeScript
- Tailwind CSS
- [lucide-react](https://lucide.dev) para ícones
- `next/font` (Geist) e `next/image` para performance

## Destaques

- Layout totalmente responsivo (mobile, tablet e desktop)
- Menu mobile acessível (`aria-expanded`, `aria-label`, fecha ao navegar)
- Componentes reutilizáveis e tipados (`InfoCard`, `InfoCardHorizontal`)
- Navegação por âncoras com rolagem suave e compensação do header fixo
- Metadados de SEO e Open Graph para pré-visualização ao compartilhar o link

## Seções

1. Hero com chamada principal e mock do app
2. Problema ("Reprovar custa caro")
3. Solução e benefícios
4. Como funciona em 4 passos
5. Diferenciais
6. Depoimentos
7. Para autoescolas
8. CTA final e rodapé

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Para gerar a versão de produção:

```bash
npm run build
npm start
```

## Estrutura

```
app/
  layout.tsx      # fonte, metadados e SEO
  page.tsx        # monta as seções da landing
  globals.css
components/       # uma seção por arquivo + cards reutilizáveis
public/
  logo.png
```
