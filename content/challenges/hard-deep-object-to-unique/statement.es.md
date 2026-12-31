TypeScript tiene un sistema de tipos estructural, pero a veces quieres que una función acepte solo ciertos objetos únicos definidos de antemano (como en un sistema de tipos nominal), y no cualquier objeto que tenga los campos necesarios.

Crea un tipo que reciba un objeto y lo haga único, tanto a él como a todos los objetos anidados en él, conservando las claves de cadena y numéricas de todos los objetos y los valores de todas las propiedades de esas claves.

El tipo original y el tipo único resultante deben ser mutuamente asignables, pero no idénticos.

Por ejemplo,

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
