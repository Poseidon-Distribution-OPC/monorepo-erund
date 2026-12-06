# Rundzee onboarding campaigns

Rule: the US and Philippine campaigns are separate and must match their own country.
- People in photos: US campaigns show Americans in Kent / Tukwila-area settings (no Seattle landmarks). PH campaigns show Filipinos in Davao, Manila or Cebu settings.
- Backgrounds and locations, currency ($ / ₱), language (US English / PH English, Tagalog, Bisaya), cities, food items, payouts.

| Audience | Script | Files |
|---|---|---|
| Food & shop merchants | `node build.js` | `email-{usa,ph}-{food,shop}[-tl/-ceb].html` |
| Riders & service providers | `node build-partners.js` | `email-{usa,ph}-{rider,provider}[-tl/-ceb].html` |

| Photo | Country / setting |
|---|---|
| people-usa-food.jpg | US: Seattle café |
| people-usa-shop.jpg | US: Pacific Northwest boutique |
| people-usa-rider.jpg | US: Seattle porch, Space Needle |
| people-usa-provider.jpg | US: Seattle home, Space Needle |
| people-ph-food.jpg | PH: Cebu seaside food stall, Filipino family |
| people-ph-shop.jpg | PH: Davao gift shop, Filipina owner |
| people-ph-rider.jpg | PH: Davao street, Filipino motorcycle rider |
| people-ph-provider.jpg | PH: Cebu home, Filipino technician and family |
