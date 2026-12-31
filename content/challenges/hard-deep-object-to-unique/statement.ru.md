В TypeScript структурная система типов, но иногда хочется, чтобы функция принимала только некоторые заранее определённые уникальные объекты (как в номинальной системе типов), а не любые объекты с нужными полями.

Создайте тип, который принимает объект и делает уникальным его и все вложенные в него объекты, сохраняя строковые и числовые ключи всех объектов и значения всех свойств по этим ключам.

Исходный тип и полученный уникальный тип должны взаимно присваиваться, но не быть идентичными.

Например,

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
