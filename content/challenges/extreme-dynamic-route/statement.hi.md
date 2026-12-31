नीचे दिए गए राउट से उनके डायनामिक पैरामीटर infer करें।
| राउट                           | पैरामीटर के टाइप की परिभाषा                                                                                |
|--------------------------------|------------------------------------------------------------------------------------------------------------|
| `/blog/[slug]/page.js`         | `{ slug: string }`                                                                                         |
| `/shop/[...slug]/page.js`      | `{ slug: string[] }`                                                                                       |
| `/shop/[[...slug]]/page.js`    | `{ slug?: string[] }`                                                                                      |
| `/[categoryId]/[itemId]/page.js` | `{ categoryId: string, itemId: string }`                                                                 |
| `/app/[...foo]/[...bar]`       | `never`: यह अस्पष्ट है, क्योंकि तय नहीं हो सकता कि `/app/a/b/c` का `b`, `foo` का है या `bar` का।             |
| `/[[...foo]]/[slug]/[...bar]`  | `never`                                                                                                    |
| `/[first]/[[...foo]]/stub/[...bar]/[last]` | `{ first: string, foo?: string[], bar: string[], last: string }`                               |
