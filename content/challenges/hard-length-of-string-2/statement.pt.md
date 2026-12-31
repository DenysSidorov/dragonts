Implemente um tipo `LengthOfString<S>` que calcula o tamanho da template string (como em [298 - Length of String](https://tsch.js.org/298)):

```ts
type T0 = LengthOfString<"foo"> // 3
```

O tipo deve aceitar strings com várias centenas de caracteres (o cálculo recursivo usual é limitado pela profundidade das chamadas recursivas no TS, ou seja, aceita strings de até uns 45 caracteres).
