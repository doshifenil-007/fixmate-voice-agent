# FixMate — Voice-first hostel maintenance assistant

**Option 1: Voice agent** | Comsync Forward Deployed Engineering Intern task

FixMate helps residents turn a spoken description of a hostel problem into a maintenance ticket. A resident can speak naturally, respond to follow-up questions, review a spoken summary, correct fields and confirm the request. The ticket can be copied, downloaded or shared with a warden; nothing is sent by the app automatically.

## Run it (no API keys or paid services)

Requirements: Node.js 18+ for tests, Python 3 for local serving, Chrome desktop recommended for the voice demo, an internet connection if the browser uses its network speech recognition service.

```sh
npm test
npm start
```

Open **http://localhost:8000**. Allow microphone permission when asked. Click the microphone once per turn; wait for the assistant's spoken response before starting the next turn. The browser may use a network speech service. If voice recognition is unavailable, type instead. Use HTTPS for a remotely hosted demo.

### Suggested live walkthrough (not a recording of an actual user)

1. Say: "The fan in room 302 isn't working."
2. Agent infers Room 302 and asks when maintenance can access it.
3. Say: "After 4 PM."
4. Review the spoken and visible summary.
5. Say: "Change location", then "Room 303."
6. Say: "Confirm."
7. See ticket ID, category, priority and access availability; copy the request into a message or download it.
8. Refresh: the ticket persists in this browser. Export or delete it.
9. Test microphone denial and type fallback.

Other cases: "The tap is leaking" (asks location), "WiFi" (asks detail), "No water in the bathroom" (high priority), "Sparks from the socket" (urgent warning; contact staff directly).

## Architecture

```text
SpeechRecognition (browser) -> final transcript
    -> advance(state, transcript, locale)
    -> deterministic extraction / category and priority rules
    -> updated draft + spoken prompt
    -> explicit confirmation -> ticket ID + localStorage
    -> copy / native share / TXT download / JSON export

SpeechSynthesis speaks the response. Typed input uses the same state machine.
```

**No LLM or backend**: deterministic dialogue is an intentional reliability and time-budget trade-off. Prompts live in `LOCALES` in `dist/agent.mjs`. The browser speech systems perform recognition and synthesis; we do not control their internal models. A narrow state machine prevents speculative fields and accidental duplicate confirmations.

| File | Purpose |
|---|---|
| dist/index.html | Accessible responsive interface |
| dist/style.css | Visual styling |
| dist/app.mjs | Browser voice lifecycle, UI, storage and export |
| dist/agent.mjs | Pure dialogue engine, prompts, classification and formatting |
| tests/agent.test.mjs | Node built-in unit tests |
| SUBMISSION.md | Short note template, honest limits and submission checklist |

## State machine
Issue -> optional detail -> location (unless room extracted) -> access -> confirm -> done.
At confirm, say “change issue”, “change location”, “change access” or use the edit buttons. Edits return to confirmation. Cancel discards the current draft. Confirm accepts a narrow set of phrases. Confirmation is idempotent within the current conversation; the app does not claim global deduplication.

## Language and browser caveats

English (India), Hindi and Gujarati selectable speech locales and localized prompts. Hindi and Gujarati are experimental: only text-driven examples and numeral extraction were unit-tested, not microphone recognition by real users. English is recommended for the first live demo. Code switching, room numbers spoken as words, speech in noisy rooms, recognition errors and unavailable device voices may fail. Users can correct via the UI or type. A browser might send microphone audio to a platform speech service; audio is not proactively recorded or uploaded by FixMate itself. Avoid personal, identifying or sensitive data during a public demo.

## Security and privacy

This is a public, static prototype with no login, server, or access control. Tickets are stored as readable data in the current browser profile's local storage; anyone using that same browser profile can view them. Use fictional demo details, and use **Clear saved requests** or the browser's site-data controls to remove them. The app does not send tickets to a FixMate server. Browser speech recognition may send microphone audio to the browser provider, depending on browser settings. The page restricts loaded scripts and resources with a Content Security Policy, but this does not make the browser, device, accounts, or speech provider risk-free.

## What is and is not delivered

- Structured reporting, corrections, explicit confirmation, generated IDs, local persistence, copy/share/download, JSON export and deletion.
- Rule-based routing suggestions, not reliable hazard assessment. Not emergency dispatch.
- No warden integration, login, multi-device sync, real-time full-duplex audio, payments, LLM, phone number or external service API.
- Browser storage can be cleared or blocked. Download the ticket if needed.
- Browser and actual mic testing must be performed by the applicant (and at least one other person). Automated test results are not a human usability study.

## Deploy your own public demo

Create a GitHub repo named fixmate, upload the extracted files (including dist/), then use any static hosting provider with HTTPS. For GitHub Pages, use the workflow in .github/workflows/pages.yml and select GitHub Actions under Settings > Pages > Source. Wait for GitHub Actions deployment and open the published URL in an incognito window.

Alternative: deploy the dist directory to any static HTTPS host. The site uses relative paths; no secrets or build step.

## 1,000 users / one more week
Use a shared authenticated maintenance API, durable PostgreSQL ticket records, staff dashboard and assignment, server-side validation and idempotency keys, event log with structured metrics (completion, turn errors, p95 latency), rate limits and privacy retention. Run opt-in usability tests with residents and wardens before adding full-duplex audio or LLM parsing. Keep a confirmation boundary before creating tickets.
