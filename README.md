# mini-bio

Cartão de mini bio em Next.js 14 + Tailwind. Minimalista, com vermelho
rosado e verde sálvia como cores secundárias — nunca dominantes.

## Paleta

| Token       | Hex       | Uso                                  |
|-------------|-----------|---------------------------------------|
| paper       | `#F3F4F0` | fundo da página                       |
| ink         | `#24241F` | texto principal                       |
| mute        | `#8B887F` | texto secundário (label do cargo)     |
| rose        | `#C48A87` | ponto ao lado da bio + barra assinatura|
| sage        | `#79906E` | anel da foto + barra assinatura       |

A barra fina na lateral esquerda do cartão é a assinatura visual: um
gradiente rose → sage que amarra as duas cores como uma identidade só,
em vez de espalhá-las soltas pelo layout.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Sua foto

Troque `public/avatar.png` pela sua foto (mesmo nome, ou ajuste o
`src` em `components/Profile.js`).

## Deploy

```bash
git init
git add .
git commit -m "mini bio"
git branch -M main
git remote add origin <link-do-seu-repo-no-github>
git push -u origin main
```

Depois: vercel.com → New Project → importar o repositório.

Entrega: os dois links pedidos são a pasta do projeto no GitHub e a
URL publicada na Vercel — não anexar arquivo de texto com os links.
