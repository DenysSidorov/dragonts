قد ترغب أحيانًا في البحث عن نوع داخل اتحاد بحسب سماته.

في هذا التحدي نريد الحصول على النوع المقابل بالبحث عن الحقل المشترك `type` في الاتحاد `Cat | Dog`. بعبارة أخرى، نتوقع أن نحصل على `Dog` من `LookUp<Dog | Cat, 'dog'>` وعلى `Cat` من `LookUp<Dog | Cat, 'cat'>` في المثال التالي.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```
