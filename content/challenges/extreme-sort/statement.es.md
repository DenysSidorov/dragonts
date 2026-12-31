En este reto debes ordenar arrays de números naturales en orden ascendente o descendente.

Ejemplos en orden ascendente:

```ts
Sort<[]> // []
Sort<[1]> // [1]
Sort<[2, 4, 7, 6, 6, 6, 5, 8, 9]> //  [2, 4, 5, 6, 6, 6, 7, 8, 9]
```

El tipo `Sort` también debe aceptar un booleano. Cuando es `true`, el resultado debe quedar en orden descendente. Algunos ejemplos:

```ts
Sort<[3, 2, 1], true> // [3, 2, 1]
Sort<[3, 2, 0, 1, 0, 0, 0], true> // [3, 2, 1, 0, 0, 0, 0]
```

Retos adicionales:
1. Admite números naturales de más de 15 dígitos.
2. Admite números decimales.
