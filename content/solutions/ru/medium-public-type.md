---
id: 28333
title: PublicType
lang: ru
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## Проблема

Уберите из заданного типа `T` ключи, которые начинаются с `_`.

## Решение

Здесь нужно вернуть новый тип объекта, но без ключей вида `_key`. Это подсказка, что нам понадобятся [сопоставляющие типы](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Нужно пройти каждое свойство объекта и проверить, имеет ли оно вид `_key`. Если да, убрать его.

Начнём с основы и построим такой же объект:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

Здесь мы перебираем все ключи `T`, присваиваем каждый типу `P` и делаем его ключом нового типа объекта, а типом значения будет `T[P]`.

Так мы перебираем все ключи, но нужно отфильтровать те, что нас не интересуют. Для этого можно [переименовать ключ с помощью синтаксиса «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) и проверить, начинается ли он с `_`, [с помощью шаблонных литералов](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types):

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

Мы перебираем все свойства `T`, и если свойство имеет вид `_ + K`, возвращаем в качестве ключа тип `never`, иначе сам ключ. Так мы отфильтровываем свойства и получаем нужный тип объекта.

## Что почитать

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
