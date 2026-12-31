টাইপ `Path` তৈরি করুন, যা গাছের কোনো সম্ভাব্য পথকে অ্যারে হিসেবে প্রকাশ ও যাচাই করে।

সম্পর্কিত চ্যালেঞ্জ:
- [Object key path](https://github.com/type-challenges/type-challenges/blob/main/questions/07258-hard-object-key-paths/README.md)

```ts
declare const example: {
    foo: {
        bar: {
            a: string;
        };
        baz: {
            b: number
            c: number
        }
    };
}

// Possible solutions: 
// []
// ['foo']
// ['foo', 'bar']
// ['foo', 'bar', 'a']
// ['foo', 'baz']
// ['foo', 'baz', 'b']
// ['foo', 'baz', 'c']
```
