**Este desafio continua o [476 - Sum](https://tsch.js.org/476). Recomenda-se terminar aquele primeiro e modificar o código dele para começar este.**

Implemente um tipo `Multiply<A, B>` que multiplica dois inteiros não negativos e retorna o produto como string. Os números podem ser fornecidos como string, number ou bigint.

Por exemplo,

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```
