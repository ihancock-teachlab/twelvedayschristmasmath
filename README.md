# Twelve Days of Christmas Math

A Grade 4 math activity: students work out how much it costs to buy the gifts in *The Twelve Days of Christmas*.
Plain HTML, CSS and JavaScript. There is no build step.

## What's inside

| Path | What it is |
|---|---|
| `index.html` | Home page: the animated story and the puzzle, with a Start button |
| `challenges.html` | Pick one of four levels |
| `level-1-basic-facts.html` | Elf Express: basic multiplication facts |
| `level-2-addition.html` | Reindeer Run: adding whole-dollar amounts |
| `level-3-multiplication.html` | Sleigh Ride: 1- and 2-digit by 2-digit multiplication |
| `level-4-decimals.html` | North Star Challenge: 2-digit by 4-digit multiplication with decimals |
| `printables.html` | Teacher menu for every printable |
| `print/` | 17 Letter-size sheets in colour and B&W, plus `all-colour.html` and `all-bw.html` |
| `js/activity.js` | Answer checking, hints and progress for the four levels |

Each level has a price list of single-item prices; students work out how many of each gift they need. The levels give step-by-step hints but never say whether an answer is right, and the answers are not in the page code. Check student work with the answer key printables. Student answers are not saved; refreshing a level starts it over.

## Put it on Vercel

1. Create a new GitHub repository, for example `twelve-days-math`.
2. Upload everything in this folder to the repository's top level, keeping the `print` and `js` folders.
   (On github.com: **Add file › Upload files**, drag the folder contents in, then **Commit changes**.)
3. In Vercel, choose **Add New › Project** and import the repository.
4. Use **Framework Preset: Other**. Leave the Build Command and Output Directory empty, then click **Deploy**.

Each time you commit a change to GitHub, Vercel redeploys the site.

## Printing

Open a sheet, or a whole set from `printables.html`, and press **Print**.
In the print dialog choose Letter, margins **None**, and scale **100%**.
