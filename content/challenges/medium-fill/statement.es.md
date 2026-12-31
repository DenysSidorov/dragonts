`Fill` es una función habitual de JavaScript; implementémosla ahora con tipos. Como ves en `Fill<T, N, Start?, End?>`, `Fill` acepta cuatro parámetros de tipo: `T` y `N` son obligatorios, y `Start` y `End` son opcionales. Los requisitos son: `T` debe ser una `tupla`, `N` puede ser cualquier tipo de valor, y `Start` y `End` deben ser enteros mayores o iguales que 0.

```ts
type exp = Fill<[1, 2, 3], 0> // expected to be [0, 0, 0]
```

Para simular la función real, las pruebas pueden contener algunos casos límite. Espero que lo disfrutes :)
