Las opciones encadenables son habituales en JavaScript. Pero, al pasar a TypeScript, ¿sabes tiparlas correctamente?

En este reto debes tipar un objeto o una clase, lo que prefieras, que ofrezca dos funciones: `option(key, value)` y `get()`. Con `option` puedes ampliar el tipo de la configuración actual con la clave y el valor recibidos. Al resultado final se accede mediante `get`.

Por ejemplo

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

No hace falta escribir ninguna lógica en js/ts para resolver el problema, solo tipos.

Puedes suponer que `key` solo acepta `string` y que `value` puede ser cualquier cosa; déjalo tal cual. No se pasará dos veces la misma `key`.
