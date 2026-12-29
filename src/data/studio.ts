/* AI content generation — video and image work, sourced from the Drive
   portfolio folder and re-encoded for the web (540p H.264 + webp posters).
   Model labels come from the generator's own export filenames; where the
   export didn't record a model, the tag says so rather than guessing. */

import { TRACKS } from './music';

export type StudioCat =
    | 'Spec ads'
    | 'Motion GFX'
    | 'Music video'
    | 'Cinematic'
    | 'Characters'
    | 'Product'
    | 'Images';

export type StudioItem = {
    id: string;
    title: string;
    cat: StudioCat;
    model: string;
    kind: 'video' | 'image';
    /** portrait | landscape — drives the masonry span */
    shape: 'tall' | 'wide';
    note: string;
    /** Folder under /public holding <id>.mp4 and <id>.webp. Defaults to 'studio'. */
    dir?: 'studio' | 'music';
    /** Commissioning client. Present only on paid work — the spec footnote
     *  under the grid explicitly does not apply to these. */
    client?: string;
    /** Latest work: adds a "New" mark to the tile. Clear it when newer work lands. */
    isNew?: boolean;
};

/* Shown above the grid when the Motion GFX filter is on — these pieces are
   rendered from code rather than prompted as footage, which is the whole point
   of separating them out. */
export const MOTION_GFX_INTRO =
    'I make video two ways. I prompt models for footage, and I build motion graphics in code. This is the second way. The five Ziafam pieces were commissioned, and each is React or HTML animated frame by frame, rendered with Remotion or HyperFrames, and cut to music I synthesized myself so there is nothing to license. The rest are my own, including the two Xamio films, a film drawn entirely by its own soundtrack, and the 2026 AI explainer.';

export const MOTION_GFX_TOOLS = 'Remotion · HyperFrames · GSAP · Python · ffmpeg';

export const DRIVE_FOLDER = 'https://drive.google.com/drive/folders/1O8acef1kl6LuIFuo7I3l3vauvuBl_4Fu';

/* The music videos are derived from the track data rather than restated here.
   One source of truth: add a video to a track and it appears in the grid too,
   with the same note, and the files are referenced where they already live
   instead of being copied into /studio. */
const MUSIC_VIDEOS: StudioItem[] = TRACKS.filter(t => t.video).map(t => ({
    id: t.video!.id,
    title: `${t.title} — ${t.video!.label.toLowerCase()}`,
    cat: 'Music video',
    // The generator's tooling was never recorded for these, and the data file
    // says so rather than guessing; the label is what the piece is.
    model: t.video!.label,
    kind: 'video',
    shape: 'tall',
    note: t.video!.note,
    dir: 'music',
}));

export const STUDIO: StudioItem[] = [
    /* Newest work, 29 December 2026. Self-initiated, no client. The sound film's
       claim was checked: its left and right channels, plotted as X and Y, redraw
       the picture. Keep its audio in stereo when re-encoding. */
    { id: 'take-the-sound-away', title: 'Take the sound away', cat: 'Motion GFX', model: 'Drawn by sound', kind: 'video', shape: 'tall', isNew: true, note: 'A 43s film where the picture is the sound. The left and right speakers steer one dot of light, and it draws a bus, a bridge, a city and a face that talks. "Nobody taught me either. I learned this in Lagos, one line at a time." Watch it with the sound on.' },
    { id: 'where-you-stand', title: 'Where you stand', cat: 'Motion GFX', model: 'Motion graphics', kind: 'video', shape: 'tall', isNew: true, note: 'A 35s self-portrait made of ten thousand hanging blocks. From one spot they are a face. Step aside and they become a Lagos bus, a running horse, a code window, an eye. "People ask me if I\'m an engineer or a creative. Depends where you\'re standing."' },
    { id: 'xamio-timetable', title: 'Step inside your timetable — Xamio', cat: 'Motion GFX', model: 'Code-built', kind: 'video', shape: 'tall', isNew: true, note: 'A 21s product film for my own app, Xamio. The camera falls into a fourteen-page exam timetable, finds your six papers and brings them out on one card.' },
    { id: 'xamio-how-i-made-it', title: 'How I made it — the Xamio film', cat: 'Motion GFX', model: 'Code-built', kind: 'video', shape: 'tall', isNew: true, note: 'A 21s look behind the timetable film. There is no footage in it. The screen splits in three: the code, what it builds, and what you see. Because it is code, it also runs live with your own timetable inside.' },

    /* Earlier in December 2026. Tooling was not recorded, so the badges name
       the format rather than guessing a model. */
    { id: 'out-of-body', title: 'Out of body', cat: 'Cinematic', model: 'AI video', kind: 'video', shape: 'wide', note: 'A 38s sci-fi short in widescreen. A man leaves his sleeping body, is pulled through a tunnel of cloud and wakes above the Earth, facing a vast machine. Then his hands start to glow. The same face holds from the bedroom to orbit.' },
    { id: 'sahara-chase', title: 'Sahara chase', cat: 'Cinematic', model: '3D animation', kind: 'video', shape: 'wide', note: 'A 25s silent action scene. A rider on a black and gold horse runs from floating robot dogs across the dunes. At the shoreline he climbs down, turns, and becomes a giant made of lightning.' },
    { id: 'ai-2026', title: 'AI in 2026 — who should decide?', cat: 'Motion GFX', model: 'Motion graphics', kind: 'video', shape: 'tall', note: 'A 2:18 explainer on the year in AI: the fear, the jobs and the promises. Moving type, 3D charts of survey results, AI-generated scenes and news clips, with sources and generated scenes labelled on screen. Researched and edited with Claude.' },
    { id: 'light-blue-high-tide', title: 'Light Blue — "Keep the sea at your desk."', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'A 12s spec ad for a Dolce&Gabbana fragrance. At 4:47pm a work friend holds the bottle cap to your ear like a seashell, then the tide comes in over the desk. Made to be watched with the sound on.' },

    ...MUSIC_VIDEOS,

    /* Motion graphics — built in code, not prompted as footage. Durations and
       aspect ratios were read from the source files, not from the brief. */
    { id: 'mg-personal-best', title: 'Personal Best — Ziafam', cat: 'Motion GFX', model: 'Remotion', kind: 'video', shape: 'tall', client: 'Ziafam', note: 'A fitness-record idea for an IT company. Gradient petals bloom into the logo. 32s, cut for 9:16 and 4:5; the petals also loop seamlessly as a website hero.' },
    { id: 'mg-ctrl-z', title: "Ctrl+Z doesn't work on a data breach", cat: 'Motion GFX', model: 'HyperFrames · GSAP', kind: 'video', shape: 'tall', client: 'Ziafam', note: 'CSS 3D keycaps, synthesized sound design and a "Comment SECURE" call to action. Version 3, after research and review.' },
    { id: 'mg-exploded-laptop', title: 'Exploded laptop', cat: 'Motion GFX', model: 'Remotion', kind: 'video', shape: 'tall', client: 'Ziafam', note: "A laptop that pulls apart to show each layer of the company's services." },
    { id: 'mg-the-office', title: 'The Office', cat: 'Motion GFX', model: 'Code-built', kind: 'video', shape: 'tall', client: 'Ziafam', note: 'A small office diorama where tech problems get fixed one by one. The camera pulls back into the "O" of the company name.' },
    { id: 'mg-ndpc', title: 'My reaction to NDPC fines', cat: 'Motion GFX', model: 'Code-built', kind: 'video', shape: 'tall', client: 'Ziafam', note: 'A cartoon boss reacting to real Nigerian Data Protection Act fine figures, in the reaction format that was trending in 2026.' },

    /* SerlinoLab night cream — three self-initiated spec ads, each a different
       idea for the same bottle. The films carry their own "not affiliated" line
       as well as the footnote under the grid. Tools as listed by Dan. */
    { id: 'serlino-statue', title: 'SerlinoLab — "Still does his neck."', cat: 'Spec ads', model: 'HappyWan', kind: 'video', shape: 'tall', note: 'A 15s spec ad for a night face cream. The guard leaves the museum, a marble bust starts to crack, and it reaches for the bottle. Then the torch comes back and it holds its pose. "Two thousand years old. Still does his neck." Tools for the series: HappyWan, Magi 2, ElevenLabs, Remotion, HyperFrames and Claude.' },
    { id: 'serlino-hidden-gift', title: 'SerlinoLab — "Where she hid it"', cat: 'Spec ads', model: 'HappyWan', kind: 'video', shape: 'tall', note: 'A 20s Christmas gift ad told over five days. She hides the bottle in his golf bag, his loafer, his newspaper and the coffee tin, until he gives in at 11.48 p.m. The same man and bottle hold across every room. Tools for the series: HappyWan, Magi 2, ElevenLabs, Remotion, HyperFrames and Claude.' },
    { id: 'serlino-le-marche', title: 'SerlinoLab — the Le Marche giant', cat: 'Spec ads', model: 'HappyWan', kind: 'video', shape: 'tall', note: 'A 10s surreal outdoor idea: a bottle as tall as the olive trees, a farmer passing on his tractor, and one "coin-sized amount" landing in the grass. Tools for the series: HappyWan, Magi 2, ElevenLabs, Remotion, HyperFrames and Claude.' },

    /* Automotive spots, generated in Google Flow. */
    { id: 'ivm-granite', title: 'IVM Granite — desert commercial', cat: 'Spec ads', model: 'Flow Omni 1.2', kind: 'video', shape: 'wide', note: 'A 10s truck spot built from macro details: water running off the badge, the suspension working, sand off the tyre, sky in the paintwork. Only then the whole truck, and a dune at sunset.' },
    { id: 'red-truck-canyon', title: 'Red pickup — canyon run', cat: 'Spec ads', model: 'Flow Omni 1.2', kind: 'video', shape: 'tall', note: 'A 10s vertical spot: a driver at the wheel, a river crossing, gravel off the tyre and a run to the canyon edge. It opens and closes on the same face.' },

    /* Ocatoma — self-initiated spec ad; the film carries its own "not affiliated"
       line as well as the footnote under the grid. Tooling was not recorded. */
    { id: 'ocatoma-forecast', title: 'Ocatoma beanie — "Your dog doesn\'t check the forecast."', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'A 21s spec ad for a winter beanie with a brim and ear flaps. A dog waits at the door, its owner reaches for the hat, and they walk out into the snow. The same man, dog and product hold from shot to shot, and it ends on the pack shot.' },

    /* Shae — two 9:16 ads for a morning-routine wellness app. Tooling was not
       recorded, so the badges say so rather than guessing. */
    { id: 'shae-ad2', title: 'Shae — "What your body needs this morning"', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'A 26s morning told through lock-screen notifications, 06:00 to 09:00: water before coffee, a window to move, four slow breaths, breakfast for your type, ten minutes of light. Five people, one consistent look, and it ends on the wordmark.' },
    { id: 'shae-ad1', title: 'Shae — "Your morning, your body."', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'A 10s POV cutdown: tea in hand on a sunlit step, with the four-habit protocol laid over it as UI.' },

    /* Short-form character and narrative pieces. */
    { id: 'napoleon-cafe', title: 'Napoleon at a Paris café', cat: 'Characters', model: 'AI video', kind: 'video', shape: 'tall', note: 'Napoleon in full uniform at a modern street café, talking to camera before a sip of espresso. Native dialogue audio, with a busy Paris street held behind him.' },
    /* Also featured on its own above the grid (components/SameBlood.tsx). */
    { id: 'same-blood-s1', title: 'Same Blood — episode 1, scene 1', cat: 'Cinematic', model: 'HappyWan · ElevenLabs', kind: 'video', shape: 'tall', note: 'The opening scene of my micro-drama, 2:04. Two sisters, one shared bedroom and an email from the City. Cast, voiced and cut from six clips.' },
    { id: 'same-blood-s2', title: 'Same Blood — episode 1, scene 2', cat: 'Cinematic', model: 'HappyWan · ElevenLabs', kind: 'video', shape: 'tall', note: "The kitchen, the same morning, 1:25. Burnt toast, a voice note to Mum, and Tracy alone with Dad's photo. Cut from five clips." },
    { id: 'same-blood-s3', title: 'Same Blood — episode 1, scene 3', cat: 'Cinematic', model: 'HappyWan · ElevenLabs', kind: 'video', shape: 'tall', note: "First day, 1:41. Auntie Okonjo stops the sisters on the walkway, Violet asks for a promise on the top deck of the bus, and the tower in the City is waiting at the end. Cut from five clips." },
    { id: 'same-blood-s4', title: 'Same Blood — episode 1, scene 4', cat: 'Cinematic', model: 'HappyWan · ElevenLabs', kind: 'video', shape: 'tall', note: 'The lobby and the lift, 1:01. Lanyards at the graduate desk, and the sisters meet Jason Adebayo. Cut from four clips.' },
    { id: 'kill-switch-ep1', title: 'Kill Switch — episode 1 (rough cut)', cat: 'Cinematic', model: 'AI video', kind: 'video', shape: 'wide', note: 'A 76s opening scene for a short series: three characters around a podcast table at night, cut across wide, single and over-the-shoulder angles with the same faces held shot to shot.' },

    /* Golden Morn — a self-initiated campaign for Nestlé's maize-and-soya
       cereal: one 15s film and six stills. Not commissioned by or affiliated
       with Nestlé; covered by the spec footnote under the grid. Tooling was
       not recorded, so the badges say so rather than guessing. */
    { id: 'goldenmorn-ad', title: 'Golden Morn — "Field in a bowl" 15s', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'Self-initiated film: a field of grain grows inside the bowl, the cereal pours, water goes in, fruit crowns the splash, and it ends on a family breakfast and the pack.' },
    { id: 'goldenmorn-fields', title: 'Golden Morn — golden fields', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Key visual: the pack standing in a field of cereal, inside the bowl.' },
    { id: 'goldenmorn-water', title: 'Golden Morn — "Just add water."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'High-speed pour: cereal and water meeting mid-air over the bowl.' },
    { id: 'goldenmorn-yours', title: 'Golden Morn — "Make it yours."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Crown splash with strawberry, banana and blueberry toppings.' },
    { id: 'goldenmorn-rise', title: 'Golden Morn — "Rise & shine."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Flat lay: a sun drawn in dry cereal above the finished bowl.' },
    { id: 'goldenmorn-sunshine', title: 'Golden Morn — "Good morning, sunshine."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Smiling sun in cereal, with a cob of maize and a spoon.' },
    { id: 'goldenmorn-maize', title: 'Golden Morn — "From maize & soya."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Window-light still life: maize, soya beans and the cooked bowl.' },

    /* Ashion Martin Boot — a self-initiated campaign: one 15s ad and five
       stills, made on my own to show a full product launch end to end. Not
       commissioned; covered by the spec footnote under the grid. Tooling was
       not recorded, so the badges say so rather than guessing. */
    { id: 'ashion-ad', title: 'Ashion Martin Boot — 15s ad', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'tall', note: 'Self-initiated launch ad: a typed hook, street footwork, size and grip claims, a hand-to-lens transition and a "comment your pick" colourway close.' },
    { id: 'ashion-orange', title: 'Ashion — FW26 key visual', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Campaign key visual: olive boot, tan lug sole, EU 39–48.' },
    { id: 'ashion-triptych', title: 'Ashion — all black triptych', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Look, detail and full-length in one frame, on a single red set.' },
    { id: 'ashion-street', title: 'Ashion — "Finally fits."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Street frame selling the size range: sizes up to EU 48.' },
    { id: 'ashion-launch', title: 'Ashion — new drop', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Launch frame with the size range wrapped around the model in type.' },
    { id: 'ashion-detail', title: 'Ashion — "Grip that holds."', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'tall', note: 'Product detail: the lug sole and white-stitched welt.' },

    /* Puffy — spec work. The site-wide disclaimer under the grid covers the
       brand mark that appears in the ad. */
    { id: 'puffy-demo', title: 'Puffy mattress — product demo', cat: 'Product', model: 'Flow · Frames to Video', kind: 'video', shape: 'tall', note: 'A hand pressing into the mattress so the foam compresses and recovers. I built a hand-free reference frame first so the mattress matched the source photos.' },
    { id: 'puffy-ad', title: 'Puffy mattress — 9:16 ad', cat: 'Spec ads', model: 'Flow · Remotion · HyperFrames', kind: 'video', shape: 'tall', note: "A cold-traffic ad with an AI spokesperson: hook, problem, demo, proof, call to action. Proof points were checked against the live product page, and I left out a claim I couldn't verify. Third version." },

    { id: 'watch-ad', title: 'Luxury watch — reel', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Vertical 9:16 product reel, lit like a studio pack-shot.' },
    { id: 'headphones', title: 'Wireless headphones', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'wide', note: 'Macro product ad: touch controls, material close-ups.' },
    { id: 'lipsync', title: 'Podcast host', cat: 'Characters', model: 'Lipsync-2 Pro', kind: 'video', shape: 'wide', note: 'Generated presenter, lip-synced to a separate voice track.' },
    { id: 'bank-reel', title: 'Bank — Instagram reel', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Surreal storyboard concept for a fintech campaign.' },
    { id: 'king', title: 'The battle-weary king', cat: 'Cinematic', model: 'Kling 2.5', kind: 'video', shape: 'wide', note: 'Photoreal character shot from a structured JSON prompt.' },
    { id: 'micellar', title: 'Skincare — micellar water', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'UGC-style beauty ad, product held consistent across frames.' },
    { id: 'truck', title: 'Pickup in the desert', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'wide', note: 'Automotive spot — tracking shot, heat haze, dust trail.' },
    { id: 'camille', title: "Camille's day", cat: 'Characters', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'One character across four atmospheres — identity held shot to shot.' },
    { id: 'fortress', title: 'Fortress entrance', cat: 'Cinematic', model: 'Kling 2.6', kind: 'video', shape: 'wide', note: 'Post-apocalyptic world establishing shot; keyframe from Nano Banana Pro.' },
    { id: 'jeans', title: 'Flared jeans — street', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Fashion reel; garment fit and fabric motion.' },
    { id: 'monologue', title: 'Oil worker monologue', cat: 'Characters', model: 'Veo 3', kind: 'video', shape: 'wide', note: 'Dialogue scene with native audio — performance, not just motion.' },
    { id: 'surreal', title: 'Creation, in sand', cat: 'Cinematic', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Animated surreal storyboard for an Instagram series.' },
    { id: 'trainers', title: 'Running trainers', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'wide', note: 'Footwear spot — low tracking angle down a corridor.' },
    { id: 'reel-story', title: 'City story — reel', cat: 'Characters', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Instagram reel ad storyboard, generated shot by shot.' },
    { id: 'kling-real', title: 'Skydive POV', cat: 'Cinematic', model: 'Kling O3', kind: 'video', shape: 'wide', note: 'High-motion realism test: exit from the aircraft door.' },
    { id: 'malt', title: 'Malt drink — UGC', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'Talking-to-camera beverage ad.' },
    { id: 'tv-story', title: 'TV — storyboard', cat: 'Spec ads', model: 'Veo 3 · Flow', kind: 'video', shape: 'wide', note: 'Consumer-electronics storyboard animated into a spot.' },
    { id: 'travel', title: 'Trip planner', cat: 'Product', model: 'Veo 3 · Flow', kind: 'video', shape: 'tall', note: 'App-style explainer: booking a trip, then living it.' },
    { id: 'vodka', title: 'Chocolate vodka', cat: 'Spec ads', model: 'Kling 2.6', kind: 'video', shape: 'wide', note: 'Drinks spot from campaign metadata JSON — brand, product, style.' },
    { id: 'heatwave', title: 'European heatwave', cat: 'Characters', model: 'AI video', kind: 'video', shape: 'tall', note: 'Editorial social clip — mood, wardrobe, light.' },
    { id: 'hf-1', title: 'Ember battle', cat: 'Cinematic', model: 'Higgsfield', kind: 'video', shape: 'wide', note: 'Action beat with particle-heavy lighting.' },
    { id: 'gameplay', title: 'Game world flythrough', cat: 'Cinematic', model: 'AI video', kind: 'video', shape: 'tall', note: 'Environment concept, game-trailer style.' },
    { id: 'tasker-promo', title: 'Tasker — launch promo', cat: 'Product', model: 'Veo 3 · Flow', kind: 'video', shape: 'wide', note: 'Launch video for my own Chrome extension.' },
    { id: 'aura', title: 'AURA — home appliance', cat: 'Spec ads', model: 'AI video', kind: 'video', shape: 'wide', note: 'Kitchen lifestyle commercial.' },
    { id: 'veo-animate', title: 'Harbour moment', cat: 'Characters', model: 'Veo 3', kind: 'video', shape: 'wide', note: 'Still image animated into a short scene.' },

    { id: 'promo3', title: 'Jogging shoe — promo', cat: 'Images', model: 'Nano Banana 2', kind: 'image', shape: 'wide', note: 'Ad creative with in-image typography and offer.' },
    { id: 'gen1', title: 'Warrior portrait', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'wide', note: 'Character key art.' },
    { id: 'promo1', title: 'Shoe promo — track', cat: 'Images', model: 'Nano Banana 2', kind: 'image', shape: 'wide', note: 'Same product, new scene and copy — a scalable ad set.' },
    { id: 'pilot', title: 'Pilot, departures', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'wide', note: 'Photoreal editorial frame.' },
    { id: 'promo2', title: 'Shoe promo — unboxing', cat: 'Images', model: 'Nano Banana 2', kind: 'image', shape: 'wide', note: 'Variant three of the ad set.' },
    { id: 'f20', title: 'Trading floor', cat: 'Images', model: 'Image gen', kind: 'image', shape: 'wide', note: 'Freelance explainer-video frame.' },
];

/* Interactive 3D worlds generated with World Labs Marble. */
export const MARBLE_WORLDS = [
    '0007ca41-6e04-47a7-b3cf-f4c2c9f372d5',
    'c79cfa02-265e-4aad-8c2e-bfae9fd8a22e',
    'eaf7a6be-601c-4cf2-9af2-388bfad7271e',
    '0a6c848f-6a23-4f41-811e-e00c12ab9b97',
    '00eee396-d19b-4063-afd2-8abe74de30cc',
    '4846b76b-f426-4380-863d-c8479a8277aa',
    '11db85f7-ed8f-4a23-81ab-189c3f872a9b',
];
