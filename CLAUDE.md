# Documentação do Projeto - wplace

## Bibliotecas e Dependências

### Dependências de Produção
- **React** (^19.2.0) - Biblioteca para construção de interfaces
- **React DOM** (^19.2.0) - Renderização do React no navegador
- **Tailwind CSS** (^4.1.18) - Framework CSS utilitário
- **@tailwindcss/vite** (^4.1.18) - Plugin Vite para Tailwind CSS
- **tailwind-merge** (^3.4.0) - Utilitário para mesclar classes Tailwind

### Dependências de Desenvolvimento
- **TypeScript** (~5.9.3) - Superset tipado de JavaScript
- **Vite** (^7.2.4) - Build tool e dev server
- **@vitejs/plugin-react-swc** (^4.2.2) - Plugin React com SWC compiler
- **Biome** (2.3.14) - Linter e formatter
- **@types/react** (^19.2.5) - Tipos TypeScript para React
- **@types/react-dom** (^19.2.3) - Tipos TypeScript para React DOM
- **@types/node** (^24.10.1) - Tipos TypeScript para Node.js
- **globals** (^16.5.0) - Variáveis globais

## Estrutura de Pastas

```
wplace/
├── public/              # Arquivos estáticos públicos
├── src/
│   ├── components/      # Componentes React reutilizáveis
│   ├── App.tsx          # Componente principal da aplicação
│   ├── main.tsx         # Ponto de entrada da aplicação
│   └── index.css        # Estilos globais
├── biome.json           # Configuração do Biome (linter/formatter)
├── index.html           # Template HTML principal
├── package.json         # Dependências e scripts
├── tsconfig.json        # Configuração base do TypeScript
├── tsconfig.app.json    # Configuração TypeScript da aplicação
├── tsconfig.node.json   # Configuração TypeScript para Node.js
└── vite.config.ts       # Configuração do Vite
```

## Padrões do Projeto

### Linguagem e Framework
- **TypeScript** - Linguagem principal
- **React 19** - Framework de UI
- **Vite** - Build tool e dev server

### Estilização
- **Tailwind CSS v4** - Framework CSS utilitário
- Classes utilitárias inline
- Plugin Vite para integração

### Linting e Formatação (Biome)
- **Indentação**: Tabs
- **Aspas**: Aspas duplas (`"`)
- **Organização de imports**: Automática
- **VCS**: Git habilitado com .gitignore
- **Regras**: Recommended ativadas
- **Exceções**: `noNonNullAssertion` desabilitada

### TypeScript
- Configuração modular (app + node)
- Strict mode habilitado
- Suporte a JSX/TSX

### Convenções de Código
- Nomes de arquivos: kebab-case para componentes (`.tsx`)
- Componentes exportados com named export
- Tipos definidos inline ou próximos ao componente
- Arquivos sempre exportados via index.ts

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev       # Inicia servidor de desenvolvimento (Vite)

# Linting e Formatação
npm run lint      # Executa verificação de lint com Biome
npm run lint:fix  # Executa verificação e corrige problemas automaticamente

# Build
npm run build     # Compila TypeScript e gera build de produção

# Preview
npm run preview   # Preview do build de produção localmente
```