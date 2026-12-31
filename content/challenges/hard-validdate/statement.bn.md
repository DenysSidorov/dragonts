টাইপ `ValidDate` তৈরি করুন, যা ইনপুট টাইপ T নেয় এবং T বৈধ তারিখ কি না জানায়।

**অধিবর্ষ বিবেচনা করা হয় না**

শুভকামনা!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
