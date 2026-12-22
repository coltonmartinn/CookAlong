# Talk to the Chef

CookAlong's optional Chef combines a user question with fresh kitchen context.
It is an on-demand request, not continuous video sent to a cloud model.

## Phone experience

1. Open `http://<Pi-address>:8095/chef/`.
2. Choose **Talk to the chef** and scan the QR code from a phone on the same
   trusted network. You can also open `/chef-phone.html` directly.
3. Ask a question by typing, browser voice input when available, or keyboard
   dictation. The page includes Siri Shortcut instructions for local HTTP use.
4. The phone displays the returned answer and requests browser speech synthesis.
   Voice availability and playback behavior depend on the browser and device.

The large desktop button opens this phone pairing flow and reports when the
phone link is ready. Direct desktop voice capture is not implemented in that
page.

## Two context routes

| Route | Context supplied | Good demo question |
| --- | --- | --- |
| Phone `/api/chef/studio/ask` | Fresh RGB image when healthy; thermal summary; open-kitchen context; recent conversation | “What is visible on the stove right now?” |
| Cook Mode `/api/chef/ask` | Recipe excerpts, active/current/next step, stage, reliable ETA when available, fresh image and heat summary | “What should I do next in this recipe?” |

The phone's studio route does not receive the current guided recipe's steps or
ETA. Do not present a phone answer as if it had those fields. Recipe retrieval,
local command handling, and cloud responses are separate capabilities.

The app reports whether a response used an image, answered from text context,
or fell back to local guidance. A local fallback is not evidence of a successful
Gemini vision call. Cloud failures have separate configuration, credentials,
billing/access, quota, and connection messages.

## Configuration and data

Copy `.chef.env.example` to ignored `.chef.env`, choose a provider, and select a
currently available model:

```dotenv
# Gemini Developer API: AI Studio key and available project/model quota.
COOKALONG_CHEF_PROVIDER=developer
GEMINI_API_KEY=your-private-key
COOKALONG_CHEF_MODEL=gemini-3.5-flash-lite
```

Eligible Developer API projects/models can use limited free quota without
enabling Cloud Billing. Eligibility, model availability, and limits can change;
this setting is not a guarantee of free usage. Review [Google's current
pricing](https://ai.google.dev/gemini-api/docs/pricing) and your project's tier.
Free-tier terms can permit prompts and responses to be used for product
improvement; review the provider terms before sending private kitchen imagery.

For Vertex AI, set `COOKALONG_CHEF_PROVIDER=vertex`, `GOOGLE_CLOUD_PROJECT`,
`GOOGLE_CLOUD_LOCATION`, and your model. Use Application Default Credentials or
`GOOGLE_APPLICATION_CREDENTIALS` pointing to a private credential file. Vertex
requires project billing. Configurations without an explicit provider retain
the existing Vertex behavior; providers are never switched silently on failure.

Keep the key server-side, restrict it to the Generative Language API, and run
`./scripts/activate_chef.sh` after configuration. The activation script checks
that the chosen provider has the necessary setting and restarts CookAlong.
It does not enable billing or guarantee model access. Never commit credentials
or copy the key into browser JavaScript. See the operating guide for the
existing setup workflow.

A configured cloud request sends the question, relevant text context, recent
conversation, and an RGB frame when available to Google Gemini through the
selected API. It may incur provider charges according to the project's tier.
Local sensors, recording, and analysis work
without it. Review the camera view before demonstrating the feature publicly.

## Demonstration plan

Show the phone page and the same real stove view. Ask a concrete question, retain
the actual answer and its image-use note, and disclose whether the question was
typed, dictated, or spoken through browser recognition. If audio is not recorded,
use the real transcript as captions and describe it as a text interaction.

One still image cannot establish sustained bubbling or food doneness. A useful
answer can acknowledge glare, a lid, or uncertainty. Keep that uncertainty in
the final edit. Do not replace a failed or unexpected answer with an invented
response.
