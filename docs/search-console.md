# Google, Bing and the website: a simple guide

This guide has six parts:

1. Add the website to Google Search Console (once, about 15 minutes)
2. What to look at each week (about 10 minutes)
3. Add the website to Bing (once, about 5 minutes)
4. Make the website faster with HTTP/2 (once, on the server)
5. Protect the pages with four security lines (once, on the server)
6. Tell Bing about new pages (after each update of the website)

Google and Bing change their screens from time to time. A button can have another
name or another place. If your account is in French, the names are in French too.
The steps stay the same.

---

## 1. Google Search Console

Search Console is free. It shows how people find the website in Google, and which
pages Google knows.

### Add the website

1. Open <https://search.google.com/search-console> and sign in. Use a Google account
   that you will keep.
2. If you see a welcome page, go to step 3. If not, open the list of websites at the
   top left and click **Add property**. If Google asks what kind, choose a website.
3. Choose **Domain** (not "URL prefix"). Type this, with no `https://` and no `www`:

   ```
   learnfrenchwithnatives.com
   ```

   "Domain" is the better choice: it counts every page and every language together.
4. Click **Continue**. Google shows a line of text that starts with
   `google-site-verification=`. Click **Copy**.
   Google may offer to sign in to Cloudflare for you. That works too. To do it
   yourself, choose **Any DNS provider** in the list and keep the type **TXT**.
   Leave this window open.

### Prove that the website is yours

The address book of the website (the "DNS") is at **Cloudflare**.

1. In another tab, open <https://dash.cloudflare.com> and sign in.
2. Click `learnfrenchwithnatives.com`, then **DNS**, then **Records**.
3. Click **Add record** and fill in:

   | Field | What to write |
   |---|---|
   | Type | `TXT` |
   | Name | `@` |
   | Content | the text you copied from Google |
   | TTL | leave it as it is |

4. Click **Save**. Do not change or delete the other lines: the website and the
   emails need them.
5. Go back to the Google window and click **Verify**.

If Google says it did not find the text, wait one hour and click **Verify** again. It
is often quick, but Google says it can take two or three days.

**Never delete this line in Cloudflare later.** Google checks it again from time to
time, and you would lose access.

### Send the list of pages

The website makes a list of all its public pages by itself, at each update. Google
needs its address once.

1. In the menu on the left, open **Sitemaps** (under "Indexing").
2. In "Add a new sitemap", paste:

   ```
   https://www.learnfrenchwithnatives.com/sitemap.xml
   ```

3. Click **Submit**.

After some time the status must be **Success**. If you see "Couldn't fetch" just after
sending it, look again the next day before you worry. You do not need to send it again
after each update.

### Ask Google to look at the most important pages

Do this once, after the new version of the website is online.

1. Paste the full address of a page in the search box at the top of the screen, for
   example `https://www.learnfrenchwithnatives.com/`.
2. Click **Request indexing**.
3. Do the same for the main pages: `/learn/`, `/fr/`, `/fr/apprendre/`, `/hi/`, `/pa/`,
   `/tcf-canada-preparation/`, `/exam-simulator/`.

Google accepts only a small number each day. It is a request, not a promise. For all
the other pages, the sitemap is enough.

---

## 2. What to look at each week

The first numbers come after a few days. Google needs weeks, not days, to read
thousands of pages again. Compare months, not days.

### Visits: **Performance**, then **Search results**

- **Clicks**: how many people came from Google. **Impressions**: how many times the
  website was shown.
- Click the dates, then **Compare**, and compare the last 28 days with the 28 days
  before.
- Open **Queries**: these are the words people type. Open **Pages**: these are the pages
  they find.
- Many impressions and few clicks on a page: its title or its description does not make
  people want to click. Write the address down: it is a page to improve.

There can also be a report about **generative AI** in the Performance group (the answers
written by Google's AI). If you do not see it, the website has not been shown there enough
yet. Google also has a setting to keep a website out of these answers: do not turn it on.

### Pages: **Indexing**, then **Pages**

Look at the number of **indexed** pages. It should go up over the weeks. Below, Google
gives reasons for the other pages. Many are normal:

| What Google says | What it means | What to do |
|---|---|---|
| Excluded by "noindex" | Sign-in and account pages | Nothing, this is wanted |
| Blocked by robots.txt | The private space (`/app/`, `/login`) | Nothing, this is wanted |
| Page with redirect | For example the address without `www` | Nothing |
| Alternate page with proper canonical tag | Another address of a page Google already has | Nothing |
| Not found (404) | An old address, or a wrong link on another website | Nothing, unless a page of our menu is in the list |
| Discovered, currently not indexed | Google knows the page and will read it later | Wait some weeks |
| Crawled, currently not indexed | Google read the page and did not keep it | If the number stays high after two months, ask for help: these pages need more text |
| Soft 404 | Google thinks the page is empty | Ask for help if they are real pages |
| Duplicate, Google chose different canonical than user | Google thinks two pages are the same | Ask for help if there are many |
| Server error (5xx) | The website did not answer | Ask for help the same day |

### Problems: **Manual actions** and **Security issues**

Both must say that there are no issues. If not, ask for help the same day.

### Speed: **Core Web Vitals**

It shows if the pages are fast for real visitors. It stays empty until there are enough
visitors.

**When you ask for help**, open the reason in the list, click **Export** at the top right,
and send the file.

---

## 3. Bing Webmaster Tools

Bing matters more than it seems: ChatGPT search also uses Bing's list of pages.

### Add the website

Do part 1 first: Bing can copy everything from Google.

1. Open <https://www.bing.com/webmasters> and sign in (a Microsoft or a Google account
   works).
2. Choose **Import** from Google Search Console. If you already have a website there, open
   the list of websites first and click **Add a site**.
3. Sign in with the **same Google account** as in part 1 and click **Allow**. Bing asks to
   read your list of websites: this is normal.
4. Tick `learnfrenchwithnatives.com` and click **Import**.

If the website is not in the list, add it by hand: type
`https://www.learnfrenchwithnatives.com`, choose the DNS method, and add the line Bing gives
you in Cloudflare, as in part 1. Copy the type, the name and the content exactly as Bing
shows them. If the type is **CNAME**, set the cloud in Cloudflare to grey ("DNS only").

Then open **Sitemaps**. The address `https://www.learnfrenchwithnatives.com/sitemap.xml`
must be there. If not, click **Submit sitemap** and paste it. The first numbers can take
two days.

Leave the website in Google Search Console. Bing checks from time to time that you still
have access there.

### Each week

- **Search Performance**: clicks and impressions, as in Google.
- **AI Performance**: how many times Microsoft Copilot and Bing's AI answers name our pages.
- **IndexNow**: the pages we sent (part 6).

---

## 4. Make the website faster: `enable-http2.sh`

Today the server sends the files of a page in small groups. With HTTP/2 it sends them all
together, so the first visit is faster, above all on a phone. You do this once.

The script first makes a copy of the settings. Then it changes them, and checks the website,
the API and the live classes. If one thing does not work as before, it puts the old settings
back by itself. Choose a moment with **no live class**.

The `deploy` folder is not on GitHub, so copy the file to the server first. On your computer,
in the project folder (write your own user name and server address):

```
scp deploy/enable-http2.sh USER@SERVER:~/
```

Then sign in to the server and look first. This changes nothing:

```
sudo bash ~/enable-http2.sh --check
```

Read what it prints. If you see a line with ⚠, ask before you go on. If not:

```
sudo bash ~/enable-http2.sh
```

- Last lines with **✅ Done**: it works. The script also shows how to undo it.
- **❌** and **↩ Restored**: nothing has changed. Copy the text and ask for help.
- You may see `[warn] protocol options redefined`. This is normal.

You can run it twice without any problem.

The script also says if the pictures and scripts are kept by the visitors' browsers. If it
gives you another script to run (for example `cache-webp-images.sh`), copy it and run it the
same way.

**To see it yourself:** open the website in Chrome, press F12, open **Network**, and load the
page again. Right-click on the title of a column and tick **Protocol**. You should see `h2`.

---

## 5. Protect the pages: `enable-security-headers.sh`

The server can add four short lines to each page that tell the browser how to protect the
visitor. For example, another website can then no longer show our sign-in page inside its own
page to steal a password. Today the API sends such lines, but the website does not.

First, install the updates of the server, as you normally do (choose a moment with **no live
class**):

```
sudo apt update && sudo apt upgrade
```

Then copy the script, on your computer, in the project folder:

```
scp deploy/enable-security-headers.sh USER@SERVER:~/
```

On the server, look first. This changes nothing:

```
sudo bash ~/enable-security-headers.sh --check
```

If it says **✅ Ready**:

```
sudo bash ~/enable-security-headers.sh
```

- **✅ Done**: the four lines are sent.
- **❌** and **↩ Everything is as it was before**: nothing has changed. Copy the text and ask
  for help.

One of the lines tells the browser to use only the secure address (https). It starts with one
day. After a week, if the website works well, make it one year:

```
sudo bash ~/enable-security-headers.sh --one-year
```

To take everything back: `sudo bash ~/enable-security-headers.sh --undo`

---

## 6. Tell Bing about new pages: `indexnow.mjs`

Google finds the changes with the sitemap. Bing and some other search engines accept a
message when pages change. This script sends it.

Run it **after** an update, when the new website is online. Sign in to the server with the
user who updates the website, then:

```
cd /home/deploy/apps/project/frontend
node scripts/indexnow.mjs --state=/home/deploy/apps/.indexnow-state.json --dist=/home/deploy/apps/lfwn-dist
```

This sends nothing. It shows how many pages are new or changed. If the number looks right, run
the same line again with `--send` at the end:

```
node scripts/indexnow.mjs --state=/home/deploy/apps/.indexnow-state.json --dist=/home/deploy/apps/lfwn-dist --send
```

- **✓ … addresses sent (answer 200)** or **(answer 202)**: done.
- **Nothing new to send**: no page has changed since the last time. This is fine.
- **is not online yet**: the update is not finished, or it did not work. Wait, then try again.
- **403**: the key is not accepted yet. This can happen the first time, while the key is being
  checked. Wait a few hours, then run the same line again.
- **429**: too many messages. Wait a few hours, then run the same line again. It sends only
  what is left.

The first time, it sends all the pages: this is right, because the new version changes them
all. After that, it sends only the changes. Do not delete the file
`.indexnow-state.json`: it remembers what was sent. Once after each update is enough.

The website has a small public file with a name of 32 letters and numbers, ending in `.txt`.
It is the key that Bing reads to know that the message comes from us. It is not a password.
Do not delete it.

---

## To check the pages before an update (optional)

On the computer where the website was built, in the `frontend` folder:

```
node scripts/seo-report.mjs
```

It takes a few seconds. It shows how much text the pages have (in total, then only the words that
belong to that page), the titles that are too long or used twice, and the links that lead nowhere.
It changes nothing.
