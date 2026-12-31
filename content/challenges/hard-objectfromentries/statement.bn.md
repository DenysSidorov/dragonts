`Object.fromEntries`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ:

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}

type ModelEntries = ['name', string] | ['age', number] | ['locations', string[] | null];

type result = ObjectFromEntries<ModelEntries> // expected to be Model
```
