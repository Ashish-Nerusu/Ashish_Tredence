# HR Workflow Designer

A professional, scalable, and extensible workflow designer built with React and React Flow. This tool enables HR administrators to design, validate, and simulate complex HR processes through an intuitive drag-and-drop interface.

## 🚀 Project Overview

The HR Workflow Designer solves the problem of manual and fragmented HR process management. By providing a visual interface to model workflows (onboarding, approvals, automated notifications), it ensures process consistency, reduces human error, and allows for rapid iteration of corporate policies.

## ✨ Key Features

- **Infinite Canvas**: A fluid, high-performance canvas powered by React Flow for mapping complex branching logic.
- **Extensible Node System**: Pre-built specialized nodes (Start, Task, Approval, Automated, End) with unique data models.
- **Dynamic Configuration Forms**: Context-aware property panels that adapt based on the selected node type, powered by React Hook Form and Zod.
- **Execution Sandbox**: A built-in terminal-style simulator to validate and test workflow execution before deployment.
- **Advanced Graph Validation**: Real-time cycle detection, connectivity checks, and structural validation using DFS/BFS algorithms.

## 🛠 Tech Stack

- **Core**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Visual Engine**: [React Flow](https://reactflow.dev/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (Store-based orchestration)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏗 Architecture & Design Decisions

### Folder Structure
The project follows a modular, feature-based architecture to ensure scalability:
```text
src/
├── api/              # Mock API abstraction layer
├── features/         # Feature-specific modules
│   └── workflow-designer/
│       ├── components/ # UI components (Sidebar, Panels, etc.)
│       ├── hooks/      # Orchestration hooks (useWorkflow, useNodes)
│       ├── nodes/      # React Flow custom node definitions
│       ├── store/      # Zustand state management
│       └── utils/      # Graph algorithms (DFS/BFS validation)
├── types/            # Global TS interfaces & Discriminated Unions
└── App.tsx           # Application entry point
```

### Key Decisions
- **Discriminated Unions for Node Data**: Ensures strict type safety when handling different node types within the same array.
- **Custom Hook Orchestration**: Decouples the React Flow instance from the UI, moving complex drag-and-drop and event logic into reusable hooks like `useWorkflow`.
- **Zustand for Global State**: Chosen for its minimal boilerplate and superior performance with frequent updates on the canvas.
- **Atomic Form Components**: Decoupled input components from business logic to ensure maximum reusability across different node forms.

## 🏁 How to Run

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd tredence
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## ⚖️ Trade-offs

- **Mock API Implementation**: Due to time constraints, the simulation engine runs locally via a mock API layer rather than a distributed backend worker.
- **Basic Styling**: Focused on functional UX and clean design over complex animations or multi-theme support.
- **Single Workflow Scope**: Currently supports one active workflow at a time in the store; multi-workflow management was deferred.

## 🔮 Future Improvements

- **Undo/Redo Support**: Implementing a temporal state manager for the Zustand store.
- **Persistence Layer**: Integration with a real database (e.g., PostgreSQL/Supabase) to save/load workflow templates.
- **Advanced Validation**: Conditional branching validation and variable scope checking.
- **Export/Import**: Support for exporting workflows as JSON/BPMN and importing from external files.
