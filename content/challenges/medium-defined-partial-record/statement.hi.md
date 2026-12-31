### Defined Partial Record

यूनियन टाइप की कुंजियों वाला Record आपको केवल कुछ कुंजियों वाला ऑब्जेक्ट नहीं बनाने देता

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

यूनियन टाइप की कुंजियों वाला Partial Record आपको यूनियन के सभी सदस्यों के बिना ऑब्जेक्ट बनाने देता है, लेकिन सभी कुंजियाँ और मान वैकल्पिक बना देता है, जो undefined रह सकते हैं

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

आपको ऐसा टाइप बनाना है जिसमें दोनों की ख़ूबियाँ हों: वह यूनियन के सभी टाइप के सारे संयोजन बनाए, ताकि ऑब्जेक्ट में मौजूद कुंजी से परिभाषित टाइप मिले, और जो कुंजी यूनियन में है पर ऑब्जेक्ट में नहीं, उससे त्रुटि आए

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
