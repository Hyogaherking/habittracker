# HabitTracker 🎮

Um aplicativo gamificado de rastreamento de hábitos construído com Vue.js 3, Firebase e Vite.

## Características ✨

- **Autenticação Firebase** - Login e signup seguro
- **Sistema de XP e Níveis** - Ganhe XP completando hábitos e suba de nível
- **Hábitos Customizados** - Crie hábitos diários, semanais ou mensais
- **Conquistas** - Desbloqueie badges completando desafios
- **Dashboard em Tempo Real** - Acompanhe seu progresso em tempo real
- **Tema Escuro/Claro** - Toggle entre temas claro e escuro
- **Interface Responsiva** - Funciona em desktop, tablet e mobile
- **Notificações** - Sistema de notificações toast para feedback

## Tech Stack 🛠️

- **Frontend**: Vue.js 3 (Composition API)
- **Build Tool**: Vite
- **Backend**: Firebase (Auth + Firestore)
- **Routing**: Vue Router 4
- **Styling**: CSS3 (Custom Properties)
- **Icons**: SVG

## Como Instalar 🚀

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Passos

1. Clone o repositório:
\`\`\`bash
git clone https://github.com/seu-usuario/habittracker.git
cd habittracker
\`\`\`

2. Instale as dependências:
\`\`\`bash
npm install
\`\`\`

3. Configure o Firebase (.env.local):
\`\`\`
VITE_FIREBASE_API_KEY=seu_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain
VITE_FIREBASE_PROJECT_ID=seu_project_id
\`\`\`

4. Inicie o servidor:
\`\`\`bash
npm run dev
\`\`\`

5. Abra http://localhost:5173

## Funcionalidades 🎯

### Dashboard
- XP total e nível
- Hábitos ativos
- Completados hoje
- Dias em sequência

### Hábitos
- Criar, editar, deletar
- 3 dificuldades (10, 25, 50 XP)
- Frequência (diário, semanal, mensal)
- Uma conclusão por dia

### Conquistas
- 5 diárias, 5 semanais, 5 mensais
- Validadas contra Firestore
- Impossível trapacear

## Scripts 📜

\`\`\`bash
npm run dev      # Desenvolvimento
npm run build    # Produção
npm run preview  # Preview
\`\`\`

---

Desenvolvido com ❤️ usando Vue.js e Firebase
