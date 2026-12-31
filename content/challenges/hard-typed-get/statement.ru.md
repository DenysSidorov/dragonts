[Функция `get` в lodash](https://lodash.com/docs/4.17.15#get) очень удобна для доступа к вложенным значениям в JavaScript. Но в TypeScript такие функции приводят к потере информации о типах. Благодаря [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types), которые появляются в TS 4.1, `get` можно типизировать правильно. Сможете реализовать?

Например,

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

Доступ к массивам в этой задаче не требуется.
