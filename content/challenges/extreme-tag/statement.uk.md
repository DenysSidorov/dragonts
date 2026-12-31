Попри структурну типізацію в TypeScript, іноді зручно позначати деякі типи мітками так, щоб ці мітки не заважали присвоювати значення цих типів одне одному.

Наприклад, за допомогою міток можна перевірити, що значення проходить через виклики потрібних функцій, і в правильному порядку:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

Напишіть функцію `Tag<B, T extends string>`, яка приймає тип `B`, відмінний від `null` та `undefined`, і повертає тип, позначений рядковим літеральним типом `T`.

Позначені типи мають взаємно присвоюватися з відповідними початковими типами:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

Якщо позначати тип, який уже має мітку, нову мітку треба додати в кінець списку міток типу:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

Додайте кілька функцій для перевірки міток типу.

`GetTags<B>` отримує список усіх міток типу `B`:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` перевіряє, чи має тип `B` мітку `T` (і повертає `true` або `false`):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` перевіряє, чи має тип `B` послідовно мітки з кортежу `T`:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` перевіряє, чи список усіх міток типу `B` точно дорівнює кортежу `T`:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

Нарешті, додайте тип `UnTag<B>`, який прибирає всі мітки з типу `B`:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
