Si tenemos un tipo envuelto, como Promise, ¿cómo podemos obtener el tipo que hay dentro?

Por ejemplo: si tenemos `Promise<ExampleType>`, ¿cómo obtenemos ExampleType?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Esta pregunta está adaptada del [artículo original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)
