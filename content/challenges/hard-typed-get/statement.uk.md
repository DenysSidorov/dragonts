[Функція `get` у lodash](https://lodash.com/docs/4.17.15#get) дуже зручна для доступу до вкладених значень у JavaScript. Але в TypeScript такі функції призводять до втрати інформації про типи. Завдяки [Template Literal Types](https://devblogs.microsoft.com/typescript/announcing-typescript-4-1-beta/#template-literal-types), що з’являються в TS 4.1, `get` можна типізувати правильно. Зможете реалізувати?

Наприклад,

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

Доступ до масивів у цій задачі не потрібен.
