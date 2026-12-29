<div align="center">

# 👨‍💻 Currículo

**Meu currículo e portfólio em uma página só, com formações, tecnologias e projetos.**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=githubpages&logoColor=white)

### 🔗 [Ver o site ao vivo](https://leandrocustodio2002.github.io/Curriculo/)

</div>

---

## 📄 O que é

Um site pessoal que funciona como currículo. Ele reúne quem eu sou, como falar comigo, onde estudei, as tecnologias que uso e os projetos que já fiz. É um app **React + TypeScript** feito com **Vite**.

## ✨ Funcionalidades

- **Banner em ASCII.** A imagem de capa (foto ou GIF animado) é desenhada em caracteres, com uma faixa de brilho passando e efeito em volta do mouse.
- **Fundo interativo.** Uma camada sutil de caracteres no fundo do site reage ao mouse, e cada clique solta uma onda.
- **Tema claro e escuro.** Na primeira visita o site segue o tema do sistema. Depois que você escolhe um, a preferência fica salva no navegador.
- **Responsivo.** No celular, o menu vira um painel lateral que fecha com o `Esc`, com um clique fora ou ao escolher uma seção.
- **Acessível.** Tem link para pular direto ao conteúdo, botões com `aria-label`, imagens com carregamento preguiçoso e respeita a opção de reduzir movimento do sistema.

## 🚀 Rodando localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173/Curriculo/
npm run build    # checa os tipos e gera o site em dist/
npm run lint
```

## 🗂️ Estrutura

```
src/
├── components/   # Header, Hero, seções, cards, banner e fundo ASCII
├── data/         # conteúdo do site: perfil, contatos, formações, tecnologias, projetos
├── hooks/        # useTheme e useMobileMenu
├── lib/ascii/    # motor da animação ASCII (ponteiro, ondas, GIF, loop)
└── styles/       # CSS global
public/images/    # imagens servidas como estão
```

O conteúdo fica todo em `src/data/`. Para adicionar um projeto, inclua um item em `src/data/projects.ts` e coloque a imagem em `public/images/`. Os banners ficam na lista `banners` em `src/data/profile.ts` (aceita `.jpg`, `.png` ou `.gif`). A cada carregamento um deles é sorteado, e o site assume a cor de destaque definida para ele.

## 🌐 Deploy

Cada push na `main` roda o workflow `.github/workflows/deploy.yml`, que gera o build e publica no GitHub Pages.
