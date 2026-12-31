### Defined Partial Record

Um Record com uma união como chaves não permite criar um objeto com apenas algumas delas

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

Um Partial Record com uma união como chaves permite criar um objeto sem todos os membros da união, mas torna opcionais todas as chaves e valores, que podem ficar undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

Você precisa criar um tipo que reúna o melhor dos dois mundos: que gere todas as combinações dos tipos da união, de modo que usar uma chave existente no objeto dê um tipo definido, e usar uma chave que está na união, mas não no objeto, gere um erro

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
