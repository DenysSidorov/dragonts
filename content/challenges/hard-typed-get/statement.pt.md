A [função `get` do lodash](https://lodash.com/docs/4.17.15#get) é uma ajuda bem conveniente para acessar valores aninhados no JavaScript. Mas, no TypeScript, usar funções assim faz você perder as informações de tipo. Com os [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) que chegam no TS 4.1, passa a ser possível tipar `get` corretamente. Você consegue implementá-lo?

Por exemplo,

```ts
type Data = {
  foo: {
    bar: {
      value: 'foobar',
      count: 6,
    },
    included: true,
  },
  hello: 'world'
}
  
type A = Get<Data, 'hello'> // 'world'
type B = Get<Data, 'foo.bar.count'> // 6
type C = Get<Data, 'foo.bar'> // { value: 'foobar', count: 6 }
```

Não é preciso acessar arrays neste desafio.
