Comment créer un type qui « déballe » les tableaux, les fonctions, les promesses et les tuples ?

Exemple :

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

Bonus : peut-on le rendre récursif ?

```typescript
Unbox<() => () => () => () => number> // number
```

Double bonus : peut-on contrôler la récursion ?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
