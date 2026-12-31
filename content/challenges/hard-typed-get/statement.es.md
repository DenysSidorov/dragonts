La [función `get` de lodash](https://lodash.com/docs/4.17.15#get) es una ayuda muy cómoda para acceder a valores anidados en JavaScript. Sin embargo, en TypeScript, usar funciones así te hace perder la información de tipos. Con los [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) que llegan en TS 4.1, es posible tipar `get` correctamente. ¿Puedes implementarlo?

Por ejemplo,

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

En este reto no hace falta acceder a arrays.
