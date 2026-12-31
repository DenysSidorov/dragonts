Як створити тип, що «розпаковує» масиви, функції, проміси й кортежі?

Приклад:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

Бонус: чи можна зробити його рекурсивним?

```typescript
Unbox<() => () => () => () => number> // number
```

Подвійний бонус: чи можна керувати рекурсією?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
