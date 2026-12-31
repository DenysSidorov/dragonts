**Este reto continúa [476 - Sum](https://tsch.js.org/476). Se recomienda terminar antes aquel y modificar su código para empezar este.**

Implementa un tipo `Multiply<A, B>` que multiplique dos enteros no negativos y devuelva su producto como cadena. Los números pueden darse como string, number o bigint.

Por ejemplo,

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```
