Реалізуйте тип `UnionToTuple`, який перетворює об’єднання на кортеж.

Як відомо, об’єднання — невпорядкована структура, а кортеж — упорядкована. Тож не слід припускати, що між членами об’єднання зберігатиметься якийсь порядок, коли об’єднання створюють або перетворюють.

Тому в цій задачі **підходить будь-яка перестановка елементів у кортежі-результаті**.

Ваш тип має давати один із двох наведених нижче типів, але ***НЕ*** їхнє об’єднання!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

або

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

Це не має бути об’єднання всіх прийнятних кортежів...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

Крім того, об’єднання може згортатися: одні типи можуть поглинати інші (або поглинатися ними), і запобігти цьому неможливо. Дивіться приклади:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
