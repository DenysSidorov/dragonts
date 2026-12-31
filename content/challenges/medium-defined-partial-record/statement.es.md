### Defined Partial Record

Un Record con una unión como claves no permite crear un objeto con solo algunas de ellas

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

Un Partial Record con una unión como claves permite crear un objeto sin todos los miembros de la unión, pero hace opcionales todas las claves y valores, que podrían quedar como undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

Debes crear un tipo que reúna lo mejor de ambos mundos: que genere todas las combinaciones de los tipos de la unión, de modo que usar una clave que existe en el objeto te dé un tipo definido, y usar una clave que está en la unión pero no en el objeto produzca un error

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
