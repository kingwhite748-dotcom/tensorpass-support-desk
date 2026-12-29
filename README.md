# Support Desk for AI Connect

An independent Support Specialist portfolio demo. Review illustrative customer reports, work through triage steps, copy suggested replies and mark cases reviewed. An optional AI assistant uses the TensorPass AI Connect React SDK.

## Run locally

Use Node.js 26 and npm. The demo uses React and Webpack for a lightweight build.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Case interactions work without an AI Connect site key. Cases are fictional and review state resets on refresh. Restart `npm run dev` after editing source files to rebuild.

## Enable AI Connect

Open **AI assistant** to use the SDK chat. Without a site key, connect an AI Wallet account or sign in with OpenRouter. OpenRouter may require credits. TensorPass free answers require a site key. See the [web accounts guide](https://tensorpass.app/docs/providers/web-accounts).

If you later obtain a site key, set `NEXT_PUBLIC_TENSORPASS_SITE_KEY` in `.env.local` and rebuild. Never commit local environment files. See the [site key guide](https://tensorpass.app/docs/quickstart/site-key).

## Verification

```sh
npm run build
```

The sample replies are static examples, and the AI assistant is a separate integration. The demo does not access real customer tickets or send replies.

## Vercel deployment

Import this folder as a separate project on Vercel. `vercel.json` configures the static build and output directory. Vercel supplies a `vercel.app` address. Create a TensorPass site key for that exact hostname, add `NEXT_PUBLIC_TENSORPASS_SITE_KEY` to the Vercel project environment, and redeploy. TensorPass documents that shared hosting domains work for AI Connect, although they are excluded from Explore listings. Free AI answers are subject to TensorPass availability and limits.

The offline support guide is rule-based and works without an account. The optional live AI Connect chat requires an available provider or site key.
