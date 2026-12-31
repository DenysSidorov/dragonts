Algunos conceptos de TypeScript no se pueden describir con tipos, pero sí expresar mediante restricciones. Por ejemplo, no puedes definir un tipo para los números positivos, pero sí comprobar si un tipo literal numérico es positivo. Uno de los patrones para aplicar estas restricciones es la función identidad restringida (constrained identity function, CIF). Una CIF recibe un parámetro, infiere su tipo, hace comprobaciones adicionales y devuelve el parámetro sin modificar.

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

Escribe una CIF `uniqueItems` que reciba una tupla de literales y garantice que todos son únicos. Puedes usar tuplas mutables o readonly.

Tarea extra: mensajes de error útiles en lugar de `not assignable to never`. Tarea extra: solo los elementos repetidos de la tupla deben tratarse como errores, no el argumento completo.
