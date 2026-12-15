# PostIt — WAD Homework

A simple post-sharing website built with HTML, CSS, and JavaScript.

## Homework overview

Each branch captures a stage of the PostIt project. The dates below are the deadlines for Group 5.

| Branch | Deadline | Features |
| --- | --- | --- |
| [homework-1](https://github.com/pipioun/wad-homework-1/tree/homework-1) | 6 Oct 2026 | HTML and CSS for the feed, login page and post creation form |
| [homework-2](https://github.com/pipioun/wad-homework-1/tree/homework-2) | 3 Nov 2026 | JavaScript rendering of posts from JSON, post images and a profile dropdown |
| [homework-3](https://github.com/pipioun/wad-homework-1/tree/homework-3) | 24 Nov 2026 | Vue.js and Vuex for the post feed, likes and signup validation |
| [homework-4](https://github.com/pipioun/wad-homework-1/tree/homework-4) | 15 Dec 2026 | Vue views for creating, editing and deleting posts through the posts API |

For Homework 3 and 4, the Vue app lives in `homework-3/`. The Homework 4 snapshot contains the frontend only and expects a separate backend at `/api/posts`.

## Homework 2: Post data

### JSON file
`res/json/posts.json` contains 10 posts. Each post includes:
- A unique ID
- Author name
- Creation date
- Post text
- Optional link text and destination URL
- Optional image path and alternative text

### JSON validation
The JSON was validated successfully using JSONLint:
https://jsonlint.com/

### Online JSON endpoint
https://raw.githubusercontent.com/pipioun/wad-homework-1/refs/heads/main/res/json/posts.json

### Images
Images are stored in `res/image/`.
The JSON stores their relative paths as strings.
Posts without an image use `null`.
