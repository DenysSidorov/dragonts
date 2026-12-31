Несмотря на структурную типизацию в TypeScript, иногда удобно помечать некоторые типы метками так, чтобы эти метки не мешали присваивать значения этих типов друг другу.

Например, с помощью меток можно проверить, что значение проходит через вызовы нужных функций, причём в правильном порядке:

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

Напишите функцию `Tag<B, T extends string>`, которая принимает тип `B`, отличный от `null` и `undefined`, и возвращает тип, помеченный строковым литеральным типом `T`.

Помеченные типы должны взаимно присваиваться с соответствующими исходными типами:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

Если помечать тип, у которого уже есть метка, новую метку нужно добавить в конец списка меток типа:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

Добавьте несколько функций для проверки меток типа.

`GetTags<B>` получает список всех меток типа `B`:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` проверяет, есть ли у типа `B` метка `T` (и возвращает `true` или `false`):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` проверяет, есть ли у типа `B` подряд метки из кортежа `T`:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` проверяет, что список всех меток типа `B` в точности равен кортежу `T`:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

Наконец, добавьте тип `UnTag<B>`, который убирает все метки с типа `B`:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
