Para um tipo de função `Fn` e qualquer tipo `A` (aqui, “qualquer” significa que não restringimos o tipo; não estou falando do tipo any 😉), crie um tipo genérico que recebe `Fn` como primeiro argumento e `A` como segundo, e produz um tipo de função `G` igual a `Fn`, mas com o argumento `A` acrescentado no fim.

Por exemplo,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Esta questão foi adaptada do [artigo original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)
