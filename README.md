# ORVENE Eyewear

ORVENE Eyewear is an interactive eyewear storefront demo built with Next.js. Visitors can explore glasses collections, view frames in a 3D optical studio, and try a shopping flow from product search to a demo order confirmation.

## What you can try

- Explore the interactive 3D Optical Studio and campaign showcases.
- Browse collections, search for frames, and open product details.
- Add frames to the shopping bag, change quantities, and try demo checkout.

Checkout generates a sample order reference in the browser. Payment processing and order fulfillment would require a separate integration.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Local storefront smoke check

After [Getting Started](#getting-started), use a fresh browser tab and sample data.

1. Open the home page and check that the campaign content and navigation render without an error overlay.
2. Browse a collection. Copy a visible frame name into search and open the matching result. Check that the product name matches.
3. Use browser Back to return to the catalog, then use site navigation to reach the home page. Repeat at mobile width and check that the menu closes after selection.

Report the route, browser, viewport and first unexpected result. No payment details are needed.

## First contribution

Read the [contribution guide](CONTRIBUTING.md) and start with [this documentation issue](https://github.com/Chetan-Biranje/orvene-eyewear/issues/1). See [LICENSE](LICENSE) for Apache 2.0 and [NOTICE](NOTICE) for attribution.

## AI assistance

AI tools may assist with work in this repository. Contributors should review and verify AI-assisted changes before submitting them.
