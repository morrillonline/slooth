# State digital newspaper projects + Fulton History

## State projects

- **Fetch** open state newspaper projects directly.
- **Research** obituaries and notices outside Chronicling America's coverage.
- **Cite** paper, date, page, and URL.

## Fulton History (`fultonhistory.com`, browser lane only)

It holds scanned pages of New York newspapers and of papers from other states and Canada, searched by machine-read text.

- **Use** the built-in browser. Never fetch by a script or a shell command, because robots.txt shuts out automated clients.
- **Search** for one person at a time: the site bans mass-download programs.
- **Navigate** to `https://fultonhistory.com/Fulton.html` and wait five seconds. The search form and the results are in the first frame, which `get_page_text` cannot read.
- **Submit** a search with `javascript_tool`, wait about 20 seconds, then read the frame's text in the same batch:

```js
const f = document.querySelector('frame').contentDocument.forms[0];
f.request.value = '"Ann Ashby" and (Filename contains (1896))';
f.querySelector('input[type=submit],input[type=button],button').click();
```

```js
const t = document.querySelector('frame').contentDocument.body.innerText;
t.slice(t.indexOf('tom tryniski') + 12, t.indexOf('tom tryniski') + 1500);
```

- **Write** a name as a quoted phrase, join spellings with `or`, and limit the year with `and (Filename contains (<year>))`; a file name holds the paper's title and year.
- **Read** the count (`1 - 29 of 29`) and, for each hit, the file name and the snippet. A snippet is machine-read text: it points to the page and is not the record.
- **Take** the page's address from the hit's link: it is the decoded `uri=` value, which ends in `.pdf`.
- **Navigate** to that address with `#zoom=80` added, then scroll and take screenshots, because a PDF has no page text and a click inside the framed viewer is refused.
- **Set** `recordKey` to the PDF address.
- **Cite** the paper, date, page and URL, with the date and page read from the page image and not from the file name.
