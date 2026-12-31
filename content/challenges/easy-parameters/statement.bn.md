বিল্ট-ইন জেনেরিক Parameters<T> সেটি ব্যবহার না করেই তৈরি করুন।

উদাহরণস্বরূপ:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
