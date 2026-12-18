# Google Books

- **GET** `https://www.googleapis.com/books/v1/volumes?q=%22<name>%22+<place>` without a key.
- **Treat** HTTP 429 `RESOURCE_EXHAUSTED` as unavailable for the day. Do not retry-loop the shared daily quota.
- **Research** snippet leads with book and page, plus full-view links when available.
- **Use** Google Books as a lead generator, not a primary workhorse.
- **Prefer** Internet Archive ([internet-archive.md](internet-archive.md)) as the general alternative for published town/family histories and genealogies — it has no comparable daily quota, so a Google Books 429 is a reason to switch to it for the same title/author search, not just a reason to stop.
- **Find** period directories, such as a school's, with a web search limited to books (`tbm=bks`) and the quoted name. Open a public-domain page with `&pg=PA<n>&gbpv=1`.
