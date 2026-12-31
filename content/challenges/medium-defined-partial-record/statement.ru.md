### Defined Partial Record

Record с объединением в качестве ключей не позволяет создать объект только с некоторыми из них

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

Partial Record с объединением в качестве ключей позволяет создать объект без всех членов объединения, но делает все ключи и значения необязательными, так что они могут остаться undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

Создайте тип, который берёт лучшее от обоих: строит все комбинации типов объединения так, чтобы ключ, который есть в объекте, давал определённый тип, а ключ, который есть в объединении, но не в объекте, вызывал ошибку

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
