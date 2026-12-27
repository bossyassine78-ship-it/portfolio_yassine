# portfolio_yassine

**Yassine | Application Security Research & Systems Programming**

A no-build technical portfolio collecting independent application-security investigations, reproducible labs, and C projects.

**Website:** https://bossyassine78-ship-it.github.io/portfolio_yassine/

## Research

Eight original investigations, presented as anonymized case studies under [Investigations](research/index.html):

- Identity lifecycle / email change
- Identity provider routing / OIDC
- GraphQL aliases and rate-limiting hypotheses
- OAuth redirect chaining
- Checkout price integrity
- HTML injection in registration flows
- Clickjacking / UI redressing
- Authentication callback open redirect (independently reproduced; resolved)

Each case documents the hypothesis, trust boundary, technical request or flow, available evidence, reviewer outcome, and limits. **Examples are clearly marked synthetic reconstructions**, not verbatim captures of real applications. Not every hypothesis was accepted or demonstrated exploitable impact.

## Engineering projects

- **[TerraMesh](https://github.com/bossyassine78-ship-it/TerraMesh-A-3D-Terrain-Renderer-written-in-C):** a C wireframe terrain renderer with interactive rotation, height-based colours and offline image export. [View the rendered terrain](https://github.com/bossyassine78-ship-it/TerraMesh-A-3D-Terrain-Renderer-written-in-C/blob/main/docs/terrain.png).
- **Authorization Boundary Lab:** a localhost-only Python HTTP API with deliberately vulnerable and fixed modes. Explores BOLA, broken function-level authorization, and account deletion state. Source and automated tests under [`labs/authz-lab`](labs/authz-lab/).
- **Session Lifecycle Demo:** interactive client-side state-machine exercise.
- **[libft](https://github.com/bossyassine78-ship-it/libft):** C memory/string/list implementation.
- **[printf_checker](https://github.com/bossyassine78-ship-it/printf_checker):** test utility for C `printf` implementations.
- **[ft_printf](https://github.com/bossyassine78-ship-it/ft_printf):** variadic formatting in C, including integer, hexadecimal and pointer conversions.
- **[get_next_line](https://github.com/bossyassine78-ship-it/Get_next_line):** buffered line reader with persistent state between calls.
- **[push_swap](https://github.com/bossyassine78-ship-it/push_swap):** two-stack sorting with rank-based strategies and an operation benchmark.

## Run locally

From the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000. To run the test suite:

```bash
cd labs/authz-lab
python3 -m unittest -v test_lab.py
```

## Responsible disclosure

Production targets, report IDs, private cookies or credentials, and raw traffic from confidential submissions are not included. Anonymization reduces identifying details but does not guarantee that a distinctive case cannot be recognized. Publication should respect the applicable programs' disclosure rules.

## Source layout

The landing page leads with security research. Its contour illustration and interactive wireframe share the same 65 × 65 height grid as the C TerraMesh demo. The browser preview uses Canvas 2D and a keyboard-accessible rotation slider. With JavaScript disabled, the project shows a static render.

The shared navigation and footer use `assets/site.css` and `assets/navigation.js`. Homepage styles and rendering live in `assets/home.css` and `assets/terrain.js`.

`index.html` homepage · `research/` investigations and technical reports · `labs/` runnable exercises · `assets/` visual style and JavaScript.


## Contact & services

The public site includes `notes.html`, `services.html` and `contact.html` with the editorial design. The contact form is plain HTML, posting to FormSubmit. FormSubmit requires a **one-time destination-email confirmation** after the first submission before email notifications start. The target address is present in the public HTML source. It can later be replaced with FormSubmit's random alias to avoid exposing the email in markup. Keep CAPTCHA on to reduce bot spam.

Do **not** commit private bounty report exports, screenshots, attachments, credentials, session tokens, or original program-specific evidence to this public repository. Deleting files from the branch does not erase old Git history; any past exposure requires a separate history-remediation assessment.
