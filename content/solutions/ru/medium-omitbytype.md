---
id: 2852
title: OmitByType
lang: ru
level: medium
tags: object
origin: ghaiklor
---

## Проблема

Выберите из ```T``` набор свойств, тип которых нельзя присвоить ```U```.

Например

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## Решение

Пример в условии уже подсказывает, что нужно работать с сопоставляющими типами. Есть один тип объекта, и нужно создать другой, который будет его подмножеством.

Начнём с пустого типа, который нужно реализовать:

```typescript
type OmitByType<T, U> = any;
```

Цель — получить подмножество, поэтому начнём с копии всего объекта. Это классическая реализация на сопоставляющих типах:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

Здесь перебираются все свойства из параметра типа `T` и попадают в новый тип объекта. Так получается копия.

Теперь нужно как-то отфильтровать некоторые свойства. Для этого можно использовать переименование ключей. Нужно проверить, соответствует ли тип значения заданному:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Если тип значения соответствует заданному в параметре типа `U`, нужно вернуть тип `never`. Тогда свойство не попадёт в новый объект. А если типы не совпадают, возвращаем свойство как есть:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
