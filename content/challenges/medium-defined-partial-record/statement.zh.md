### Defined Partial Record

以联合类型作为键的 Record，不允许你创建只包含其中部分键的对象

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

以联合类型作为键的 Partial Record，允许你创建不包含全部联合成员的对象，但会使所有键和值都变为可选，因此可能是 undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

你需要创建一个兼具两者优点的类型：生成联合类型中所有类型的全部组合，使得使用对象中存在的键时得到确定的类型，而使用存在于联合类型中但不在对象中的键时报错

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
