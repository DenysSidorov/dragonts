**Este reto continúa [6 - Simple Vue](//tsch.js.org/6). Termina antes aquel y modifica su código para empezar este**.

Además de lo que había en Simple Vue, ahora tenemos un nuevo campo `props` en las opciones. Es una versión simplificada de la opción `props` de Vue. Estas son algunas de las reglas.

`props` es un objeto en el que cada campo es la clave de una prop real que se inyecta en `this`. Las props inyectadas serán accesibles en todos los contextos, incluidos `data`, `computed` y `methods`.

Una prop se define mediante un constructor o mediante un objeto con un campo `type` que contiene uno o varios constructores.

Por ejemplo

```js
props: {
  foo: Boolean
}
// or
props: {
  foo: { type: Boolean }
}
```

se debe inferir como `type Props = { foo: boolean }`.

Cuando se pasan varios constructores, el tipo se debe inferir como una unión.

```ts
props: {
  foo: { type: [Boolean, Number, String] }
}
// -->
type Props = { foo: boolean | number | string }
```

Cuando se pasa un objeto vacío, la clave se debe inferir como `any`.

Para casos más concretos, consulta la sección de pruebas.

> En este reto no se consideran `required`, `default` ni las props de tipo array de Vue.
