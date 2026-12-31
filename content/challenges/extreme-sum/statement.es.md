Implementa un tipo `Sum<A, B>` que sume dos enteros no negativos y devuelva la suma como cadena. Los números pueden darse como string, number o bigint.

Por ejemplo,

```ts
type T0 = Sum<2, 3> // '5'
type T1 = Sum<'13', '21'> // '34'
type T2 = Sum<'328', 7> // '335'
type T3 = Sum<1_000_000_000_000n, '123'> // '1000000000123'
```
