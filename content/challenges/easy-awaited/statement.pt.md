Se temos um tipo embrulhado, como Promise, como obter o tipo que está dentro dele?

Por exemplo: se temos `Promise<ExampleType>`, como obter ExampleType?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Esta questão foi adaptada do [artigo original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)
