/* ==========================================================================
   Birds of Telangana — Shared Data & Interactive Field-Guide Scripts
   Pure vanilla ES6+, zero dependencies, relative paths only.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_SIGHTED = "bot_sighted_species_v1";
  const STORAGE_BEST_QUIZ = "bot_quiz_best_v1";

  const HABITATS = {
    all: "All Habitats",
    wetlands: "Wetlands & Lakes",
    woodland: "Woodland & Scrub",
    urban: "Urban & Gardens",
    grasslands: "Grasslands & Hills",
  };

  /* 12 documented Telangana species.
     Plates 01-06 feature generated documentary wildlife photographs in assets/images/.
     Plates 07-12 feature bespoke multi-tone ornithological line-and-wash SVG plates. */
  const SPECIES = [
    {
      id: "indian-roller",
      plate: "01",
      name: "Indian Roller",
      telugu: "పాలపిట్ట",
      translit: "Pala Pitta",
      scientific: "Coracias benghalensis",
      family: "Coraciidae",
      habitat: "grasslands",
      habitatLabel: "Grasslands & Hills",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 33,
      wingspanCm: "65–74 cm",
      stateBird: true,
      image: "assets/images/indian-roller.jpg",
      imageType: "photo",
      summary:
        "State bird of Telangana; sits motionless on roadside twigs and wires before revealing electric blue wings in acrobatic flight.",
      hotspots: "Ameenpur fringe, Ananthagiri Hills, Pocharam bund, open farmland across Warangal and Nalgonda",
      voice: "Harsh, grating 'rak-rak' calls during swooping display flights, especially in late winter and spring.",
      fieldMarks: [
        "Rufous-brown nape and breast contrasted with a pale lilac-streaked throat.",
        "Vivid turquoise-blue crown stripe and broad cobalt-blue wing bands.",
        "Perches upright on bare acacia branches, electric wires, and granite outcrops."
      ],
      /* 0 = scarce/absent, 1 = present, 2 = peak sighting */
      months: [2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2],
      quizHint: "Known locally as Pala Pitta, this bird flashes electric blue wings during swooping courtship rolls.",
    },
    {
      id: "painted-stork",
      plate: "02",
      name: "Painted Stork",
      telugu: "రంగుల కొంగ",
      translit: "Rangula Konga",
      scientific: "Mycteria leucocephala",
      family: "Ciconiidae",
      habitat: "wetlands",
      habitatLabel: "Wetlands & Lakes",
      residency: "Resident",
      status: "Near Threatened",
      sizeCm: 98,
      wingspanCm: "150–160 cm",
      image: "assets/images/painted-stork.jpg",
      imageType: "photo",
      summary:
        "Tall wading stork with rose-pink wing plumes and a golden downward-curved bill, sweeping shallow lake water for fish.",
      hotspots: "Ameenpur Lake, Manjeera Wildlife Sanctuary, Hussain Sagar edges, Osman Sagar backwaters",
      voice: "Mostly silent away from nesting colonies; produces soft bill-clattering and guttural grunts at roost trees.",
      fieldMarks: [
        "Heavy yellow-orange bill slightly decurved near the tip and bare orange-red face.",
        "Crisp black-and-white barred upperwing coverts with rosy pink tertial feathers.",
        "Often stands on one leg along reed beds or nests communally in lakeside tamarind trees."
      ],
      months: [2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 2],
      quizHint: "Look for a large white wader with black wing bars, rosy-pink lower back feathers, and a curved golden bill.",
    },
    {
      id: "paradise-flycatcher",
      plate: "03",
      name: "Indian Paradise Flycatcher",
      telugu: "తోక పిచ్చుక",
      translit: "Toka Pichuka",
      scientific: "Terpsiphone paradisi",
      family: "Monarchidae",
      habitat: "woodland",
      habitatLabel: "Woodland & Scrub",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 20,
      wingspanCm: "26–30 cm",
      image: "assets/images/paradise-flycatcher.jpg",
      imageType: "photo",
      summary:
        "Graceful woodland hunter; mature males carry twin white tail ribbons nearly twice their body length.",
      hotspots: "KBR National Park, Amrabad Tiger Reserve, Kawal deciduous groves, Ananthagiri forest trails",
      voice: "Sharp nasal 'twee-tsit' contact note and a cheerful cascading warble from shaded understorey branches.",
      fieldMarks: [
        "Glossy blue-black peaked crest and pale slate-blue eye ring.",
        "Adult males occur in bright white (shown here) or warm rufous morphs; females lack long ribbons.",
        "Sallies from shaded twigs to snatch midges and flies above forest streams."
      ],
      months: [2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2],
      quizHint: "A glossy black crest tops twin flowing white tail streamers in the shaded canopy of KBR Park.",
    },
    {
      id: "green-bee-eater",
      plate: "04",
      name: "Asian Green Bee-eater",
      telugu: "పచ్చ రౌతు",
      translit: "Pachha Rauthu",
      scientific: "Merops orientalis",
      family: "Meropidae",
      habitat: "urban",
      habitatLabel: "Urban & Gardens",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 22,
      wingspanCm: "29–31 cm",
      image: "assets/images/green-bee-eater.jpg",
      imageType: "photo",
      summary:
        "Slender emerald hunter perched in lively small groups on fences and scrub twigs, dashing out to catch winged insects.",
      hotspots: "Botanical Garden Kondapur, University of Hyderabad campus, Nehru Park perimeter, rural hedges statewide",
      voice: "Light, bubbling 'trr-trr-trr' trills heard almost continuously as flocks glide over sunny fields.",
      fieldMarks: [
        "Bright leaf-green body with a golden-copper crown and slender black eye mask.",
        "Turquoise throat bordered below by a crisp thin black necklace.",
        "Two central tail feathers extend like fine dark wire pins."
      ],
      months: [2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 2],
      quizHint: "This tiny emerald perch-hunter has a coppery crown, black throat band, and needle-thin central tail pins.",
    },
    {
      id: "spot-billed-pelican",
      plate: "05",
      name: "Spot-billed Pelican",
      telugu: "గూడబాతు",
      translit: "Goodabathu",
      scientific: "Pelecanus philippensis",
      family: "Pelecanidae",
      habitat: "wetlands",
      habitatLabel: "Wetlands & Lakes",
      residency: "Winter Migrant",
      status: "Near Threatened",
      sizeCm: 140,
      wingspanCm: "213–250 cm",
      image: "assets/images/spot-billed-pelican.jpg",
      imageType: "photo",
      summary:
        "Massive yet serene waterbird visiting Telangana's deeper irrigation tanks and sanctuaries in cooperative fishing rafts.",
      hotspots: "Pocharam Lake, Manjeera Sanctuary, Ameenpur Lake, Pakhal Lake in Warangal",
      voice: "Quiet on the water; low croaks and grunts when jostling in winter roosting flocks.",
      fieldMarks: [
        "Pale greyish-white body with brownish-grey upperwings and curly crest feathers.",
        "Large pinkish-ochre bill lined with faint dark spots along the upper ridge.",
        "Floats buoyantly with neck drawn back into a graceful S-curve."
      ],
      months: [2, 2, 1, 0, 0, 0, 0, 0, 1, 2, 2, 2],
      quizHint: "Look for a huge floating waterbird with dark-spotted pinkish bill edges visiting Pocharam and Manjeera.",
    },
    {
      id: "indian-pitta",
      plate: "06",
      name: "Indian Pitta",
      telugu: "నవరంగ",
      translit: "Navaranga",
      scientific: "Pitta brachyura",
      family: "Pittidae",
      habitat: "woodland",
      habitatLabel: "Woodland & Scrub",
      residency: "Winter Migrant",
      status: "Least Concern",
      sizeCm: 19,
      wingspanCm: "34–38 cm",
      image: "assets/images/indian-pitta.jpg",
      imageType: "photo",
      summary:
        "Shy nine-coloured jewel of damp leaf litter, arriving around the monsoon edge and best located by its piercing double whistle.",
      hotspots: "KBR National Park thickets, Mrugavani National Park, Ananthagiri ravines, Eturnagaram Sanctuary",
      voice: "Clear, unmistakable double whistle 'wheeet-tieu' given sharply at dawn and dusk from low perches.",
      fieldMarks: [
        "Emerald back with flashing turquoise shoulder patch and warm buff breast.",
        "Bold black eye mask framed by crisp white eyebrow and throat.",
        "Bright crimson undertail coverts visible when bobbing its short stubby tail."
      ],
      months: [1, 1, 1, 1, 2, 2, 2, 1, 1, 2, 2, 1],
      quizHint: "Called Navaranga for its nine hues, this plump forest-floor bird reveals a crimson belly and turquoise shoulder.",
    },
    {
      id: "indian-peafowl",
      plate: "07",
      name: "Indian Peafowl",
      telugu: "నెమలి",
      translit: "Nemali",
      scientific: "Pavo cristatus",
      family: "Phasianidae",
      habitat: "woodland",
      habitatLabel: "Woodland & Scrub",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 105,
      wingspanCm: "130–160 cm",
      imageType: "sketch",
      sketchKey: "peafowl",
      summary:
        "Unmistakable forest-edge pheasant roaming scrub hills and rural groves; dawn calls echo loudly across dry deciduous valleys.",
      hotspots: "Kawal Tiger Reserve, Mrugavani, Mahavir Harina Vanasthali, campus scrub near Kundapally",
      voice: "Far-carrying, trumpet-like 'may-awe' cry repeated especially at sunrise and before monsoon rain.",
      fieldMarks: [
        "Iridescent cobalt neck and fan-tipped crest plumes in both sexes.",
        "Breeding males grow an elongated uppertail train speckled with emerald eyespots.",
        "Roosts high in tall leafless or banyan branches after dusk."
      ],
      months: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      quizHint: "Its echoing dawn call rings out before rain across dry deciduous hills and scrub groves.",
    },
    {
      id: "black-winged-stilt",
      plate: "08",
      name: "Black-winged Stilt",
      telugu: "నల్ల రెక్కల పిట్ట",
      translit: "Nalla Rekkala Pitta",
      scientific: "Himantopus himantopus",
      family: "Recurvirostridae",
      habitat: "wetlands",
      habitatLabel: "Wetlands & Lakes",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 37,
      wingspanCm: "67–83 cm",
      imageType: "sketch",
      sketchKey: "stilt",
      summary:
        "Crisp black-and-white shorebird stepping delicately through shallow mudflats on remarkably slender rose-pink legs.",
      hotspots: "Ameenpur shallows, Himayat Sagar margins, Pedda Cheruvu, paddy bunds across Karimnagar",
      voice: "Insistent sharp 'kik-kik-kik' alarm calls when intruders walk close to marsh edges.",
      fieldMarks: [
        "Pure white underparts contrasting sharply with jet-black wings and mantle.",
        "Fine needle-straight black bill for picking aquatic larvae at the surface.",
        "Extraordinarily long pink legs trailing well beyond the tail in flight."
      ],
      months: [2, 2, 2, 2, 1, 1, 1, 2, 2, 2, 2, 2],
      quizHint: "A crisp black-and-white wader balancing on impossibly long rose-pink stilt legs.",
    },
    {
      id: "rose-ringed-parakeet",
      plate: "09",
      name: "Rose-ringed Parakeet",
      telugu: "రామ చిలక",
      translit: "Rama Chiluka",
      scientific: "Psittacula krameri",
      family: "Psittaculidae",
      habitat: "urban",
      habitatLabel: "Urban & Gardens",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 40,
      wingspanCm: "42–48 cm",
      imageType: "sketch",
      sketchKey: "parakeet",
      summary:
        "Vibrant leaf-green parakeet travelling in swift screaming flocks between neighbourhood avenues, banyan roosts, and orchards.",
      hotspots: "Public Gardens, Osmania University avenues, schoolyards in Kundapally, rural neem groves",
      voice: "Piercing high-pitched 'kee-ak, kee-ak' shrieks heard overhead at sunrise and sunset.",
      fieldMarks: [
        "Bright lime-to-grass green plumage with a sleek long graduated blue-green tail.",
        "Heavy crimson upper bill; adult males display a narrow black and rose-pink neck ring.",
        "Nests in old tree hollows, stone walls, and quiet masonry cavities."
      ],
      months: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      quizHint: "Commonly seen streaking above banyan trees in noisy green flocks, males wear a narrow rose-pink collar.",
    },
    {
      id: "black-drongo",
      plate: "10",
      name: "Black Drongo",
      telugu: "నల్ల వాలంగి",
      translit: "Nalla Valangi",
      scientific: "Dicrurus macrocercus",
      family: "Dicruridae",
      habitat: "grasslands",
      habitatLabel: "Grasslands & Hills",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 28,
      wingspanCm: "42–46 cm",
      imageType: "sketch",
      sketchKey: "drongo",
      summary:
        "Fearless glossy-black sentry with a deeply forked tail, often perched on wires or grazing cattle while hawking beetles.",
      hotspots: "Deccan agricultural fields, Shamirpet meadows, rocky outskirts of Secunderabad, lake bunds",
      voice: "Metallic chattering 'chee-chew' phrases mixed with surprisingly accurate mimics of shikra calls.",
      fieldMarks: [
        "Uniform glossy blue-black feathers with a distinctive deep fish-tail fork.",
        "Bold posture on open fences, telegraph wires, and backs of water buffalo.",
        "Quickly mobs crows and kites that drift near its summer nest."
      ],
      months: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      quizHint: "Sleek, fearless, and all-black with a deeply forked tail, often chasing hawks twice its size.",
    },
    {
      id: "purple-sunbird",
      plate: "11",
      name: "Purple Sunbird",
      telugu: "తేనె పిట్ట",
      translit: "Thene Pitta",
      scientific: "Cinnyris asiaticus",
      family: "Nectariniidae",
      habitat: "urban",
      habitatLabel: "Urban & Gardens",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 10,
      wingspanCm: "15–17 cm",
      imageType: "sketch",
      sketchKey: "sunbird",
      summary:
        "Tiny nectar-feeder hovering briefly around hibiscus and bougainvillea; breeding males shimmer metallic violet-blue in morning sun.",
      hotspots: "Home gardens, KBR Park edges, Indira Park flowerbeds, school courtyards across Telangana",
      voice: "Energetic, rising 'chewit-chewit-chewit' song delivered from exposed rooftop wires.",
      fieldMarks: [
        "Decurved fine black bill tailored to probing tubular garden flowers.",
        "Breeding males appear glossy black in shade but flash metallic violet-purple in direct light.",
        "Non-breeding males and females are soft olive-brown above with pale yellow underparts."
      ],
      months: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      quizHint: "Our tiniest regular garden visitor, darting between blossoms with a curved needle bill.",
    },
    {
      id: "red-wattled-lapwing",
      plate: "12",
      name: "Red-wattled Lapwing",
      telugu: "టిట్టిభ పక్షి",
      translit: "Tittibha Pakshi",
      scientific: "Vanellus indicus",
      family: "Charadriidae",
      habitat: "grasslands",
      habitatLabel: "Grasslands & Hills",
      residency: "Resident",
      status: "Least Concern",
      sizeCm: 33,
      wingspanCm: "80–81 cm",
      imageType: "sketch",
      sketchKey: "lapwing",
      summary:
        "Alert ground-nesting plover recognised across open tank beds and gravelly fields by its ringing alarm call and crimson eye wattle.",
      hotspots: "Rocky scrub near Kundapally, drying lake beds, open playfields, riverbanks in Adilabad and Nizamabad",
      voice: "Unmistakable ringing 'did-he-do-it?' call echoed day and night whenever disturbed.",
      fieldMarks: [
        "Bold black head and chest, white ear patch curving into a white belly.",
        "Small vivid crimson-red wattle directly in front of each eye and red-black bill.",
        "Lays speckled camouflaged eggs directly on bare gravel scrapes."
      ],
      months: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
      quizHint: "Famous for its sleepless ringing call echoing across dry stony lake beds, marked with a crimson face wattle.",
    },
  ];

  const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

  /* ---------- Bespoke Multi-Tone Ornithological SVG Field Plates (07-12) ---------- */
  function renderSketchPlate(sketchKey, title) {
    const safeTitle = title || "Field plate sketch";
    const bg = `
      <rect width="400" height="300" fill="#ECEEE7"/>
      <rect x="12" y="12" width="376" height="276" fill="#F7F8F3" stroke="#C5CCB9" stroke-width="1"/>
      <line x1="28" y1="75" x2="372" y2="75" stroke="#E4E7DD" stroke-width="1"/>
      <line x1="28" y1="150" x2="372" y2="150" stroke="#E4E7DD" stroke-width="1"/>
      <line x1="28" y1="225" x2="372" y2="225" stroke="#E4E7DD" stroke-width="1"/>
      <line x1="28" y1="262" x2="88" y2="262" stroke="#8C9782" stroke-width="1"/>
      <line x1="28" y1="258" x2="28" y2="266" stroke="#8C9782" stroke-width="1"/>
      <line x1="88" y1="258" x2="88" y2="266" stroke="#8C9782" stroke-width="1"/>
    `;

    const art = {
      peafowl: `
        <path d="M128 214 L318 228" stroke="#6E705E" stroke-width="3" stroke-linecap="round"/>
        <path d="M214 218 L210 245 M226 220 L230 246" stroke="#5E5242" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M120 202 Q155 152 214 148 Q265 144 302 182 Q245 208 188 212 Z" fill="#215B58" opacity="0.92"/>
        <path d="M204 166 Q160 170 112 198 Q165 204 205 194 Z" fill="#2A7A68" opacity="0.72"/>
        <circle cx="152" cy="186" r="6" fill="#8C6D1F"/>
        <circle cx="152" cy="186" r="3" fill="#15586B"/>
        <circle cx="176" cy="176" r="6" fill="#8C6D1F"/>
        <circle cx="176" cy="176" r="3" fill="#15586B"/>
        <circle cx="132" cy="196" r="5" fill="#8C6D1F"/>
        <circle cx="132" cy="196" r="2.5" fill="#15586B"/>
        <path d="M225 162 Q232 115 244 82 Q256 98 250 156 Z" fill="#15586B"/>
        <circle cx="244" cy="78" r="13" fill="#15586B"/>
        <path d="M254 78 L272 82 L254 86 Z" fill="#B5A482"/>
        <path d="M242 66 L236 48 M245 66 L244 45 M248 67 L253 49" stroke="#15586B" stroke-width="1.5"/>
        <circle cx="236" cy="48" r="2.2" fill="#215B58"/>
        <circle cx="244" cy="45" r="2.2" fill="#215B58"/>
        <circle cx="253" cy="49" r="2.2" fill="#215B58"/>
        <circle cx="248" cy="76" r="2" fill="#F7F8F3"/>
        <circle cx="249" cy="76" r="1" fill="#17211E"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 07 · Wash Study</text>
      `,
      stilt: `
        <path d="M50 236 Q140 229 225 236 T360 234" fill="none" stroke="#8AB0B8" stroke-width="2"/>
        <path d="M90 248 Q180 243 275 248" fill="none" stroke="#B7C9CD" stroke-width="1.5"/>
        <path d="M188 158 L178 242 M204 158 L220 205 L208 242" stroke="#C56D78" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <ellipse cx="195" cy="146" rx="44" ry="20" fill="#FCFDF9" stroke="#6E786E" stroke-width="1"/>
        <path d="M148 144 Q188 124 236 138 Q210 156 165 154 Z" fill="#1C2422"/>
        <path d="M225 142 Q232 106 238 88 Q248 92 243 136 Z" fill="#FCFDF9" stroke="#6E786E" stroke-width="1"/>
        <circle cx="240" cy="84" r="10" fill="#FCFDF9" stroke="#6E786E" stroke-width="1"/>
        <path d="M249 82 L292 80 L249 86 Z" fill="#1C2422"/>
        <circle cx="242" cy="82" r="2" fill="#9E2A3A"/>
        <path d="M148 144 L132 152 L149 156 Z" fill="#DCE0D6"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 08 · Wash Study</text>
      `,
      parakeet: `
        <path d="M84 196 Q190 176 320 182" stroke="#6A5A48" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        <path d="M170 184 L152 212 M270 180 L288 158" stroke="#6A5A48" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="152" cy="212" rx="10" ry="4" fill="#6F8C58" transform="rotate(-25 152 212)"/>
        <path d="M188 166 L108 244 L126 248 L206 174 Z" fill="#3B8754"/>
        <path d="M192 172 L134 252 L144 252 L205 178 Z" fill="#2A6D68" opacity="0.8"/>
        <path d="M182 154 Q188 112 222 92 Q248 96 244 134 Q240 168 202 178 Z" fill="#56A04B"/>
        <path d="M196 146 Q216 116 238 112 Q240 144 212 164 Z" fill="#468A3E"/>
        <path d="M214 108 Q228 118 242 110" fill="none" stroke="#1E231F" stroke-width="2.5"/>
        <path d="M208 110 Q224 123 238 116" fill="none" stroke="#C9647A" stroke-width="2.2"/>
        <circle cx="226" cy="88" r="16" fill="#5EA84F"/>
        <path d="M241 84 Q256 84 254 98 Q244 98 238 92 Z" fill="#B5332A"/>
        <circle cx="231" cy="84" r="2.6" fill="#F7F8F3"/>
        <circle cx="232" cy="84" r="1.4" fill="#17211E"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 09 · Wash Study</text>
      `,
      drongo: `
        <path d="M72 204 L328 204" stroke="#7A8274" stroke-width="2.5" stroke-dasharray="1 0"/>
        <path d="M192 204 L190 218 M208 204 L210 218" stroke="#1B2220" stroke-width="2.2"/>
        <path d="M174 166 L124 236 L146 226 L160 210 L176 238 L184 226 L194 170 Z" fill="#1A2426"/>
        <ellipse cx="204" cy="144" rx="22" ry="38" transform="rotate(24 204 144)" fill="#202D30"/>
        <path d="M190 124 Q202 152 178 178 Q210 174 222 142 Z" fill="#2D434A" opacity="0.85"/>
        <circle cx="220" cy="100" r="15" fill="#182224"/>
        <path d="M234 98 L254 103 L233 108 Z" fill="#141B1C"/>
        <circle cx="224" cy="97" r="2.5" fill="#9E2A22"/>
        <circle cx="224.5" cy="97" r="1.1" fill="#111"/>
        <path d="M180 184 L196 202 M204 182 L208 202" stroke="#182224" stroke-width="2.5" stroke-linecap="round"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 10 · Wash Study</text>
      `,
      sunbird: `
        <path d="M88 228 Q168 176 242 128" stroke="#6B7558" stroke-width="2.6" fill="none"/>
        <path d="M232 135 Q255 110 276 112 Q265 138 242 142 Z" fill="#C14B56"/>
        <path d="M226 142 Q256 138 274 156 Q244 164 222 150 Z" fill="#A93C46"/>
        <ellipse cx="164" cy="146" rx="22" ry="15" transform="rotate(-24 164 146)" fill="#2F2C52"/>
        <path d="M148 158 L120 176 L132 180 L154 164 Z" fill="#1E2034"/>
        <path d="M150 144 Q168 134 184 138 Q174 154 154 154 Z" fill="#463D78" opacity="0.9"/>
        <circle cx="184" cy="128" r="12" fill="#2A284A"/>
        <path d="M194 126 Q216 126 232 138 Q214 132 194 131 Z" fill="#171C1B"/>
        <circle cx="188" cy="126" r="1.8" fill="#F7F8F3"/>
        <circle cx="188.5" cy="126" r="0.9" fill="#111"/>
        <circle cx="176" cy="146" r="2.2" fill="#C9A227"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 11 · Wash Study</text>
      `,
      lapwing: `
        <path d="M44 238 L356 238" stroke="#9C9E8C" stroke-width="1.5"/>
        <ellipse cx="122" cy="242" rx="18" ry="4" fill="#D5D7CB"/>
        <ellipse cx="290" cy="241" rx="14" ry="3.5" fill="#D5D7CB"/>
        <path d="M190 178 L184 238 M208 178 L218 238" stroke="#C5A33E" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="198" cy="158" rx="46" ry="26" fill="#FCFDF9" stroke="#959B8C" stroke-width="1"/>
        <path d="M150 156 Q192 128 232 142 Q212 168 168 168 Z" fill="#7D6B52"/>
        <path d="M198 156 Q224 146 238 128 Q232 162 204 178 Z" fill="#1B211F"/>
        <path d="M222 132 Q226 102 238 96 Q248 102 246 126 Q234 138 222 132 Z" fill="#FCFDF9"/>
        <path d="M224 108 Q234 88 248 96 Q250 112 240 120 Z" fill="#1B211F"/>
        <path d="M244 102 Q252 100 251 108 L244 109 Z" fill="#B52B25"/>
        <path d="M250 102 L268 104 L250 108 Z" fill="#B52B25"/>
        <path d="M261 103 L268 104 L261 106 Z" fill="#17211E"/>
        <circle cx="240" cy="103" r="2" fill="#F7F8F3"/>
        <circle cx="240.5" cy="103" r="1" fill="#17211E"/>
        <path d="M152 152 L134 162 L152 168 Z" fill="#1B211F"/>
        <text x="358" y="266" text-anchor="end" font-size="10" fill="#5F6C66" font-family="serif" font-style="italic">Plate 12 · Wash Study</text>
      `,
    };

    return `
      <svg viewBox="0 0 400 300" role="img" aria-label="${escapeAttr(safeTitle)} ornithological field sketch">
        ${bg}
        ${art[sketchKey] || ""}
        <text x="58" y="274" text-anchor="middle" font-size="9" fill="#5F6C66" font-family="monospace">10 cm scale</text>
      </svg>
    `;
  }

  function renderSpeciesMedia(species) {
    if (species.imageType === "photo" && species.image) {
      return `<img src="${species.image}" alt="${escapeAttr(species.name)} (${escapeAttr(species.scientific)}) in Telangana habitat" loading="lazy" />`;
    }
    return renderSketchPlate(species.sketchKey, species.name);
  }

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function getSightedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_SIGHTED);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }

  function saveSightedSet(set) {
    try {
      localStorage.setItem(STORAGE_SIGHTED, JSON.stringify(Array.from(set)));
    } catch {
      /* Ignore storage quota or private-mode errors */
    }
  }

  function toggleSighted(id) {
    const set = getSightedSet();
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    saveSightedSet(set);
    return set.has(id);
  }

  function getBestQuiz() {
    try {
      const raw = localStorage.getItem(STORAGE_BEST_QUIZ);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveBestQuiz(score, total) {
    try {
      const prev = getBestQuiz();
      const pct = Math.round((score / total) * 100);
      if (!prev || pct >= prev.pct) {
        localStorage.setItem(STORAGE_BEST_QUIZ, JSON.stringify({ score, total, pct }));
      }
    } catch {
      /* Ignore storage errors */
    }
  }

  function renderCalendarStrip(months) {
    return `
      <div class="calendar-strip" role="img" aria-label="Monthly Telangana sighting likelihood from January to December">
        ${MONTHS.map((m, i) => {
          const level = months[i] || 0;
          const cls = level === 2 ? "is-peak" : level === 1 ? "is-present" : "";
          return `<div class="cal-month"><span class="cal-bar ${cls}"></span><span>${m}</span></div>`;
        }).join("")}
      </div>
      <div class="cal-legend">
        <span><span class="cal-swatch is-peak"></span>Peak</span>
        <span><span class="cal-swatch is-present"></span>Present</span>
        <span><span class="cal-swatch"></span>Scarce</span>
      </div>
    `;
  }

  /* ---------- Mobile Menu Toggle ---------- */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggle || !mobileNav) return;

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.classList.toggle("is-open", !expanded);
    });
  }

  /* ---------- Shared Field Plate Drawer ---------- */
  let drawerEl = null;
  let backdropEl = null;
  let activeSpeciesIndex = -1;
  let currentDrawerList = SPECIES;
  let onDrawerStateChange = null;

  function ensureDrawer() {
    if (drawerEl) return;

    backdropEl = document.createElement("div");
    backdropEl.className = "drawer-backdrop";
    backdropEl.setAttribute("aria-hidden", "true");

    drawerEl = document.createElement("aside");
    drawerEl.className = "plate-drawer";
    drawerEl.setAttribute("role", "dialog");
    drawerEl.setAttribute("aria-modal", "true");
    drawerEl.setAttribute("aria-labelledby", "drawer-species-title");
    drawerEl.innerHTML = `
      <div class="drawer-header">
        <div class="drawer-nav">
          <button type="button" class="icon-btn" id="drawer-prev" aria-label="Previous species">&larr;</button>
          <button type="button" class="icon-btn" id="drawer-next" aria-label="Next species">&rarr;</button>
          <span class="kicker" id="drawer-plate-label" style="margin:0 0 0 0.5rem;"></span>
        </div>
        <button type="button" class="icon-btn" id="drawer-close" aria-label="Close field plate">&times;</button>
      </div>
      <div class="drawer-scroll" id="drawer-body"></div>
    `;

    document.body.appendChild(backdropEl);
    document.body.appendChild(drawerEl);

    backdropEl.addEventListener("click", closeDrawer);
    drawerEl.querySelector("#drawer-close").addEventListener("click", closeDrawer);
    drawerEl.querySelector("#drawer-prev").addEventListener("click", () => stepDrawer(-1));
    drawerEl.querySelector("#drawer-next").addEventListener("click", () => stepDrawer(1));

    document.addEventListener("keydown", (e) => {
      if (!drawerEl.classList.contains("is-open")) return;
      if (e.key === "Escape") closeDrawer();
      if (e.key === "ArrowLeft") stepDrawer(-1);
      if (e.key === "ArrowRight") stepDrawer(1);
    });
  }

  function openDrawerById(id, list) {
    ensureDrawer();
    currentDrawerList = Array.isArray(list) && list.length ? list : SPECIES;
    const idx = currentDrawerList.findIndex((s) => s.id === id);
    if (idx === -1) return;
    activeSpeciesIndex = idx;
    renderDrawerContent(currentDrawerList[idx]);
    backdropEl.classList.add("is-open");
    drawerEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
    drawerEl.querySelector("#drawer-close").focus();
  }

  function stepDrawer(delta) {
    if (!currentDrawerList.length) return;
    activeSpeciesIndex =
      (activeSpeciesIndex + delta + currentDrawerList.length) % currentDrawerList.length;
    renderDrawerContent(currentDrawerList[activeSpeciesIndex]);
  }

  function closeDrawer() {
    if (!drawerEl) return;
    backdropEl.classList.remove("is-open");
    drawerEl.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function renderDrawerContent(s) {
    const sighted = getSightedSet().has(s.id);
    const labelEl = drawerEl.querySelector("#drawer-plate-label");
    const bodyEl = drawerEl.querySelector("#drawer-body");

    labelEl.textContent = `Plate ${s.plate} · ${s.family}`;

    bodyEl.innerHTML = `
      <div class="plate-frame" style="margin-bottom: 1.25rem;">
        <div class="plate-media">
          ${renderSpeciesMedia(s)}
        </div>
        <div class="plate-caption">
          <span><strong>${escapeHtml(s.imageType === "photo" ? "Field Photograph" : "Field Plate Sketch")}</strong> · ${escapeHtml(s.habitatLabel)}</span>
          <span class="tabular">${s.sizeCm} cm length</span>
        </div>
      </div>

      <h2 class="drawer-title" id="drawer-species-title">${escapeHtml(s.name)}</h2>
      <div class="drawer-names">
        <span class="telugu-name">${escapeHtml(s.telugu)} (${escapeHtml(s.translit)})</span>
        <span class="sep" aria-hidden="true">·</span>
        <span class="binomial">${escapeHtml(s.scientific)}</span>
      </div>

      <p class="lead" style="font-size:0.98rem;">${escapeHtml(s.summary)}</p>

      <div class="drawer-actions">
        <button type="button" class="btn btn-secondary btn-sighted ${sighted ? "is-sighted" : ""}" id="drawer-sight-btn">
          ${sighted ? "Sighted in Field Log" : "Mark as Sighted"}
        </button>
        <a href="quiz.html?habitat=${encodeURIComponent(s.habitat)}" class="btn btn-quiet">Practice This Habitat</a>
      </div>

      <dl class="spec-list">
        <div class="spec-item">
          <dt>Primary Habitat</dt>
          <dd>${escapeHtml(s.habitatLabel)}</dd>
        </div>
        <div class="spec-item">
          <dt>Residency</dt>
          <dd>${escapeHtml(s.residency)}</dd>
        </div>
        <div class="spec-item">
          <dt>Wingspan</dt>
          <dd class="tabular">${escapeHtml(s.wingspanCm)}</dd>
        </div>
        <div class="spec-item">
          <dt>Conservation Status</dt>
          <dd class="${s.status === "Near Threatened" ? "status-nt" : ""}">${escapeHtml(s.status)}</dd>
        </div>
      </dl>

      <div class="drawer-block">
        <h3>Key Field Marks</h3>
        <ul class="drawer-marks">
          ${s.fieldMarks.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
        </ul>
      </div>

      <div class="drawer-block">
        <h3>Voice &amp; Calls</h3>
        <p>${escapeHtml(s.voice)}</p>
      </div>

      <div class="drawer-block">
        <h3>Where to Look in Telangana</h3>
        <p>${escapeHtml(s.hotspots)}</p>
      </div>

      <div class="drawer-block">
        <h3>Telangana Seasonal Presence</h3>
        ${renderCalendarStrip(s.months)}
      </div>
    `;

    const sightBtn = bodyEl.querySelector("#drawer-sight-btn");
    sightBtn.addEventListener("click", () => {
      const nowSighted = toggleSighted(s.id);
      sightBtn.classList.toggle("is-sighted", nowSighted);
      sightBtn.textContent = nowSighted ? "Sighted in Field Log" : "Mark as Sighted";
      if (typeof onDrawerStateChange === "function") {
        onDrawerStateChange();
      }
    });
  }

  /* ---------- Page Initializers ---------- */
  function initHomePage() {
    const heroPlateTrigger = document.getElementById("hero-plate-trigger");
    if (heroPlateTrigger) {
      heroPlateTrigger.addEventListener("click", () => openDrawerById("indian-roller", SPECIES));
    }

    document.querySelectorAll("[data-open-species]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-species");
        if (id) openDrawerById(id, SPECIES);
      });
    });

    const sightedCounter = document.getElementById("home-sighted-count");
    const updateHomeSighted = () => {
      if (sightedCounter) {
        sightedCounter.textContent = `${getSightedSet().size} of ${SPECIES.length}`;
      }
    };
    updateHomeSighted();
    onDrawerStateChange = updateHomeSighted;
  }

  function initSpeciesPage() {
    const grid = document.getElementById("species-grid");
    if (!grid) return;

    const filterBtns = Array.from(document.querySelectorAll("[data-habitat-filter]"));
    const searchInput = document.getElementById("species-search");
    const sortSelect = document.getElementById("species-sort");
    const subBtns = Array.from(document.querySelectorAll("[data-residency-filter]"));
    const resultSummary = document.getElementById("results-summary");
    const sightedSummary = document.getElementById("sighted-summary");

    const params = new URLSearchParams(window.location.search);
    const initialHabitat = params.get("habitat");
    const initialSpecies = params.get("species");

    let activeHabitat =
      initialHabitat && Object.prototype.hasOwnProperty.call(HABITATS, initialHabitat)
        ? initialHabitat
        : "all";
    let activeSub = "all"; // all | Resident | Winter Migrant | sighted
    let searchTerm = "";
    let sortMode = "plate";

    function syncFilterButtons() {
      filterBtns.forEach((btn) => {
        const match = btn.getAttribute("data-habitat-filter") === activeHabitat;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
      subBtns.forEach((btn) => {
        const match = btn.getAttribute("data-residency-filter") === activeSub;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", String(match));
      });
    }

    function getFilteredList() {
      const sightedSet = getSightedSet();
      const q = searchTerm.trim().toLowerCase();

      const filtered = SPECIES.filter((s) => {
        if (activeHabitat !== "all" && s.habitat !== activeHabitat) return false;
        if (activeSub === "sighted" && !sightedSet.has(s.id)) return false;
        if (
          (activeSub === "Resident" || activeSub === "Winter Migrant") &&
          s.residency !== activeSub
        ) {
          return false;
        }
        if (q) {
          const hay = `${s.name} ${s.scientific} ${s.telugu} ${s.translit} ${s.habitatLabel} ${s.hotspots}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sortMode === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortMode === "size-desc") {
        filtered.sort((a, b) => b.sizeCm - a.sizeCm);
      } else if (sortMode === "size-asc") {
        filtered.sort((a, b) => a.sizeCm - b.sizeCm);
      } else {
        filtered.sort((a, b) => Number(a.plate) - Number(b.plate));
      }

      return filtered;
    }

    function renderGrid() {
      const list = getFilteredList();
      const sightedSet = getSightedSet();

      if (resultSummary) {
        const habitatLabel = HABITATS[activeHabitat] || "All Habitats";
        resultSummary.innerHTML = `Showing <strong class="tabular">${list.length}</strong> ${
          list.length === 1 ? "plate" : "plates"
        } in ${escapeHtml(habitatLabel)}`;
      }
      if (sightedSummary) {
        sightedSummary.innerHTML = `Field log: <strong class="tabular">${sightedSet.size}/${SPECIES.length}</strong> sighted`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No plates match this filter</h3>
            <p>Try choosing another Telangana habitat, clearing your search, or viewing all documented species.</p>
            <button type="button" class="btn btn-primary" id="reset-filters-btn">Show All Species</button>
          </div>
        `;
        const resetBtn = grid.querySelector("#reset-filters-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeHabitat = "all";
            activeSub = "all";
            searchTerm = "";
            if (searchInput) searchInput.value = "";
            syncFilterButtons();
            renderGrid();
          });
        }
        return;
      }

      grid.innerHTML = list
        .map((s, idx) => {
          const isSighted = sightedSet.has(s.id);
          const delay = Math.min(idx * 35, 240);
          return `
            <button type="button" class="species-card" data-species-id="${s.id}" style="animation-delay:${delay}ms;">
              <div class="species-card-media">
                ${renderSpeciesMedia(s)}
              </div>
              <div class="species-card-body">
                <p class="species-card-kicker">
                  <span class="tabular">Plate ${s.plate}</span>
                  <span class="sep" aria-hidden="true">·</span>
                  <span>${escapeHtml(s.habitatLabel)}</span>
                  ${
                    s.stateBird
                      ? `<span class="sep" aria-hidden="true">·</span><span style="color:var(--ochre);font-weight:600;">State Bird</span>`
                      : ""
                  }
                </p>
                <h2 class="species-card-title">${escapeHtml(s.name)}</h2>
                <p class="species-card-sub">
                  <span class="telugu-name">${escapeHtml(s.telugu)}</span>
                  <span class="sep" aria-hidden="true">·</span>
                  <span class="binomial">${escapeHtml(s.scientific)}</span>
                </p>
                <p class="species-card-note">${escapeHtml(s.summary)}</p>
                <div class="species-card-foot">
                  <span>${escapeHtml(s.residency)} <span class="sep" aria-hidden="true">·</span> <span class="${
            s.status === "Near Threatened" ? "status-nt" : ""
          }">${escapeHtml(s.status)}</span></span>
                  <span class="${isSighted ? "sighted-label" : ""}">${
            isSighted ? "Sighted" : "View plate"
          }</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("");

      grid.querySelectorAll(".species-card").forEach((card) => {
        card.addEventListener("click", () => {
          openDrawerById(card.getAttribute("data-species-id"), list);
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHabitat = btn.getAttribute("data-habitat-filter") || "all";
        const url = new URL(window.location.href);
        if (activeHabitat === "all") {
          url.searchParams.delete("habitat");
        } else {
          url.searchParams.set("habitat", activeHabitat);
        }
        window.history.replaceState({}, "", url.toString());
        syncFilterButtons();
        renderGrid();
      });
    });

    subBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSub = btn.getAttribute("data-residency-filter") || "all";
        syncFilterButtons();
        renderGrid();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        renderGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        sortMode = sortSelect.value;
        renderGrid();
      });
    }

    onDrawerStateChange = renderGrid;
    syncFilterButtons();
    renderGrid();

    if (initialSpecies) {
      openDrawerById(initialSpecies, SPECIES);
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function initQuizPage() {
    const root = document.getElementById("quiz-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const paramHab = params.get("habitat");
    let selectedMode = "all";
    if (paramHab === "wetlands" || paramHab === "woodland" || paramHab === "urban") {
      selectedMode = paramHab;
    } else if (paramHab === "grasslands") {
      selectedMode = "urban";
    }

    let questions = [];
    let current = 0;
    let score = 0;
    let answered = false;
    let results = [];

    function renderSetup() {
      const best = getBestQuiz();
      const modes = [
        { key: "all", title: "All Telangana Birds", desc: "8 mixed plates across lakes, woods, gardens, and hills." },
        { key: "wetlands", title: "Wetlands & Lakes", desc: "Storks, pelicans, and stilts of Ameenpur and Manjeera." },
        { key: "woodland", title: "Woodland & Scrub", desc: "Forest flyers and calls from KBR, Kawal, and Amrabad." },
        { key: "urban", title: "Urban & Grasslands", desc: "Everyday garden visitors and open-country sentries." },
      ];

      root.innerHTML = `
        <div class="quiz-setup">
          <p class="kicker">Field Identification Quiz <span class="sep" aria-hidden="true">·</span> Self-paced</p>
          <h2 class="section-heading" style="margin-bottom:0.5rem;">Choose a focus area</h2>
          <p class="section-sub">Identify each bird from its field plate and clue. Use keys 1–4 to answer and Enter for the next plate.</p>

          <div class="quiz-modes" role="radiogroup" aria-label="Quiz focus area">
            ${modes
              .map(
                (m) => `
                <button type="button" class="mode-btn ${selectedMode === m.key ? "is-selected" : ""}" data-quiz-mode="${m.key}">
                  <strong>${escapeHtml(m.title)}</strong>
                  <span>${escapeHtml(m.desc)}</span>
                </button>
              `
              )
              .join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">
            <button type="button" class="btn btn-primary" id="start-quiz-btn">Start Quiz</button>
            <span class="quiz-hint tabular">${
              best ? `Personal best: ${best.score}/${best.total} (${best.pct}%)` : "No completed round yet"
            }</span>
          </div>
        </div>
      `;

      root.querySelectorAll("[data-quiz-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedMode = btn.getAttribute("data-quiz-mode") || "all";
          root.querySelectorAll("[data-quiz-mode]").forEach((b) => {
            b.classList.toggle("is-selected", b === btn);
          });
        });
      });

      root.querySelector("#start-quiz-btn").addEventListener("click", startSession);
    }

    function buildPool() {
      let primary = SPECIES.slice();
      if (selectedMode === "wetlands") {
        primary = SPECIES.filter((s) => s.habitat === "wetlands");
      } else if (selectedMode === "woodland") {
        primary = SPECIES.filter((s) => s.habitat === "woodland");
      } else if (selectedMode === "urban" || selectedMode === "grasslands") {
        primary = SPECIES.filter((s) => s.habitat === "urban" || s.habitat === "grasslands");
      }

      const targetCount = selectedMode === "all" ? 8 : Math.min(6, SPECIES.length);
      const picked = shuffle(primary);
      if (picked.length < targetCount) {
        const rest = shuffle(SPECIES.filter((s) => !picked.includes(s)));
        while (picked.length < targetCount && rest.length) {
          picked.push(rest.pop());
        }
      }
      return picked.slice(0, targetCount);
    }

    function startSession() {
      questions = buildPool();
      current = 0;
      score = 0;
      results = [];
      answered = false;
      renderQuestion();
    }

    function renderQuestion() {
      const s = questions[current];
      const distractors = shuffle(SPECIES.filter((item) => item.id !== s.id)).slice(0, 3);
      const options = shuffle([s, ...distractors]);
      answered = false;
      const pct = Math.max(0.04, current / questions.length);

      root.innerHTML = `
        <div class="quiz-progress-bar" aria-hidden="true">
          <div class="quiz-progress-fill" style="transform:scaleX(${pct});"></div>
        </div>
        <div class="quiz-desk">
          <div class="plate-frame">
            <div class="plate-media">
              ${renderSpeciesMedia(s)}
            </div>
            <div class="plate-caption">
              <span><strong>Unlabelled Plate</strong> · ${escapeHtml(s.habitatLabel)}</span>
              <span class="tabular">${s.sizeCm} cm</span>
            </div>
          </div>

          <div>
            <div class="quiz-meta-row">
              <span class="tabular">Plate ${current + 1} of ${questions.length}</span>
              <span class="tabular">Score: ${score}</span>
            </div>
            <h2 class="quiz-question-title">Which Telangana bird is shown here?</h2>
            <p class="quiz-clue">${escapeHtml(s.quizHint)}</p>

            <div class="quiz-options" id="quiz-options">
              ${options
                .map(
                  (opt, idx) => `
                  <button type="button" class="quiz-option" data-option-id="${opt.id}">
                    <span class="quiz-option-key tabular">${idx + 1}</span>
                    <span class="quiz-option-text">${escapeHtml(opt.name)} <span class="binomial" style="font-size:0.86rem;">(${escapeHtml(opt.translit)})</span></span>
                    <span class="quiz-option-state" aria-hidden="true"></span>
                  </button>
                `
                )
                .join("")}
            </div>

            <div id="quiz-feedback-slot" aria-live="polite"></div>

            <div class="quiz-next-row">
              <span class="quiz-hint">Shortcuts: 1–4 choose · Enter next</span>
              <div style="display:flex;gap:0.5rem;">
                <button type="button" class="btn btn-quiet" id="quiz-quit-btn">Change Focus</button>
                <button type="button" class="btn btn-primary" id="quiz-next-btn" disabled>${
                  current + 1 === questions.length ? "View Summary" : "Next Plate"
                }</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const optionBtns = Array.from(root.querySelectorAll(".quiz-option"));
      const nextBtn = root.querySelector("#quiz-next-btn");
      const feedbackSlot = root.querySelector("#quiz-feedback-slot");

      optionBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosenId = btn.getAttribute("data-option-id");
          const isCorrect = chosenId === s.id;
          if (isCorrect) score += 1;

          results.push({ species: s, isCorrect });

          optionBtns.forEach((b) => {
            b.disabled = true;
            const bId = b.getAttribute("data-option-id");
            const stateEl = b.querySelector(".quiz-option-state");
            if (bId === s.id) {
              b.classList.add("is-correct");
              stateEl.textContent = "Correct";
            } else if (bId === chosenId && !isCorrect) {
              b.classList.add("is-wrong");
              stateEl.textContent = "Selected";
            }
          });

          feedbackSlot.innerHTML = `
            <div class="quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
              <strong>${isCorrect ? "Correct match." : `This is the ${escapeHtml(s.name)}.`}</strong>
              Known in Telugu as <span class="telugu-name">${escapeHtml(s.telugu)}</span> (${escapeHtml(s.translit)}).
              ${escapeHtml(s.voice)}
            </div>
          `;
          nextBtn.disabled = false;
          nextBtn.focus();
        });
      });

      root.querySelector("#quiz-quit-btn").addEventListener("click", renderSetup);
      nextBtn.addEventListener("click", () => {
        if (!answered) return;
        current += 1;
        if (current < questions.length) {
          renderQuestion();
        } else {
          renderSummary();
        }
      });
    }

    function renderSummary() {
      const total = questions.length;
      const pct = Math.round((score / total) * 100);
      saveBestQuiz(score, total);

      let note = "Good start — browse the field plates below and try another round.";
      if (pct === 100) note = "Clean sweep across every Telangana plate in this round.";
      else if (pct >= 75) note = "Strong field eye — you recognised most species on the first look.";
      else if (pct >= 50) note = "Steady progress — check the missed plates to sharpen your habitat clues.";

      root.innerHTML = `
        <div class="quiz-summary">
          <p class="kicker">Round Complete <span class="sep" aria-hidden="true">·</span> Field Log</p>
          <h2 class="page-title tabular" style="margin-bottom:0.35rem;">${score} of ${total} correct (${pct}%)</h2>
          <p class="lead">${escapeHtml(note)}</p>

          <ul class="review-list">
            ${results
              .map(
                (r) => `
                <li class="review-item">
                  <span>
                    <strong>${escapeHtml(r.species.name)}</strong>
                    <span class="sep" aria-hidden="true">·</span>
                    <span class="telugu-name">${escapeHtml(r.species.telugu)}</span>
                    <span class="sep" aria-hidden="true">·</span>
                    <span style="color:var(--ink-faint);font-size:0.84rem;">${escapeHtml(r.species.habitatLabel)}</span>
                  </span>
                  <span style="display:flex;align-items:center;gap:1rem;">
                    <span class="${r.isCorrect ? "review-ok" : "review-miss"}">${r.isCorrect ? "Correct" : "Review"}</span>
                    <a href="species.html?species=${encodeURIComponent(r.species.id)}">Open plate</a>
                  </span>
                </li>
              `
              )
              .join("")}
          </ul>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <button type="button" class="btn btn-primary" id="retry-quiz-btn">Run Another Round</button>
            <button type="button" class="btn btn-secondary" id="change-mode-btn">Change Focus</button>
            <a href="species.html" class="btn btn-quiet">Browse All Species</a>
          </div>
        </div>
      `;

      root.querySelector("#retry-quiz-btn").addEventListener("click", startSession);
      root.querySelector("#change-mode-btn").addEventListener("click", renderSetup);
    }

    document.addEventListener("keydown", (e) => {
      if (drawerEl && drawerEl.classList.contains("is-open")) return;
      if (!root.querySelector("#quiz-options")) return;

      if (["1", "2", "3", "4"].includes(e.key) && !answered) {
        const idx = Number(e.key) - 1;
        const btn = root.querySelectorAll(".quiz-option")[idx];
        if (btn) btn.click();
      } else if (e.key === "Enter" && answered) {
        const nextBtn = root.querySelector("#quiz-next-btn");
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
      }
    });

    renderSetup();
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "species") initSpeciesPage();
    if (page === "quiz") initQuizPage();
  });
})();
