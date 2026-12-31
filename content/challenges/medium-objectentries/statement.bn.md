`Object.entries`-এর টাইপ সংস্করণ তৈরি করুন

উদাহরণস্বরূপ

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```
