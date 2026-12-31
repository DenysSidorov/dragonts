কখনও কখনও আপনি ইউনিয়নে কোনো টাইপকে তার বৈশিষ্ট্য দিয়ে খুঁজতে চাইতে পারেন।

এই চ্যালেঞ্জে আমরা `Cat | Dog` ইউনিয়নে সাধারণ ফিল্ড `type` ধরে খুঁজে সংশ্লিষ্ট টাইপটি পেতে চাই। অর্থাৎ নিচের উদাহরণে `LookUp<Dog | Cat, 'dog'>` থেকে `Dog` এবং `LookUp<Dog | Cat, 'cat'>` থেকে `Cat` পাওয়ার কথা।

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
