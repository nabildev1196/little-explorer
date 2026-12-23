# Little Explorer

[Play Little Explorer](https://nabildev1196.github.io/little-explorer/)

Twelve short adventures with 38 rounds for a preschool child and a grown-up. Use the arrows, swipe the pictures, or choose **All games** to see every adventure. Tap or click a picture and listen to the question. The circular arrow repeats a round. The house returns to the same page of adventures.

The game runs in a modern desktop or mobile browser. Use the same link on a computer, iPad or phone. On a touch screen, tap a picture to begin. If the device blocks automatic speech, tap the speaker beside the question. If you still see the earlier menu without **All games**, let the update download and reload the page.

## Playing together

Invite a guess, wait for a point or a word, then ask what changed. Describe what the child tried. “You noticed a gap and tried a longer plank” is a useful way to talk about persistence. Take turns testing ideas. There are no scores, streaks, ads, countdowns or automatic next rounds.

| Adventure | What to try | Adult prompt | Selected goals |
| --- | --- | --- | --- |
| Bunny Bridge · 3 rounds | Compare the length of two planks with a gap. In the last round, leave room for the flowers. | Which end needs to reach the grass? | P-MATH 8, P-SCI 5 |
| Float or Sink? · 4 rounds | Make a prediction and see one illustrated outcome for each object. Change the guess and repeat the test. | Where did it stop? Was that what you expected? | P-SCI 4–6 |
| Flower Patterns · 3 rounds | Say a two-part pattern together, extend it, then fill a gap in the middle. | Can you point to the part that repeats? | P-MATH 7 |
| Animal Rescue · 3 rounds | Look at what an animal needs and choose a way to help. | How can we keep Bunny dry? | P-SE 7, P-ATL 9 |
| My Little Robot · 3 rounds | Use one, two or three arrows to lead the robot to a star. | Where will the next step take us? | P-MATH 10, P-ATL 8 |
| Little Bakery · 3 rounds | Match the number of strawberries on the recipe to a topping tray. | Shall we count them together? | P-MATH 2–4 |
| Space Explorer · 3 rounds | Compare two pushes, observe the path of a ball and see it land again. The stars are targets in a simplified Moon game. | What happens after the ball goes up? | P-SCI 4–6 |
| Build My House · 3 rounds | Fit a window, a door and a roof into a house. | Which shape has three corners? | P-MATH 9 |
| Little Market · 3 rounds | Give each friend an apple. A second tap on the same plate never counts twice. | Has everyone got one? | P-MATH 3, P-SE 7 |
| Feelings Village · 3 rounds | Recognize the expression the bear is showing. Different people can react to the same event in different ways. | How could we help? | P-SE 6–7 |
| Magic Garden · 3 rounds | Plant a seed, give it water, then find light for the sprout. The game speeds up growth. | What changed since we planted the seed? | P-SCI 1, P-ATL 7 |
| Magnet Lab · 4 rounds | Predict which objects a magnet will pull. Try the same object with the opposite guess. Keep the magnet activity on screen. | Which two things moved? | P-SCI 3–6 |

The examples use the 36–48 month progressions of the [Head Start Early Learning Outcomes Framework](https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf). See [persistence and flexibility, printed p. 19](https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=23), [patterns and measurement, pp. 59–60](https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=63) and [scientific reasoning, pp. 64–65](https://www.govinfo.gov/content/pkg/GOVPUB-HE23_1100-PURL-gpo65456/pdf/GOVPUB-HE23_1100-PURL-gpo65456.pdf#page=68). P-ATL 7 and 9 inform the unlimited retries, graduated hints and opportunities to change strategy. This is a playful interpretation of selected goals. It is not a validated assessment or a comprehensive STEM curriculum.

Play the hands-on activity at the end with a grown-up. For the water activity, keep the adult within reach throughout, use a shallow tray and a large plastic bowl, then empty the tray. The pond shows simplified examples. A dry paper boat can float at first and change as it gets wet. Different rocks and leaves can behave differently.

## Settings and privacy

- Open **Grown-ups** for English or Bahasa Melayu text, reduced motion and activity tips. The game also respects the device's reduced-motion setting.
- English narration is included. Bahasa Melayu uses a local Malay speech voice when the device provides one. Otherwise the English recordings play. Tap the speaker next to a question to listen again.
- The game only stores preferences on this device. It does not ask for a name, track scores, record sound or send analytics. GitHub Pages serves the game files.
- Allow the first online visit to finish so supported browsers can cache the game for offline play. Browser storage can be cleared. A separate single HTML version runs without a first online visit.

## Development

This is a static site with plain JavaScript and CSS. No dependencies or secrets are required. Serve this directory with a local web server for offline-cache testing. Opening `index.html` directly runs the game without a service worker.

After changes, run `node pack.cjs` to refresh the offline file list and version in `sw.js`. To create a standalone file too, use `node pack.cjs ../Little-Explorer.html`. GitHub Pages serves the root of the main branch.

The [artwork notes](ARTWORK.md) list the built-in OpenAI image generation prompts. Additional illustrations use original SVG drawings and game characters. English narration was generated with OpenAI Sound. Lilita One and Nunito are bundled locally with their SIL Open Font License files in the assets directory.
