# How to add or change a video

Every video on the site is one block in **`projects.js`**. The order in the file is the order on the page.

## The easy way: ask Claude Code

Open this folder in Claude Code and write:

> Add this video: (file or YouTube link), title, who is on camera. Then publish it.

## By hand

Copy a whole block in `projects.js`, from `{` to `},`, and change the text between the quotes:

```js
  {
    id: "my-new-video",
    title: "Title of the video",
    speaker: "Who is on camera",
    runtime: "8:45",
    scope: ["Edit", "Motion graphics", "Sound design"],
    description: "One or two sentences about the video.",
    youtube: "https://youtu.be/XXXXXXXXXXX",
    poster: "v/my-new-video.jpg",
    moments: [
      { at: 81, image: "v/my-new-video-1.jpg", label: "Calculator" }
    ]
  },
```

- `id`: a short name nothing else uses, no spaces.
- `speaker`: leave it as `""` to hide it.
- `youtube`: the video must be Public or Unlisted. For a video file use `file: "v/my-new-video.mp4"` instead.
- `poster`: the big still image, 1920x1080. Optional for YouTube videos.
- `moments`: the small stills under the video. `at` is the second where the video starts when someone clicks. Four look best. Leave the whole `moments` part out if you don't want them.

## Video files

GitHub refuses files over 100 MB, so long videos must be compressed first, or go on YouTube.
The total bitrate that fits is about 760,000 divided by the length in seconds, in kbps (10 minutes = about 1260 kbps).

```
ffmpeg -y -i "original.mp4" -c:v libx264 -preset slow -b:v 1130k -pass 1 -an -f null NUL
ffmpeg -i "original.mp4" -c:v libx264 -preset slow -b:v 1130k -pass 2 -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart "v/my-new-video.mp4"
```

A still image from second 83.5:

```
ffmpeg -ss 83.5 -i "original.mp4" -frames:v 1 -vf scale=960:-2 -q:v 3 "v/my-new-video-1.jpg"
```

## Publish

```
git add .
git commit -m "Add new video"
git push
```

The website updates a minute or two later. Refresh with Ctrl+F5 if you don't see the change.
If all the videos vanish after an edit, a comma or a quote is missing in `projects.js`.
