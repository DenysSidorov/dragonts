### Descripción

Implementa el tipo `Maximum`, que recibe un tipo `T` y devuelve el valor máximo de `T`.

Si `T` es un array vacío, devuelve `never`. No se consideran los **números negativos**.

Por ejemplo:

```ts
Maximum<[]> // never
Maximum<[0, 2, 1]> // 2
Maximum<[1, 20, 200, 150]> // 200
```

### Avanzado

¿Puedes implementar el tipo `Minimum` inspirándote en `Maximum`?
