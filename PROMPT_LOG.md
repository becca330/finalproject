# Prompt Log

## 01 · December 11, 2026 · Final project brief

### Prompt

```text
FINAL PROJECT

For the final project of this web design course, you will have the opportunity to showcase your skills and creativity by creating a website that aligns with your interests and goals. A minimum of 1 page and a maximum of 3 pages.

This can be a :

portfolio of your work from this class,
a portfolio of your photographs or art,
a website for a class project,
a website for a friend or client,
or a prototype of an original idea that you may have.
You can use any technology you learned in class for the layout : CSS Flex. CSS Grid or Bootstrap.

You may also Vibe Code this assignment, if you do, you can do this with either coding agent:

CursorAI
Claude Code
Codex
Anti-Gravity
Whichever you decided to, please make sure to have this as a set of rules/prompts:

"Create a PROMPT_LOG.md file and after every prompt I give you, update that file with the prompt text and a brief explanation of what we achieved."
"Create a FEATURES.md file. Every time we finish a component, update that file with a checkmark and a brief description of how it works."
When you are done : "Based on all our work, generate a professional README.md. Include a 'Getting Started' section that includes a full feature list, and a summary of the project and keep updating it as we build out the game application."
If you already finished the project, you may generate the README.md file, but if you haven't, then please make sure to generate the PROMPT_LOG and FEATURES .md files.

Grading:

The project will be graded on a 10-point scale and will be worth 10% of your final grade. To receive full credit, your project must meet the following criteria:

Use of colors that harmonize and enhance the overall design (1 point)
Good use of layout design and composition (1 point)
Well-executed typography that enhances readability and adds visual interest (2 points)
Real content that is relevant and engaging for the target audience (2 points)
Responsive design that adapts to different screen sizes and devices (1 point)
A polished and professional presentation that is a good reflection of your understanding of web design (1 point)
Clean, well-organized code with proper syntax (1 points)
Published online (1 point)
BONUS: Commit to GitHub ( for extra 2% )
Please note that any class demo clones will not be accepted.

Your final project must be an original design.

Submission Instructions:

Submit the link to your website hosted on i6
Upload a zip file of all your project files, including HTML, CSS, and JavaScript files, images, and any other assets.
```

### What we achieved

Codex built an original, one-page portfolio draft that presents three actual course projects and explains the design decisions behind them. It uses CSS Grid, Flexbox, an original SVG monogram, semantic HTML, and a small JavaScript enhancement for the design notes. The submission package includes a feature checklist and a getting-started guide. i6 publication and the optional GitHub push are pending.

## 02 · December 11, 2026 · Explore a more original direction

> 我觉得这个太简单了 而且没有什么新意 你有什么别的想法吗

Proposed three alternative projects, including a personal photo diary organized around music.

## 03 · December 11, 2026 · Choose the seasonal vinyl diary

> 我觉得第二个挺好的 我们可以做四个季节每个季节两首歌 就从我歌单里选 然后我想要专辑封面with黑胶播放器的感觉 然后每个季节也有每个季节的颜色 然后每首歌要选一段最有意境词 同时也要有链接（例如点击专辑封面就可以到）然后词如果不是英文要对应翻译一下 有几句就可以了不需要很长  我给你了8张照片 你分配一下春夏秋冬一样两张

Built OVO Replay as a new single-page project, grouped all eight photos, and paired each with a verified playlist track, clickable album art, and a short translated or bilingual lyric treatment.

## 04 · December 11, 2026 · Check the playlist link

> 诶 链接不行吗

Confirmed the original public playlist link returned track data directly from Apple Music.

## 05 · December 11, 2026 · Playlist link

> [https://music.apple.com/cn/playlist/ovo-10/pl.u-BNA6Ya6s1p4r9yW](https://music.apple.com/cn/playlist/ovo-10/pl.u-BNA6Ya6s1p4r9yW)

Used this exact playlist to verify all eight selections and retrieve the corresponding catalog artwork and song links.

## 06 · December 11, 2026 · Revise the summer, autumn, and winter records

> 夏天nct的换riize的memories 然后秋天side换成爱你但说不出口 冬天的sideb可以换成一首日文歌吗 然后圣诞树也换成英文歌

Moved RIIZE's “Memories” to Summer A, interpreted the autumn request as Autumn B (the former home of “Memories”), and used Karencici's original recording of “愛你但說不出口.” Chose the playlist's “Yellow” by Coldplay for Winter A and the Japanese-language “Moonlight” by NCT DREAM for Winter B. Updated all corresponding artwork, song links, lyric treatments, and language labels without changing the photos.

## 07 · December 11, 2026 · Choose a cuter Japanese track

> 日文歌不一定要歌单的 可以选一个可爱一点点

Replaced “Moonlight” with Spitz's “猫になりたい” for the orange-cat photo on Winter B. Updated the album jacket, Apple Music link, and short lyric excerpt with English and Chinese translations. Kept all eight photos and the other seven tracks unchanged.

## 08 · December 13, 2026 · Evaluate in-page playback

> 这个对final project来说会太简单了吗 如果在网页里直接可以播放音乐会不会太复杂？

Recommended one on-demand Apple Music preview instead of a custom full-song streaming implementation.

## 09 · December 13, 2026 · Add previews and record animation

> 可以 我们加一点音乐吧 然后如果让那个黑胶自动转起来会很难吗

Added a collapsible Apple Music preview player. The record rotates while the panel is open. Closing it or changing tracks unloads the player and ends the animation. Audio is never started by site code, and the animation respects reduced-motion preferences.
