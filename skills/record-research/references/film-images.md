# FamilySearch images — find the page, then read it

Read this before you open a FamilySearch film or a record's image. Each call you make reads your whole context again, so a film worked one screenshot at a time is the most expensive work in a search. Do each task below in one `browser_batch` call.

## Open the film

- Open `https://www.familysearch.org/search/film/<film number>`, then open one image of the grid: the Image box works only on a single image.
- Jump to an image with the Image box: select its number, type the new number, then press Enter as a separate key action, because a newline typed with the number may not jump.
- Wait 6 seconds after each jump before you look, because the viewer shows the earlier image until the new one loads.

## Find the page

A film has no page index, and its page numbers and image numbers drift apart, so each page number you read makes the next jump closer.

1. Without a page number read on the film, jump to as many as four images across the book in one batch, and zoom on the page number after each jump.
2. From two page numbers already read, estimate the image: the page you want lies the same proportion of the way between them. An open book numbered on both pages moves two page numbers an image; a book numbered once a leaf moves one.
3. Jump to the estimate and zoom on its page number in the same batch. When the page shown differs, move by the difference and read again.
4. Write each page number you read, with its image number and the volume, in the finding's notes, so that the next search of the book starts close.

- Zoom on the part of the image that holds the page number. Take a full view only to learn where a film puts it.
- Name a book by its volume number alone.
- Read an index entry's volume and page twice before you jump, and check that its date fits the volume: one misread digit costs a whole hunt.

## Read the page

Read by `slooth:document-reading`. In the viewer:

- Take each screenshot at `scale: 0.5` to find your place, because a full-size view stays in your context for the rest of the search.
- Read and quote text only from a `zoom` on the entry, because a name or a figure read from a whole page is often wrong.
- Read each image in one batch: jump, wait, take a screenshot (`zoom` can crop the last one taken), then zoom on four regions that together cover it (the upper and the lower half of each page of an open book). Add the next image to the same batch when the entry runs on to it.
- When a region zoom does not magnify or the hand stays unreadable, use the viewer's own controls, found by reference (`find`): Zoom In, Zoom Out, Next Image and the image-number box. Some browsers ignore clicks and drags by position on the viewer, so do not try a position again after it fails once.
- Make the viewer window large (`resize_window`, for example 1400 by 1000) before you judge an image. It can show a blank image for about four seconds, so read once more before you judge it blank, and stop after one retry.

## When the viewer fails

- An image address with `?i=N` can reload at another image. Open the film grid, open one thumbnail, then jump with the Image box. A double-click on a thumbnail can open a different image: read its number and type yours again.
- The `zoom` action can freeze the viewer or time out. Use the Zoom In button found by reference, wait, then take a screenshot. A large image needs about nine seconds after a jump.
- When screenshots come back grey or stop, resize the window and try once more, then open a new tab.
- A film with locked thumbnails cannot be read online. Record it as work left undone: the owner can view it at a FamilySearch center or affiliate library.
- On a marriage card, open the `3:1:` address without its `view=index` part. Close the Image Index panel at the foot, so that the whole card shows.

## A record's own image

- Open the image that an indexed record links (its address holds `3:1:`) for each record you capture: the index leaves out whole columns and misreads names.
- Read the entry's lines across the whole width of the sheet, in one batch of two or three zoomed views, chosen from the sheet and the line that the index gives.
- Record your reading, the index as the first reader, and each difference, by `slooth:document-reading`.
