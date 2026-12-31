---
id: 2946
title: ObjectEntries
lang: ru
level: medium
tags: object-keys
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию ```Object.entries```

Например

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## Решение

Идея в том, чтобы с помощью [сопоставляющих типов](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) перебрать каждый ключ объекта и создать для него `[key, typeof key]`.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

Наконец, чтобы превратить полученный тип в объединение, просто добавим в конце `keyof T`.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

Как же добавление `keyof T` создаёт объединение? Допустим, есть объект:

```ts
const obj = {
  foo: "bar",
};
```

Чтобы обратиться к свойству `foo`, можно использовать точку (`obj.foo`) или квадратные скобки (`obj["foo"]`).

В решении выше мы используем тот же приём. Поскольку `keyof T` может быть любым из ключей `T`, TypeScript строит все возможные результаты и превращает их в объединение.

Вернёмся к задаче: часть тестов уже проходит. Если присмотреться к тем, что не проходят, увидим:

- Все необязательные ключи нужно сделать обязательными. Это можно сделать с помощью модификатора сопоставления.
- Тип `Partial` добавляет к типу undefined, и это нужно учесть.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
