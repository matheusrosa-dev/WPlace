# Documentação dos Componentes

## Estrutura de Componentes

Este projeto segue um padrão específico de organização de componentes:

### Padrão de Estrutura

Cada componente deve seguir esta estrutura:

```
component-name/
├── index.tsx       # Implementação do componente
├── types.ts        # Tipos TypeScript específicos do componente
└── CLAUDE.md       # (opcional) Documentação adicional
```

### Regras e Convenções

1. **Nomenclatura de Pastas**: kebab-case (ex: `pixel-map/`)
2. **Exports**: Named exports (não default)
3. **Tipagem**: Tipos separados em `types.ts`
4. **Index Principal**: `src/components/index.ts` exporta todos os componentes
5. **Props**: Tipadas como `Props`

### Exemplo de Export

```typescript
// src/components/component-name/index.tsx
export function ComponentName({ prop1, prop2 }: Props) {
  // ...
}

// src/components/index.ts
export { ComponentName } from "./component-name";
```

## Boas Práticas

### Ao Criar Novos Componentes

1. **Crie a estrutura de pastas**:
   ```bash
   mkdir src/components/novo-componente
   ```

2. **Crie os arquivos base**:
   - `index.tsx` - Implementação
   - `types.ts` - Tipos (se necessário)

3. **Use named export**:
   ```tsx
   export function NovoComponente() { }
   ```

4. **Adicione ao barrel export**:
   ```typescript
   // src/components/index.ts
   export { NovoComponente } from "./novo-componente";
   ```

5. **Tipagem de Props**:
   ```tsx
   type Props = {
     prop1: string;
     prop2?: number;  // opcional
   };

   export function ComponentName({ prop1, prop2 }: Props) { }
   ```

### Organização de Código

- **Constantes**: Defina no topo do arquivo
- **Tipos**: Se simples, inline; se complexos, em `types.ts`
- **Hooks**: Declare antes das funções auxiliares

## Checklist para Novos Componentes

- [ ] Pasta em kebab-case criada
- [ ] Arquivo `index.tsx` com named export
- [ ] Arquivo `types.ts` se necessário
- [ ] Props tipadas corretamente
- [ ] Adicionado ao `src/components/index.ts`
- [ ] Código formatado com Biome
