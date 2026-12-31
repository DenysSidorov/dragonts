A veces, al trabajar con literales numéricos, necesitamos descartar (o exigir) que el número recibido sea un entero positivo.

Para ello, primero necesitamos saber si el número es negativo.

Escribe una función a nivel de tipos `IsNegativeNumber` que acepte un número `N` y devuelva:

- `true` si `N` es negativo
- `false` si `N` es positivo
- `false` si `N` es `0`,
- `never` si `N` es `number`
- `never` si `N` es una unión
