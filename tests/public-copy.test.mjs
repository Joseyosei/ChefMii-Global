import { readFileSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'

const source = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const EXPECTED_LABELS = {
  'src/app/page.tsx': /prototype for private dining/i,
  'src/app/about/page.tsx': /does not provide escrow services/i,
  'src/app/terms/page.tsx': /does not provide escrow services/i,
  'src/app/press/page.tsx': /when they can be verified/i,
  'src/app/find-chefs/page.tsx': /Sample profiles are marked/i,
  'src/components/home/featured-chefs.tsx': /example profiles, ratings and prices/i,
  'src/app/book/[chefId]/page.tsx': /Do not proceed with payment for a sample profile/i,
  'src/app/chefs/[id]/page.tsx': /Sample Chef Profile/i,
  'src/app/reviews/page.tsx': /saved locally/i,
  'src/app/contact/page.tsx': /No message or email was sent/i,
  'src/app/api/chat/route.ts': /not an escrow provider/i,
  'src/app/layout.tsx': /platform prototype/i,
  'public/manifest.json': /prototype/i,
}
for (const [file, expected] of Object.entries(EXPECTED_LABELS)) {
  test(file + ' discloses preview or payment limits', () => {
    const text = source(file)
    assert.match(text, expected)
    assert.doesNotMatch(text, /100%\s+(?:Stripe\s+)?Escrow|5,000\+|99\.4%|3,420\+|Financial Times|Forbes Luxury|TechCrunch|300%/)
  })
}
