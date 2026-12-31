La [fonction `get` de lodash](https://lodash.com/docs/4.17.15#get) est très pratique pour accéder à des valeurs imbriquées en JavaScript. Mais en TypeScript, ce genre de fonction fait perdre les informations de type. Avec les [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types) à venir dans TS 4.1, il devient possible de typer `get` correctement. Saurez-vous l’implémenter ?

Par exemple,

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

L’accès aux tableaux n’est pas demandé dans ce défi.
