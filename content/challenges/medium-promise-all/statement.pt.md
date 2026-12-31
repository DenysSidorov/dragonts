Tipe a função `PromiseAll`, que aceita um array de objetos PromiseLike; o valor retornado deve ser `Promise<T>`, em que `T` é o array de resultados resolvidos.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
