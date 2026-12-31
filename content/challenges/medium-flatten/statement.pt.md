Neste desafio, você precisa escrever um tipo que recebe um array e produz o tipo do array achatado.

Por exemplo:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```
