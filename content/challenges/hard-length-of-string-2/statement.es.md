Implementa un tipo `LengthOfString<S>` que calcule la longitud de la cadena de plantilla (como en [298 - Length of String](https://tsch.js.org/298)):

```ts
type T0 = LengthOfString<"foo"> // 3
```

El tipo debe admitir cadenas de varios cientos de caracteres (el cálculo recursivo habitual está limitado por la profundidad de las llamadas recursivas en TS, es decir, admite cadenas de hasta unos 45 caracteres).
