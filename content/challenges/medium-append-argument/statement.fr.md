Pour un type de fonction donné `Fn` et n’importe quel type `A` (« n’importe quel » signifie ici que nous ne restreignons pas le type ; je ne parle pas du type any 😉), créez un type générique qui prend `Fn` comme premier argument, `A` comme second, et produit un type de fonction `G` identique à `Fn` mais avec l’argument `A` ajouté à la fin.

Par exemple,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Cette question est adaptée de l’[article original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)
