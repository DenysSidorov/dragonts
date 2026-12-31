---
id: 5821
title: MapTypes
lang: ru
level: medium
tags: map object utils
origin: ghaiklor
---

## Проблема

Реализуйте `MapTypes<T, R>`, который преобразует типы в объекте T в другие типы, заданные типом R со следующей структурой

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### Примеры:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

Учтите, что пользователь может передать объединение типов:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

Если типа нет в нашем соответствии, оставьте его как был:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## Решение

В задаче объектные типы, а значит, на помощь приходят сопоставляющие типы! Нужно перебрать объект и заменить типы значений одни на другие.

Начнём с пустого типа, который нужно реализовать:

```typescript
type MapTypes<T, R> = any;
```

В параметре типа `T` лежит тип объекта, который нужно преобразовать, а в `R` — соответствие. Опишем интерфейс соответствия как ограничение на параметр типа `R`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

Прежде чем что-то преобразовывать, начнём с простого сопоставляющего типа, который копирует входной тип `T`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

Теперь, когда есть тип, который «копирует» тип объекта, можно добавлять преобразование. Сначала проверим, соответствует ли тип значения типу из `mapFrom`, как сказано в условии:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

Если соответствует, нужно заменить тип значения на тип из `mapTo`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

Иначе, если соответствия нет, по условию нужно вернуть тип значения без преобразования:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

Сейчас проходят все тесты, кроме того, который связан с объединением. В условии сказано, что соответствие можно задать как объединение объектов.

Значит, нужно перебирать и сами соответствия. Для этого можно заменить `R['mapTo']` на условный тип. Условные типы в TypeScript дистрибутивны, то есть перебирают каждый элемент объединения. Но это относится только к типу, который стоит в начале условного типа. Поэтому начинаем с параметра типа `R` и проверяем соответствие типу значения:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

Дистрибутивные условные типы переберут `R`, и если где-то найдётся соответствие типу значения `T[P]`, мы вернём преобразование:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## Что почитать

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
