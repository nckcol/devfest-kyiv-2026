<a href="./slides/devfest-kyiv-2026.pdf"><img src="./assets/cover.png" alt="Removing legacy costs almost nothing. What costs the most is a lack of ambition. Nikita Popov, Solidgate, DevFest GDG Kyiv, 12 December 2026"></a>

# Прибрати легасі майже нічого не коштує. Найдорожче обходиться брак амбіцій.

**Removing legacy costs almost nothing. What costs the most is a lack of ambition.**

My talk at [DevFest GDG Kyiv 2026](https://gdg.community.dev/events/details/google-gdg-kyiv-presents-devfest-gdg-kyiv-2026/) on 12 December 2026, about running large code migrations with AI agents, and about why they still get stuck. The talk was in Ukrainian; the slides are in English.

<p>
  <a href="./slides/devfest-kyiv-2026.pdf"><b>Slides (PDF)</b></a> ·
  <a href="https://nckcol.github.io/devfest-kyiv-2026/slides/"><b>Slides (HTML, animated)</b></a> ·
  <a href="#further-reading"><b>Further reading</b></a>
</p>

## About the talk

Великі міграції з AI-агентами подешевшали в рази. У Solidgate це не виняток, а нова реальність: за місяць написати 190 нових ендпоінтів бекофісу, не відволікаючись від продуктових задач; за два дні закрити міграцію з yup на zod, яка чекала місяцями; за день пройти шлях від ідеї замінити ESLint на Oxlint до релізу. Розповім, як великі зміни кодової бази стали для нас щомісячною рутиною і що насправді заважає компаніям втілювати такі зміни в життя.

- Як ми організовуємо роботу агентів: від простого гайду до скілів, плагінів і агента, що працює у фоні та приносить готові мердж-реквести.
- Як переконатися, що агент нічого не зламав у сотнях файлів: тести й перевірка типів відсіюють помилки, а людина на ревʼю думає про логіку, а не про стиль коду.
- Чому міграції застрягають на останніх 15% і чому сьогодні змінам заважає не їхня ціна, а брак амбіцій.

## The model: a box with a demon

In 1867 Maxwell imagined a demon at a door between two halves of a box. It lets only fast molecules through, so heat flows back from cold to hot, seemingly for free. Agents behave like those molecules: fast, plentiful and a bit random. A migration finishes in finite time only when all three parts of the box are in place.

<p align="center"><img src="./assets/box.gif" width="720" alt="Animation: molecules bounce in the left half of a box; a demon at the door lets them through one by one, and they turn into finished squares on the right while a red heat bar fills"></p>

| | | |
|---|---|---|
| **Wall** | intention | where everything must end up |
| **Demon** | taste | what may pass: tests, types, review |
| **Heat** | ambition | so that anything moves at all |

**Stuck? Name what's missing.** It moves but wins nothing → the wall. Bad things pass, or the queue grows → the demon. Nothing moves → heat.

## Inside the slides

<a href="./slides/devfest-kyiv-2026.pdf"><img src="./assets/preview.png" alt="Six slides: yup to zod, Maxwell's demon, wall demon heat, sometimes you need to move the wall, taste comes from people who have it, stuck? name what's missing"></a>

The six animations from the slides are in [`animations/`](./animations/) as GIF and MP4.

## Further reading

### The idea behind the box

- [Maxwell's demon](https://en.wikipedia.org/wiki/Maxwell%27s_demon), Wikipedia: the thought experiment; the demon sorts, it adds no motion.
- [Ratchet and Pawl](https://www.feynmanlectures.caltech.edu/I_46.html), The Feynman Lectures on Physics, Vol. I, ch. 46: why a judge as hot as the agents gives no net progress.
- Andrej Karpathy, [Verifiability](https://karpathy.bearblog.dev/verifiability/) (2025).
- Jason Wei, [Asymmetry of verification and verifier's law](https://www.jasonwei.net/blog/asymmetry-of-verification-and-verifiers-law) (2025).
- Sun Jiaqing, [Harness Engineering and Entropy: The Battle for Order in the Age of AI Agents](https://builder.aws.com/content/3ATEnKjKyIi3FW066ud3jxwLCLk/harness-engineering-and-entropy-the-battle-for-order-in-the-age-of-ai-agents), AWS Builder Center (2026).
- [ClarifyGPT](https://arxiv.org/abs/2310.10996) (FSE 2024): disagreement between samples shows a missing requirement.

### Migrations at scale

- Google, [How is Google using AI for internal code migrations?](https://arxiv.org/abs/2501.06972) (2025).
- Google, [Migrating Code At Scale With LLMs At Google](https://arxiv.org/abs/2504.09691) (FSE 2025).
- Bun, [Rewriting Bun in Rust](https://bun.com/blog/bun-in-rust) (2026): Zig → Rust in 11 days, with the test suite as the judge.
- Anthropic, [Building a C compiler with parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler) (2026): GCC as the reference judge.
- TypeScript compiler ported to Rust with agents: Cloudflare's [tsrs](https://blog.cloudflare.com/typescript-rust-port/) and Theo Browne's [ts-rust](https://github.com/pingdotgg/ts-rust), both ports of Microsoft's Go compiler (TypeScript 7).
- AWS, [Amazon Q Developer: Java upgrades across ~30,000 applications](https://aws.amazon.com/blogs/devops/amazon-q-developer-just-reached-a-260-million-dollar-milestone) (2024).
- Ladybird, [Adopting Rust](https://ladybird.org/posts/adopting-rust/) (2026): byte-for-byte parity as the judge.

## About this repository

- `slides/src/`: the slide sources (one HTML file per slide, shared `deck.css`, order in `deck.json`).
- `slides/build.mjs`: builds `slides/index.html` from the sources: `node slides/build.mjs`.
- `slides/devfest-kyiv-2026.pdf`: printed from `slides/index.html` with headless Chrome.
- `assets/`: images for this README.

To view the HTML slides locally, clone the repo and open `slides/index.html` (fonts load from Google Fonts). Arrow keys or a click move between slides.

## Contacts

Nikita Popov · [nckcol.mssg.me](https://nckcol.mssg.me/)
