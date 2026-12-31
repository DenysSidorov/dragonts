O TypeScript tem um sistema de tipos estrutural, mas às vezes você quer que uma função aceite apenas certos objetos únicos bem definidos de antemão (como em um sistema nominal), e não qualquer objeto que tenha os campos exigidos.

Crie um tipo que recebe um objeto e o torna único, assim como todos os objetos aninhados nele, preservando as chaves de string e numéricas de todos os objetos e os valores de todas as propriedades dessas chaves.

O tipo original e o tipo único resultante devem ser mutuamente atribuíveis, mas não idênticos.

Por exemplo,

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
