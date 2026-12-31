TypeScript a un système de types structurel, mais on souhaite parfois qu’une fonction n’accepte que certains objets uniques définis au préalable (comme dans un système nominal), et non n’importe quel objet possédant les champs requis.

Créez un type qui prend un objet et le rend unique, ainsi que tous les objets imbriqués qu’il contient, en conservant les clés de type chaîne et nombre de tous les objets et les valeurs de toutes les propriétés de ces clés.

Le type d’origine et le type unique obtenu doivent être mutuellement assignables, mais pas identiques.

Par exemple,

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
