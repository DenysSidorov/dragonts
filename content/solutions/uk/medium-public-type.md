---
id: 28333
title: PublicType
lang: uk
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## Завдання

Приберіть із заданого типу `T` ключі, що починаються з `_`.

## Розв'язок

Тут потрібно повернути новий тип об’єкта, але без ключів вигляду `_key`. Це підказка, що нам знадобляться [типи співставлення](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Треба пройти кожну властивість об’єкта й перевірити, чи має вона вигляд `_key`. Якщо так, прибрати її.

Почнімо з основи й побудуємо такий самий об’єкт:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

Тут ми проходимо всі ключі `T`, присвоюємо кожен типу `P` і робимо його ключем нового типу об’єкта, а типом значення є `T[P]`.

Так ми проходимо всі ключі, але треба відфільтрувати ті, що нас не цікавлять. Для цього можна [перейменувати ключ за допомогою синтаксису «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) і перевірити, чи починається він із `_`, [за допомогою шаблонних літералів](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types):

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

Ми проходимо всі властивості `T` і, якщо властивість має вигляд `_ + K`, повертаємо як ключ тип `never`, інакше сам ключ. Так ми відфільтровуємо властивості й отримуємо потрібний тип об’єкта.

## Посилання

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
