# Official Passport & ID Photo Specifications Dataset (`specs.json`)

Structured JSON dataset of official government passport and ID photo dimensions, chin-to-crown head height bounds, background color rules, online digital pixel limits, and 300 DPI print pixel equivalents across **17 jurisdictions** (14 print/digital photo specs + 3 mandatory live-capture jurisdictions).

Every entry was verified directly against the issuing government authority's primary guidance (last audited: `2026-10-29`) and powers the interactive reference table at **[cutout.free/passport-photo-sizes](https://cutout.free/passport-photo-sizes)** and free browser framing tool at **[cutout.free/id-photo](https://cutout.free/id-photo)** (maintained by [ClapClip](https://www.clapclip.net)).

## Quick Reference Table

| Country & Document | Print Size (W × H) | Pixels at 300 DPI | Head Height | Official Background Rule | Primary Government Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Australia** (Passport) | 35–40 × 45–50 mm | 413–472 × 531–591 px | 32–36 mm | Plain white or light grey, contrasting with the face | [Official source](https://www.passports.gov.au/help/passport-photos) |
| **Canada** (Passport) | 50 × 70 mm | 591 × 827 px | 31–36 mm | Plain white or light-coloured | [Official source](https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html) |
| **France** (Passport and ID card) | 35 × 45 mm | 413 × 531 px | 32–36 mm | Plain and light, such as light blue or light grey. White is not allowed | [Official source](https://www.service-public.gouv.fr/particuliers/vosdroits/F10619) |
| **Hong Kong SAR** (Passport) | 40 × 50 mm | 472 × 591 px | 32–36 mm | Plain white | [Official source](https://www.immd.gov.hk/eng/residents/immigration/traveldoc/photorequirements.html) |
| **India** (Passport (paper photo for DPC, SPC and CSC counters)) | 35 × 45 mm (stated as 4.5 cm high × 3.5 cm wide) | 413 × 531 px | Face fills 80–85% of the photo | Plain white | [Official source](https://mportal.passportindia.gov.in/pdf/ApplicationformInstructionBooklet-V3.0.pdf) |
| **Ireland** (Passport) | Minimum 35 × 45 mm, maximum 38 × 50 mm | 413 × 531 px (min. size) | Not specified in the cited source | Plain light grey, white or cream | [Official source](https://www.ireland.ie/en/dfa/passports/photo-guidelines/) |
| **Japan** (Passport) | 35 × 45 mm | 413 × 531 px | 34 mm ± 2 mm | Plain; white is recommended. Pale blue is also accepted; no gradients | [Official source](https://www.mofa.go.jp/mofaj/toko/passport/ic_photo.html) |
| **Netherlands** (Passport and ID card) | 35 × 45 mm | 413 × 531 px | 26–30 mm (age 11 and over) | Plain light grey, light blue or white, one even colour | [Official source](https://www.netherlandsworldwide.nl/passport-id-card/photo-requirements) |
| **New Zealand** (Passport) | No mm size; a 3:4 colour photo | — | Not specified in the cited source | Plain, light-coloured, contrasting with the face | [Official source](https://www.passports.govt.nz/passport-photos/) |
| **Singapore** (Passport) | 35 × 45 mm | 413 × 531 px | 25–35 mm | Plain white; light grey if your hair is white | [Official source](https://www.ica.gov.sg/photo-guidelines) |
| **South Korea** (Passport) | 35 × 45 mm | 413 × 531 px | 32–36 mm | Uniform white | [Official source](https://www.passport.go.kr/home/kor/contents.do?menuPos=32) |
| **Taiwan** (Passport) | 35 × 45 mm | 413 × 531 px | 32–36 mm | White | [Official source](https://www.boca.gov.tw/cp-16-4123-c2932-1.html) |
| **United Kingdom** (Passport) | 35 × 45 mm | 413 × 531 px | 29–34 mm (printed photos) | Printed: plain cream or light grey. Digital: plain, light-coloured | [Official source](https://www.gov.uk/photos-for-passports/photo-requirements) |
| **United States** (Passport) | 2 × 2 in (51 × 51 mm) | 600 × 600 px | 25–35 mm (1 to 1 3/8 in) | Plain white or off-white | [Official source](https://travel.state.gov/en/passports/apply/help/photos.html) |

### Jurisdictions Where Paper/Uploaded Photos Are Taken On Site
- **Germany**: Paper photos are no longer accepted for passport and ID card applications made in Germany (since 1 May 2025). Applications made abroad still accept a paper photo 35 mm wide and 45 mm high, without a border. ([Source](https://www.personalausweisportal.de/SharedDocs/faqs/Webs/PA/DE/Haeufige-Fragen/2_biometrie_faq/biometrie-liste.html))
- **Malaysia**: The passport photo is taken at the passport office with a live facial capture device. ([Source](https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/))
- **Brazil**: The Federal Police collects the facial photograph with your fingerprints at the appointment. ([Source](https://www.gov.br/pf/pt-br/assuntos/passaporte))

## Important Compliance Notes

- **Unedited Photo Rules**: Several authorities (including the United States, United Kingdom, Canada, Australia, Singapore, and South Korea) explicitly state that digitally altered or background-erased photos may be rejected for official passport applications. Always check the `unedited` field and primary government URL before editing an official travel document photo.
- **Background Color Exceptions**: France prohibits pure white backgrounds (requiring light blue or light grey), whereas the US, India, Hong Kong SAR, Singapore, South Korea, and Taiwan require plain white/off-white.

## Interactive Tools (Free, No Sign-Up, No Watermark)

- **Country Dimensions & Rules Reference**: [https://cutout.free/passport-photo-sizes](https://cutout.free/passport-photo-sizes)
- **ID Photo Background & Framing Studio**: [https://cutout.free/id-photo](https://cutout.free/id-photo)
- **4096 px Transparent PNG Background Remover**: [https://cutout.free](https://cutout.free)
- **Batch Local GPU Processing for Windows 10/11**: [ClapClip AI](https://www.clapclip.net/download)

## License

MIT — see [LICENSE](./LICENSE). Contributions with direct government/consular URLs are welcome via Pull Request.
