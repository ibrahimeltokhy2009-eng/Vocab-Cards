# English Word Flashcards

A small flashcard app for learning English words with their Arabic meanings.
It works offline, it can be installed on a phone like a normal app, and you can
add your own words from inside the app.

Plain HTML, CSS and JavaScript only. No libraries, no build step, no account:
the browser runs these files exactly as they are.

## The files

| File | What it does |
| --- | --- |
| `index.html` | The whole app: the page, the styles, the word list and the code. |
| `manifest.json` | Tells the browser the app name, the colours and the icons, so it can be installed. |
| `sw.js` | The service worker. It keeps a copy of every file so the app opens with no internet. |
| `icon-192.png` | App icon, 192 x 192 (small screens). |
| `icon-512.png` | App icon, 512 x 512 (large screens, app stores, install screens). |
| `README.md` | This file. |

All six files must stay in the same folder. `index.html` must be at the top of
that folder, not inside another folder.

## Try it on your computer

Quick look: double-click `index.html`. Everything works except offline mode
(the browser only allows offline mode on a real web address).

Full test, with offline mode:

```bash
cd flashcards        # the folder that holds index.html
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Install it on a phone

1. Put the files online (see the next section) and open the address on the phone.
2. Android / Chrome: a "تثبيت" (install) button appears at the bottom of the app,
   or use the browser menu, then "Install app" / "Add to Home screen".
3. iPhone / Safari: tap the share button, then "Add to Home Screen".

After that it opens from the home screen with no address bar, and it works with
no internet.

## Publish it with Netlify Drop

1. Go to `app.netlify.com/drop`.
2. Drag the whole folder (the one that contains `index.html`) onto the page.
   You can also drag the `vocab-flashcards-netlify.zip` file instead.
3. Netlify gives you a web address in a few seconds. That is your live app.
4. To use your own name, buy a domain and add it in Netlify's site settings.

GitHub Pages works the same way: upload the files to a repository, then turn on
Pages in the repository settings.

Both Netlify and GitHub Pages give you an `https://` address. That is what the
browser needs before it allows installing the app and using it offline.

## Add your own words

In the app, tap **كلماتي** at the top. Write the English word, the Arabic
meaning and (if you want) an example sentence, then tap **أضف الكلمة**.
Your words are saved on that device and appear in the next round with the
starter words. The **حذف** button next to a word removes it.

To change the starter list instead, open `index.html` and edit the
`STARTER_WORDS` list near the top of the `<script>` section. The comments there
explain the four values of each word.

## After you change a file

The service worker keeps the old version until you tell it there is a new one.
Open `sw.js` and change one character in the version name:

```js
const CACHE_NAME = "vocab-cards-v1";   // change to vocab-cards-v2
```

Upload the new files. The next time someone opens the app, they get the new
version.

## Where the data lives

Two `localStorage` keys, in the browser of each device:

- `vocab-cards-known-v1` - the words marked "أعرفها".
- `vocab-cards-my-words-v1` - the words you added yourself.

Nothing is sent to a server. Clearing the browser data, or pressing
**تصفير**, deletes the saved progress. Deleting one of your own words also
deletes its progress.
