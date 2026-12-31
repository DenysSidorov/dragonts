Реализуйте тип `UnionToTuple`, который превращает объединение в кортеж.

Как известно, объединение — неупорядоченная структура, а кортеж — упорядоченная. Поэтому не стоит предполагать, что между членами объединения сохранится какой-либо порядок, когда объединение создают или преобразуют.

Поэтому в этой задаче **подходит любая перестановка элементов в кортеже-результате**.

Ваш тип должен давать один из двух следующих типов, но ***НЕ*** их объединение!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

или

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

Это не должно быть объединение всех подходящих кортежей...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

Кроме того, объединение может схлопываться: одни типы могут поглощать другие (или поглощаться ими), и предотвратить это невозможно. Смотрите примеры:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
