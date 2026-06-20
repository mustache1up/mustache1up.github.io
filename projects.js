// projects.js – módulo que exporta os projetos do portfólio
export const filters = ["Ferramenta", "Jogo", "Vue.js", "Bash"];

export const order = [
  "Palavrando",
  "Daily Meeting Timer",
  "Nicechord Vue",
  "Hi - Terminal Highlight",
  "NumPad to DrumPad",
  "Keenas",
  "Balela",
]

// Cada objeto contém: título, descrição, tags (array), imagem de fundo, link do projeto vivo e link de código.
export const projects = [
  {
    title: "Daily Meeting Timer",
    category: "Ferramenta",
    description: "Minimal timer for Scrum daily meetings and other time-boxed meetings.",
    tags: ["JavaScript", "HTML", "Ferramenta"],
    bgImage: "assets/daily_meeting_timer.png",
    liveLink: "https://mustache1up.github.io/daily-meeting-timer/",
    repoLink: "https://github.com/mustache1up/daily-meeting-timer"
  },
  {
    title: "Hi - Terminal Highlight",
    category: "Script",
    description: "Pure-bash, regex-enabled, multi-pattern terminal highlighter.",
    tags: ["Bash", "Terminal", "Ferramenta"],
    bgImage: "assets/hi_terminal_highlight.png",
    liveLink: "https://github.com/mustache1up/hi-terminal-highlight",
    repoLink: "https://github.com/mustache1up/hi-terminal-highlight"
  },
  {
    title: "Nicechord Vue",
    category: "Web App",
    description: "Electric autoharp inspired digital instrument.",
    tags: ["Instrumento Musical", "Vue.js", "JavaScript", "Áudio"],
    bgImage: "assets/nicechord_vue.png",
    liveLink: "https://mustache1up.github.io/nicechord-vue/",
    repoLink: "https://github.com/mustache1up/nicechord-vue"
  },
  {
    title: "NumPad to DrumPad",
    category: "Hardware / Script",
    description: "Turning cheap USB numeric keyboard into 4x4 drum pad controller for Ableton with LuaMacros.",
    tags: ["Instrumento Musical", "Hardware", "Lua", "Áudio"],
    bgImage: "assets/numpad_to_drumpad.jpg",
    liveLink: "https://www.hidmacros.eu/forum/viewtopic.php?f=12&t=529",
    repoLink: "https://gist.github.com/mustache1up/e2c813d431a7fa8d538a012354584230"
  },
  {
    title: "Keenas",
    category: "Projeto",
    description: "Projeto em desenvolvimento.",
    tags: ["Jogo", "Em Andamento"],
    // bgImage: "assets/keenas.png",
    liveLink: "https://github.com/mustache1up/keenas",
    repoLink: "https://github.com/mustache1up/keenas"
  },
  {
    title: "Palavrando",
    category: "Jogo",
    description: "Adivinhe a palavra!",
    tags: ["Jogo"],
    bgImage: "assets/palavrando.png",
    liveLink: "https://mustache1up.github.io/palavrando/",
    repoLink: "https://github.com/mustache1up/palavrando"
  },
  {
    title: "Balela",
    category: "Jogo",
    description: "Neste jogo de palavras você precisa descobrir a definição correta da palavra enquanto convence os demais com sua própria definição!",
    tags: ["Jogo", "Em Andamento"],
    bgImage: "assets/balela.png",
    liveLink: "https://mustache1up.github.io/balela/",
    repoLink: "https://github.com/mustache1up/balela"
  },
];
