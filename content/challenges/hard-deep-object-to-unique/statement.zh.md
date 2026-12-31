TypeScript 采用结构化类型系统，但有时你希望函数只接受某些预先定义好的唯一对象（就像名义类型系统那样），而不是任何具有所需字段的对象。

创建一个类型，它接受一个对象，并使该对象及其中所有深层嵌套的对象都变得唯一，同时保留所有对象的字符串键和数字键，以及这些键上所有属性的值。

原始类型与得到的唯一类型必须能相互赋值，但不能完全相同。

例如，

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
