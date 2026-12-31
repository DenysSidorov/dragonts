---
id: 4179
title: Flip
lang: ru
level: medium
tags: object-keys
origin: ghaiklor
---

## Проблема

Реализуйте тип для `just-flip-object`. Примеры:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

Не нужно поддерживать вложенные объекты и значения, которые не могут быть ключами объекта, например массивы

## Решение

Начнём с основы и построим такой же объект, но вместо значения вернём сам ключ.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

Теперь заменим ключи полученного типа на их значения с помощью [синтаксиса «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

Вспомогательный тип `AllowedTypes` должен содержать все типы, которые можно использовать как ключ объекта. По тестам видно, что ключами могут быть string, number и boolean.

```ts
type AllowedTypes = string | number | boolean;
```

Обратите внимание: это всё ещё проходит не все тесты. Причина в том, что ключи объекта могут быть только строками. Поэтому ключи нужно превратить в строки.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## Что почитать

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
