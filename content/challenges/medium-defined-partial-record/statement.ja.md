### Defined Partial Record

ユニオン型をキーにした Record では、その一部だけを持つオブジェクトを作れません

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

ユニオン型をキーにした Partial Record では、ユニオンのメンバーがすべてそろっていなくてもオブジェクトを作れますが、すべてのキーと値が省略可能になり、undefined になる可能性が残ります

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

両方の長所を持つ型を作る必要があります。ユニオンに含まれるすべての型のあらゆる組み合わせを作り、オブジェクトに存在するキーを使えば定義済みの型が得られ、ユニオンにはあるもののオブジェクトにはないキーを使うとエラーになるようにしてください

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
