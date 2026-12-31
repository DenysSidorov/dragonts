নিচের রাউটগুলো থেকে ডায়নামিক প্যারামিটার infer করুন।
| রাউট                           | প্যারামিটারের টাইপ সংজ্ঞা                                                                                  |
|--------------------------------|------------------------------------------------------------------------------------------------------------|
| `/blog/[slug]/page.js`         | `{ slug: string }`                                                                                         |
| `/shop/[...slug]/page.js`      | `{ slug: string[] }`                                                                                       |
| `/shop/[[...slug]]/page.js`    | `{ slug?: string[] }`                                                                                      |
| `/[categoryId]/[itemId]/page.js` | `{ categoryId: string, itemId: string }`                                                                 |
| `/app/[...foo]/[...bar]`       | `never`: এটি দ্ব্যর্থক, কারণ `/app/a/b/c`-এর `b` কি `foo`-র না `bar`-এর, তা ঠিক করা যায় না।                  |
| `/[[...foo]]/[slug]/[...bar]`  | `never`                                                                                                    |
| `/[first]/[[...foo]]/stub/[...bar]/[last]` | `{ first: string, foo?: string[], bar: string[], last: string }`                               |
