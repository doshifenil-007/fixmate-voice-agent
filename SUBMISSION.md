# Comsync submission — Option 1: Voice agent

> PERSONALIZE THIS BEFORE SUBMITTING. This is an editable draft, not evidence that you conducted a user test.

**Project:** FixMate — Voice-first hostel maintenance assistant

**Who it is for / why:** I chose hostel residents because a maintenance problem is often easier to describe verbally than through a form. FixMate asks only the missing information and turns the conversation into a confirmed ticket that the resident can send to the warden.

**What broke / mitigation:** [After running the demo, write what actually happened, exactly what you changed and whether it helped.] Known limitations: recognition depends on browser and language support; noisy rooms or mixed-language input may be misheard. I used one-turn-at-a-time speech, a typed fallback, review/correction and explicit confirmation. Browser storage failure has an export fallback. Unit tests cover dialogue flow, corrections, cancellation and repeated confirmation; these do not prove microphone performance.

**Real-person trial:** [Ask a hostel roommate or friend to use it. Note date, test task, whether a correct ticket was produced, exact observed confusion/failure, their feedback in their own words, and any change afterward. Do not invent results.]

**One more week:** I would first test with more residents and wardens, then build an authenticated shared ticket backend, assignment and status flow, and collect privacy-aware reliability metrics.

**Tools:** ChatGPT (planning, coding, tests and documentation), Node.js test runner, plain HTML/CSS/JavaScript modules, Web Speech API, localStorage, Clipboard / Web Share APIs. [Add tools you actually use.] No LLM is used for dialogue decisions.

## Suggested 3–4 minute video
- 0:00–0:25: Introduce a concrete problem and the person using it (consent required).
- 0:25–1:45: Show a real spoken dialogue and how the agent asks for missing info.
- 1:45–2:30: Show correction, explicit confirmation, ticket and sharing/export.
- 2:30–3:15: Have tester describe actual feedback; show any encountered failure/fallback if applicable.
- 3:15–3:45: Explain trade-offs (no server, narrow rules, turn-by-turn speech).

## Form answer (fill in verified links)
Option 1: Voice agent

Project: FixMate — Voice-first hostel maintenance assistant
Live HTTPS demo: [paste accessible URL]
Code, prompts, configurations, tests and note: [paste GitHub public repository URL]
Video: [paste unlisted, viewable link; keep under five minutes]

## Final checklist
- [ ] I understood every module and can explain the state machine.
- [ ] I tested voice recognition and synthesis on the deployed URL.
- [ ] At least one other real person successfully tried it (record actual outcome, even if imperfect).
- [ ] I replaced placeholders with my own words and actual testing results.
- [ ] Code is reachable by reviewers; no secrets or personal data committed.
- [ ] Live/demo video and repo links open for an unauthenticated reviewer.
- [ ] Time spent is tracked honestly; no production-perfect claims.
