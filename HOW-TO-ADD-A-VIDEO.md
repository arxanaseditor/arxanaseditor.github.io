# How to add a video

Every video on the site is one block in **`projects.js`**. Add a block, publish, done. The card, the showreel clip and the numbering update by themselves.

## The easy way: ask Claude Code

Open this folder in Claude Code and write:

> Add this video: (YouTube link), title, client, category. Then publish it.

Category is long-form, short/ad or highlight. Add the runtime and what you did (edit, captions, sound design...) if you want them shown.

## By hand

1. Open `projects.js` in any text editor.
2. Copy a whole block, from `{` to `},`, and paste it where you want it. The order in the file is the order in the showreel, and the first block is the video people see first.
3. Change the text between the quotes:

```js
  {
    id: "my-new-video",
    title: "Title of the video",
    client: "Who it was for",
    format: "Long-form YouTube, main style",
    category: "long",
    runtime: "8:45",
    scope: ["Edit", "Captions", "Sound design"],
    description: "One or two sentences about the video.",
    youtube: "https://youtu.be/XXXXXXXXXXX"
  },
```

- `id`: any short name nothing else uses, no spaces.
- `category`: `"long"` = Long-form video, `"short"` = Shorts & ads, `"hl"` = Highlights.
- `client`: leave it as `""` to hide it.
- `poster`: optional for YouTube videos. Without it the site uses the YouTube thumbnail. To use your own, put a JPG in `v/` and add `poster: "v/my-image.jpg"`.
- Every block needs a comma after its closing `}` (the last one can go without).

On YouTube the video must be Public or Unlisted, with "Allow embedding" switched on.

## A video that isn't on YouTube

Compress it first, so the page stays fast. Keep it under about 50 MB; GitHub refuses files over 100 MB.

Horizontal:

```
ffmpeg -i "original.mp4" -vf "scale=1280:720,format=yuv420p" -c:v libx264 -crf 26 -maxrate 1900k -bufsize 3800k -c:a aac -b:a 128k -movflags +faststart "v/my-video.mp4"
```

Vertical: the same, with `scale=720:1280`.

Poster image, here from second 5:

```
ffmpeg -ss 5 -i "original.mp4" -frames:v 1 -q:v 4 "v/my-video.jpg"
```

Then use these two lines in the block instead of `youtube`:

```js
    file: "v/my-video.mp4",
    poster: "v/my-video.jpg"
```

## Check it, then publish

Double-click `index.html` to look at the page. YouTube videos may show an error when opened this way; they work on the real website.

To publish, run these in this folder:

```
git add .
git commit -m "Add new video"
git push
```

The website updates a minute or two later. If you don't see the change, refresh with Ctrl+F5.

If all the videos vanish after an edit, a comma or a quote is missing in `projects.js`.
