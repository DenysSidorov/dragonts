A pesar del tipado estructural de TypeScript, a veces es cómodo marcar algunos tipos con etiquetas, de forma que estas no impidan asignar entre sí valores de esos tipos.

Por ejemplo, con etiquetas puedes comprobar que un valor pasa por las llamadas a las funciones necesarias y en el orden correcto:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

Escribe una función `Tag<B, T extends string>` que reciba un tipo `B` distinto de `null` y `undefined` y devuelva un tipo etiquetado con el tipo literal de cadena `T`.

Los tipos etiquetados deben ser mutuamente asignables con los tipos originales correspondientes:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

Al etiquetar un tipo que ya tiene una etiqueta, la nueva debe añadirse al final de la lista de etiquetas del tipo:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

Añade algunas funciones para comprobar las etiquetas de un tipo.

`GetTags<B>` obtiene la lista de todas las etiquetas de un tipo `B`:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` comprueba si el tipo `B` tiene la etiqueta `T` (y devuelve `true` o `false`):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` comprueba si el tipo `B` tiene de forma consecutiva las etiquetas de la tupla `T`:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` comprueba si la lista de todas las etiquetas del tipo `B` es exactamente igual a la tupla `T`:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

Por último, añade el tipo `UnTag<B>`, que elimina todas las etiquetas del tipo `B`:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
