Obtenha o elemento do meio do array implementando um método `GetMiddleElement`; o resultado é representado por um array

> Se o tamanho do array for ímpar, retorne o elemento do meio
> Se o tamanho do array for par, retorne os dois elementos do meio

Por exemplo

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
