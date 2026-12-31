### Defined Partial Record

Record з об’єднанням як ключами не дає змоги створити об’єкт лише з деякими з них

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

Partial Record з об’єднанням як ключами дає змогу створити об’єкт без усіх членів об’єднання, але робить усі ключі й значення необов’язковими, тож вони можуть лишитися undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

Створіть тип, що бере найкраще від обох: утворює всі комбінації типів об’єднання так, щоб ключ, який є в об’єкті, давав визначений тип, а ключ, який є в об’єднанні, але не в об’єкті, спричиняв помилку

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
