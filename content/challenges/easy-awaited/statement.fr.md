Si nous avons un type enveloppé, comme Promise, comment obtenir le type qui se trouve à l’intérieur ?

Par exemple : si nous avons `Promise<ExampleType>`, comment obtenir ExampleType ?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Cette question est adaptée de l’[article original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)
