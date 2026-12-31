Implementa `BinaryToDecimal<S>`, que recibe un tipo de cadena exacto `S` formado por 0 y 1 y devuelve el tipo numérico exacto que corresponde a `S` interpretado como binario. Puedes suponer que la longitud de `S` es menor o igual que 8 y que `S` no está vacío.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
