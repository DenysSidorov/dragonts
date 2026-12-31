আপনাকে টাইপ স্তরে একটি পার্সার তৈরি করতে হবে, যা URL-এর প্যারামিটার স্ট্রিংকে ইউনিয়নে রূপান্তর করে।

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
