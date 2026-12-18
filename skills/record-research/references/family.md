# The family

Read this before you finish a gap. A record usually names more people than the gap asks about, and each supported card it opens is paid work (`slooth:scoring`).

## Rules

- Price each further gap a record opens as its own card, and hold it to the same evidence bar as the gap you were given.
- Give each other person their own finding, with that person as `subject`. A card pays only for facts written on its own person, so one household finding that names five siblings pays nothing.
- Capture a new child only with a dated or placed vital fact, in a finding that names the parents. A stated age gives one: write the birth as `CAL <year>`, with the birthplace the record gives. A name alone, as in a list of survivors, is a lead.
- Stop at the edge of the project's scope (`slooth:research-purpose`): note the name of a person outside it, and move on.
- Check scope before you spend a search on a relative: price their cards with `research_brief` or `price_cards`, within the project's scope.
- In a surname study, a spouse who does not bear the surname gets cards for their own facts only; their parents, and the children of a daughter who took another surname, are outside it.
- Before you capture a new child, call `find_person` on the child's name. The couple can already be in the tree under a variant spelling of a name, with the children.
- A marriage pays on one spouse's card only, though `research_brief` lists it on both.
- Read a will for every heir: each heir it names is a finding, and a grown son's own will, a generation down, does the same for his children.
- Give a record that proves to be another tree person's, not your person's, to that person, as their card.

## How to work it

1. **Absorb each record you open.** List every person on it and check each one against the tree with `find_person` or `get_record`. Give each one with a gap a finding, or a one-line note of why not.
2. **Follow each answer to the household.** A spouse means a couple, a child means a household, and a marriage record names parents: spend one lookup on that unit before you leave the source.
3. **Use the results list you already opened.** A hit that names a person in scope with a date, a place or a relative is worth a fetch; take at most two more from that page.
4. **Capture people in scope even without a card.** A finding not yet correlated is evidence paid for in advance.
5. **Search for the relatives with open gaps** while any lead remains. Two relatives in a row that give nothing call for a new angle, not a stop.
