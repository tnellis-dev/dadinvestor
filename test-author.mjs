import { createClient } from '@sanity/client';

const client = createClient({
  projectId: 'ig18nrb8',
  dataset: 'production',
  apiVersion: '2026-03-01',
  useCdn: false,
});

const result = await client.fetch(`
  *[_type == "article" && title == "Improve Every Aspect of Your Budget (4-Step Checklist)"][0] {
    title,
    authorProfile,
    "authorProfileId": authorProfile._ref,
    "resolvedAuthor": authorProfile-> {
      name,
      bio,
      "slug": slug.current
    }
  }
`);

console.log(JSON.stringify(result, null, 2));