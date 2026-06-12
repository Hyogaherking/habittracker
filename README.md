<div align="center">

# 🎮 HabitTracker

### Rastreamento gamificado de hábitos em tempo real

Crie, acompanhe e complete hábitos diários com um sistema de XP, níveis e conquistas desbloqueáveis — tudo alimentado por Vue.js e Firebase.

<br>

[![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-build-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-ffca28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Responsive](https://img.shields.io/badge/Responsive-Design-blueviolet)](#)
[![Status](https://img.shields.io/badge/status-entregue-success)](#-status-da-entrega)

</div>

---

## 📑 Índice

- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Stack](#-stack)
- [Estrutura](#-estrutura)
- [Modelo de dados](#-modelo-de-dados)
- [Segurança](#-segurança)
- [Como rodar localmente](#-como-rodar-localmente)
- [Scripts](#-scripts)
- [Status da entrega](#-status-da-entrega)
- [Autor](#-autor)

---

## 🎯 Sobre o projeto

O **HabitTracker** é um aplicativo de rastreamento de hábitos gamificado que torna o desenvolvimento de rotinas uma experiência interativa e motivadora. Os usuários podem criar hábitos customizados, completá-los diariamente e ganhar XP para subir de nível. Há autenticação segura, persistência em tempo real no Cloud Firestore, sistema de conquistas validado contra o servidor e um dashboard dinâmico que acompanha o progresso em tempo real.

```mermaid
flowchart LR
    A[Usuário se cadastra] --> B[Cria hábitos]
    B --> C[Completa hábito diário]
    C --> D[Ganha XP]
    D --> E[Sobe de nível]
    E --> F[Desbloqueia conquistas]
```

---

## ✨ Funcionalidades

| Recurso | Status |
| --- | :---: |
| Autenticação com e-mail/senha | ✅ |
| CRUD de hábitos (criar, editar, deletar) | ✅ |
| Sistema de XP e níveis | ✅ |
| Conquistas desbloqueáveis (15 no total) | ✅ |
| Dashboard em tempo real | ✅ |
| Perfil do usuário | ✅ |
| Tema claro/escuro | ✅ |
| Notificações toast | ✅ |
| Interface responsiva | ✅ |
| Controle de acesso por rota | ✅ |
| Firestore Rules configuradas | ✅ |

### 🎮 Gamificação

- **XP por Dificuldade:** Fácil (10 XP) | Médio (25 XP) | Difícil (50 XP)
- **Níveis:** A cada 1000 XP, suba um nível
- **Conquistas:** 5 diárias + 5 semanais + 5 mensais
- **Validação:** Impossível ganhar XP múltiplas vezes no mesmo dia
- **Frequência:** Hábitos podem ser diários, semanais ou mensais

### 📊 Dashboard

- Visualização do XP total e nível atual
- Barra de progresso animada
- Contadores de hábitos ativos, completados hoje e dias em sequência
- Acesso rápido para criar novos hábitos
- Atualização automática a cada 3 segundos

### 🏆 Conquistas

Desbloqueadas automaticamente quando você completa hábitos:

- **Diárias:** Complete 1, 3, 5, 7 ou 10 hábitos diários
- **Semanais:** Complete 1, 3, 5, 7 ou 10 hábitos semanais
- **Mensais:** Complete 1, 3, 5, 7 ou 10 hábitos mensais

---

## 🧩 Stack

| Camada | Tecnologia |
| --- | --- |
| Front-end | Vue 3 + Vite |
| Rotas | Vue Router 4 |
| Backend | Firebase Authentication + Cloud Firestore |
| Styling | CSS3 com Custom Properties |
| Icons | SVG |

---

## 🗂️ Estrutura

```txt
src/
├── components/
│   ├── HabitCard.vue
│   ├── Navbar.vue
│   └── NotificationToast.vue
├── pages/
│   ├── DashboardPage.vue
│   ├── HabitsPage.vue
│   ├── HabitNewPage.vue
│   ├── HabitEditPage.vue
│   ├── AchievementsPage.vue
│   ├── ProfilePage.vue
│   ├── LoginPage.vue
│   └── SignupPage.vue
├── services/
│   ├── authService.js
│   ├── userService.js
│   ├── habitService.js
│   └── notificationService.js
├── router/
│   └── index.js
├── firebase.config.js
├── App.vue
└── style.css
```

---

## 🗃️ Modelo de dados

Principais coleções do Cloud Firestore.

<details>
<summary><b><code>users/{uid}</code></b> — perfil do usuário autenticado</summary>

Campos: `uid`, `email`, `xp`, `level`, `createdAt`.

</details>

<details>
<summary><b><code>habits/{habitId}</code></b> — hábito criado pelo usuário</summary>

Campos: `userId`, `title`, `description`, `category`, `frequency`, `difficulty`, `xpReward`, `completedDays`, `streak`, `lastCompleted`, `createdAt`.

</details>

---

## 🛡️ Segurança

A segurança está em duas camadas:

1. **Front-end** — Guards de rota validam usuário logado
2. **Firestore Rules** — Impedem acesso fora do escopo de cada usuário

Regras principais:

- ✅ Usuário acessa apenas seus próprios dados e hábitos
- ✅ Impossível modificar XP localmente (validado no servidor)
- ✅ Cada hábito só pode ser completado 1x por dia
- ✅ Operações não previstas são bloqueadas por padrão

---

## 🚀 Como rodar localmente

**Pré-requisitos:**

- Node.js 16+
- Projeto Firebase com Authentication (email/senha) ativado
- Cloud Firestore criado

**Instalação e execução:**

```bash
git clone https://github.com/Hyogaherking/habittracker.git
cd habittracker
npm install
npm run dev
```

A aplicação sobe em **http://localhost:5173**.

Configure o Firebase em `src/firebase.config.js` com suas credenciais.

---

## 📜 Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview local do build |

---

## ✅ Status da entrega

| Recurso | Status |
| --- | :---: |
| Autenticação com e-mail e senha | ✅ |
| CRUD de hábitos | ✅ |
| Sistema de XP e níveis | ✅ |
| Conquistas desbloqueáveis | ✅ |
| Dashboard em tempo real | ✅ |
| Tema claro/escuro | ✅ |
| Notificações | ✅ |
| Firestore Rules configuradas | ✅ |
| Interface responsiva | ✅ |

---

## 👤 Autor

**Gabriel** — [@Hyogaherking](https://github.com/Hyogaherking)

<sub>Projeto acadêmico · HabitTracker</sub>
