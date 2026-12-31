کبھی کبھی آپ یونین میں کسی ٹائپ کو اس کی خصوصیات سے ڈھونڈنا چاہتے ہیں۔

اس چیلنج میں ہم یونین `Cat | Dog` میں مشترک فیلڈ `type` سے تلاش کر کے متعلقہ ٹائپ حاصل کرنا چاہتے ہیں۔ یعنی نیچے کی مثال میں `LookUp<Dog | Cat, 'dog'>` سے `Dog` اور `LookUp<Dog | Cat, 'cat'>` سے `Cat` ملنا چاہیے۔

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
