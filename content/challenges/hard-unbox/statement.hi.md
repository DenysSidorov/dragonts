हम ऐसा टाइप कैसे बनाएँ जो ऐरे, फ़ंक्शन, प्रॉमिस और टपल को “अनबॉक्स” करे?

उदाहरण:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

बोनस: क्या हम इसे रिकर्सिव बना सकते हैं?

```typescript
Unbox<() => () => () => () => number> // number
```

डबल बोनस: क्या हम रिकर्शन को नियंत्रित कर सकते हैं?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
