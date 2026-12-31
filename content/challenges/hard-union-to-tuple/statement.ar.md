نفّذ النوع `UnionToTuple` الذي يحوّل الاتحاد إلى tuple.

كما نعلم، الاتحاد بنية غير مرتبة، أما الـ tuple فمرتب، وهذا يعني أنه لا ينبغي افتراض بقاء أي ترتيب بين حدود الاتحاد الواحد عند إنشائه أو تحويله.

ولذلك في هذا التحدي **أي تبديل للعناصر في الـ tuple الناتج مقبول**.

يجب أن ينتهي نوعك إلى أحد النوعين التاليين، لكن ***لا*** إلى اتحاد منهما!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

أو

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

ويجب ألا يكون اتحادًا لكل الـ tuple المقبولة...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

وقد ينهار الاتحاد أيضًا، أي أن بعض الأنواع قد تبتلع غيرها (أو تُبتلع)، ولا توجد طريقة لمنع هذا الابتلاع. انظر الأمثلة التالية:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
