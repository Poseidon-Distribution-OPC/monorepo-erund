# Rundzee onboarding campaigns

Rule: the US and Philippine campaigns are separate and must match their own country.
- Photos: Al's rule is his own photos or the real Rundzee logo only, no AI-made scenes. US emails have no photos until Al sends Kent/Tukwila photos. The 4 PH people photos are AI-made and are waiting on Al's decision.
- Backgrounds and locations, currency ($ / ₱), language (US English / PH English, Tagalog, Bisaya), cities, food items, payouts.

| Audience | Script | Files |
|---|---|---|
| Food & shop merchants | `node build.js` | `email-{usa,ph}-{food,shop}[-tl/-ceb].html` |
| Riders & service providers | `node build-partners.js` | `email-{usa,ph}-{rider,provider}[-tl/-ceb].html` |

| Photo | Country / setting |
|---|---|
| people-ph-food.jpg | PH: Cebu seaside food stall, Filipino family |
| people-ph-shop.jpg | PH: Davao gift shop, Filipina owner |
| people-ph-rider.jpg | PH: Davao street, Filipino motorcycle rider |
| people-ph-provider.jpg | PH: Cebu home, Filipino technician and family |
