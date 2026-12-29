import type { Project } from '../types';

export const projects: Project[] = [
    {
        name: 'Ajudante IA',
        description:
            'Chatbot de atendimento com avatar 3D que responde em tempo real e pode ser embutido em qualquer página web. As perguntas são classificadas com o modelo BART (zero-shot).',
        image: 'images/projIaTalk.png',
        kind: 'IA',
        stack: ['React', 'Three.js', 'FastAPI', 'BART', 'Docker'],
        code: 'https://github.com/ImOutOfBounds/avatar-talk',
        demo: { type: 'video', href: 'https://www.youtube.com/watch?v=3sfqZjgSE-M' },
        featured: true,
    },
    {
        name: 'Wheels Store',
        description: 'Buscador de carros com pesquisa e listagem de veículos a partir de uma base de exemplo.',
        image: 'images/projCarros.png',
        kind: 'Web',
        stack: ['React', 'TypeScript', 'Styled Components'],
        code: 'https://github.com/ImOutOfBounds/Buscador-de-Carros',
        demo: { type: 'site', href: 'https://leandrocustodio2002.github.io/Buscador-de-Carros/' },
    },
    {
        name: 'Bad Apple ASCII',
        description: 'O clipe de Bad Apple!! inteiro em arte ASCII colorida, rodando no navegador.',
        image: 'images/projBadApple.png',
        kind: 'Arte ASCII',
        stack: ['JavaScript', 'p5.js'],
        code: 'https://github.com/ImOutOfBounds/Bad-Apple-ASCII',
        demo: { type: 'site', href: 'https://leandrocustodio2002.github.io/Bad-Apple-ASCII/' },
    },
    {
        name: 'Pokédex',
        description: 'Os 1025 Pokémon com gráfico de stats e cálculo de fraquezas e resistências.',
        image: 'images/projPokedex.png',
        kind: 'Web',
        stack: ['React', 'Chart.js', 'PokéAPI'],
        code: 'https://github.com/ImOutOfBounds/pokedex-react',
        demo: { type: 'site', href: 'https://leandrocustodio2002.github.io/pokedex-react/' },
    },
    {
        name: 'Eu, presidente',
        description: 'Jogo desenvolvido em Godot e publicado no itch.io.',
        image: 'images/project6.PNG',
        kind: 'Jogo',
        stack: ['Godot'],
        demo: { type: 'game', href: 'https://lph-backspace.itch.io/eupresidente2' },
    },
    {
        name: 'Dom Pratas',
        description: 'E-commerce de joias em prata com catálogo de produtos e banco de dados integrado.',
        image: 'images/project8.PNG',
        kind: 'Web',
        stack: ['PHP', 'MySQL', 'SCSS', 'Bootstrap'],
        code: 'https://github.com/LPHBackspace/Dom-Pratas',
    },
    {
        name: 'Alert Box',
        description:
            'Lembrete de medicação com ESP32: no horário definido, toca um buzzer e acende um LED vermelho até o botão ser pressionado.',
        image: 'images/projAlertbox.png',
        kind: 'IoT',
        stack: ['C++', 'ESP32'],
        code: 'https://github.com/ImOutOfBounds/AlertBox',
    },
];
