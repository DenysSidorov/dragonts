Как создать тип, который «распаковывает» массивы, функции, промисы и кортежи?

Пример:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

Бонус: можно ли сделать его рекурсивным?

```typescript
Unbox<() => () => () => () => number> // number
```

Двойной бонус: можно ли управлять рекурсией?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
