Tipa la función `PromiseAll`, que acepta un array de objetos PromiseLike. El valor devuelto debe ser `Promise<T>`, donde `T` es el array de resultados resueltos.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```
