Como criar um tipo que “desembrulha” arrays, funções, promises e tuplas?

Exemplo:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

Bônus: dá para torná-lo recursivo?

```typescript
Unbox<() => () => () => () => number> // number
```

Bônus duplo: dá para controlar a recursão?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
