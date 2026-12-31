### Defined Partial Record

لا يسمح Record الذي يستخدم نوع اتحاد كمفتاح بإنشاء كائنات تستخدم بعض المفاتيح فقط

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

يسمح Partial Record الذي يستخدم نوع اتحاد كمفتاح بإنشاء كائنات لا تستخدم كل أعضاء الاتحاد، لكنه يجعل كل المفاتيح والقيم اختيارية وقد تكون undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

عليك إنشاء نوع يجمع مزايا الاثنين، بحيث ينشئ كل تركيبات كل الأنواع في الاتحاد، فيعطي استخدام المفاتيح الموجودة في الكائن أنواعًا معرَّفة، بينما يُطلق استخدام المفاتيح الموجودة في الاتحاد وغير الموجودة في الكائن خطأً

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
