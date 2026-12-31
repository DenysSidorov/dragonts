Dado un tipo de función `Fn` y cualquier tipo `A` («cualquiera» significa aquí que no restringimos el tipo; no me refiero al tipo any 😉), crea un tipo genérico que reciba `Fn` como primer argumento y `A` como segundo, y produzca un tipo de función `G` igual a `Fn` pero con el argumento `A` añadido al final.

Por ejemplo,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Esta pregunta está adaptada del [artículo original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)
