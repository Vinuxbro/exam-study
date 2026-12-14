/* Extra question pool, part 1. One question per line: question | right answer | wrong | wrong | wrong | why (optional).
   Questions are ADDED to the end of each module's quiz, so saved mistakes keep pointing at the right question.
   Always add new lines at the bottom of a module's list. */
window.POOL_ADD = window.POOL_ADD || {};
window.MUST = window.MUST || {};

// ---------------- POST-PRODUCTION ----------------
POOL_ADD.post = `
Which is the correct order of the 5 stages of production? | Development → Pre-production → Production → Post-production → Distribution | Pre-production → Development → Production → Distribution → Post-production | Development → Production → Pre-production → Post-production → Distribution | Production → Pre-production → Post-production → Development → Distribution | Development comes first and distribution comes last.
The three basic steps of AV production are: | Pre-production, production, post-production | Ingest, edit, export | Planning, budgeting, marketing | Script, rehearsal, broadcast
Which list gives the five core post-production steps? | Editing, sound design & music, VFX, mixing, colour grading | Casting, shooting, editing, printing, selling | Budget, script, location, costume, props | Ingest, logging, rehearsal, lighting, delivery
The four steps of the DPP file-based workflow are: | Planning, rushes management, post-production, delivery | Shooting, editing, mixing, marketing | Offline, online, grading, archive | Ingest, transcode, encode, decode
Copying camera cards with a checksum makes sure that: | The copy is exactly the same as the original | The file becomes smaller | The colours are corrected | The sound is synced | A checksum verifies the copy, so cards can be wiped safely.
In the 3-2-1 rule, the "1" means: | One copy kept off-site | One backup a week | One person in charge | One type of hard drive
Grading S-Log3 footage for HD television normally converts it to: | Rec.709 | CMYK | MPEG-2 | Grayscale
"Manual confirmation" in post-production means: | Checking and approving edits yourself before finalising | Typing the script by hand | Signing a contract with the client | Using a mouse instead of shortcuts
Which document guides an ADR recording session? | Cue sheet | Call sheet | Mood board | Floor plan | Spot lines → cue sheet → record to picture → edit and sync.
What is the correct ADR process? | Spot lines → cue sheet → record to picture → edit/sync | Record to picture → spot lines → grade → export | Cue sheet → mix → shoot → spot lines | Edit/sync → record → cue sheet → spot lines
A textless version of a programme is: | The picture without titles or on-screen text | A version without dialogue | The script without stage directions | A version without music | It lets other countries add titles in their own language.
Checking spelling of titles, credits and legal clearances is: | Editorial QC | Technical QC | Colour grading | Logging
Checking loudness, sync, dropouts and black frames is: | Technical QC | Editorial QC | Offline editing | Scheduling
The usual approval chain is: | Editor → director → producer → client/broadcaster | Client → editor → assistant → director | Producer → colourist → editor → audience | Broadcaster → director → editor → producer
Which item should be in an outsourcing contract? | Number of revisions and overtime cost | The editor's favourite software | The actors' costume sizes | The weather forecast for the shoot | Also: deliverables, deadlines, copyright, payment, confidentiality, file handover.
Agreements in post-production are needed for rights management, responsibilities and: | Distribution and usage approval | Choosing camera lenses | Casting extras | Rehearsal times
"The Horse in Motion" (1878) was made by: | Eadweard Muybridge | Louis Le Prince | D.W. Griffith | Walter Murch
"Roundhay Garden Scene" (1888) was made by: | Louis Le Prince | Eadweard Muybridge | Edwin S. Porter | Thomas Edison
Digital non-linear editing (NLE) appeared in the: | Late 1980s–early 1990s | 1920s | 1950s | 2010s
Walter Murch is known as a(n): | Editor and sound designer | Costume designer | Camera inventor | Make-up artist
Cleaning dialogue tracks and removing noise is the job of the: | Sound editor | Colourist | Animator | Delivery coordinator
Which software is mainly used by a colourist? | DaVinci Resolve or Baselight | Microsoft Word | Pro Tools | Photoshop
Replacing a green screen and removing unwanted objects is the job of the: | VFX artist | Composer | Foley artist | Assistant director
The version an editor prepares before hearing the director's feedback is the: | Editor's cut | Final master | Director's cut | Picture lock
The first version of a film, with shots in order but little attention to pacing, is the: | Rough cut | Fine cut | Final master | Preview copy
In the fine cut the focus shifts to: | Timing, rhythm and scene transitions | Copying camera cards | Choosing the cast | Final loudness checks
Pictures arranged in logical order to create meaning or motion, without sound, is a: | Picture sequence format | Stem mix | M&E track | Call sheet
Converting a media file from one format or quality to another is: | Transcoding | Logging | Conforming | Spotting
Codec is short for: | Coder-decoder | Colour-decoder | Copy-deck | Code-correction
Turning encoded data back into a usable form is: | Decoding | Encoding | Ingesting | Rendering
1080p is also called: | Full HD | HD ready (720) | 2K cinema | 4K UHD
4K UHD has a resolution of: | 3840 × 2160 | 1920 × 1080 | 1280 × 720 | 2048 × 1080
2K (about 2048 × 1080) is mainly used for: | Digital cinema projection | Mobile phone video | Radio programmes | CCTV
Online editing means: | Making the final cut with high-resolution footage | Editing on a website | Editing with proxies | Uploading to YouTube
Which comes LAST in the post-production workflow? | Distribution & delivery | Sound | Colour grading | Ingest
A post-production schedule is best planned by: | Working backwards from the delivery date | Starting with the budget and ignoring dates | Waiting until shooting ends | Copying the actors' diary | Add buffer time for revisions.
Why is buffer time added to a post schedule? | To allow for revisions and delays | To increase file size | To reduce picture quality | To give the actors a break
Which person plans and controls the whole post process: schedule, budget, people and delivery? | Post-production supervisor | Foley artist | Camera operator | Online editor
Which is part of the post supervisor's media management duty? | Naming, folders and 3-2-1 backup | Writing the score | Directing the actors | Painting the set
Who combines dialogue, music and effects into the final mix? | Re-recording mixer | Data wrangler | Colourist | Post producer
A call sheet belongs to: | Production – daily shooting details | Archive – file storage | Distribution – ticket sales | Music – score pages
Which programme type has huge footage and a story built in the edit? | Documentary | News bulletin | Weather report | Station logo
`;
MUST.post = [
  ['Definition', 'Post-production = all creative and technical work after principal photography, turning raw footage into the finished programme.'],
  ['5 stages', 'Development → Pre-production → Production → Post-production → Distribution.'],
  ['5 core post steps', 'Editing · Sound design & music · VFX · Mixing · Colour grading.'],
  ['DPP workflow', 'Planning → Rushes management → Post-production → Delivery.'],
  ['Stages of the cut', 'Assembly → Rough cut → Fine cut → Picture lock. After lock: sound, VFX, colour.'],
  ['3-2-1 backup', '3 copies, 2 media types, 1 off-site.'],
  ['Schedule first, budget next', 'The schedule shows how many days of people and suites you must pay for.'],
  ['Post supervisor duties', 'Planning, budget, scheduling, people, equipment, media management, communication, QC.'],
  ['Sound terms', 'ADR = re-recorded dialogue · Foley = everyday sounds in sync · Stems = separate sub-mixes · M&E = no dialogue, for dubbing.'],
  ['Correction vs grading', 'Correction = technical, match and fix. Grading = creative, mood and look.'],
  ['QC', 'Technical: levels, loudness (−23 LUFS), sync, black frames, format. Editorial: spelling, credits, clearances.'],
  ['Outsourcing contract', 'Deliverables, deadlines, revisions, work-for-hire copyright, payment, confidentiality, file handover.'],
  ['Plan format', 'Overview → people → equipment → software → workflow → detailed phases → schedule (Gantt) → delivery & QC → budget.'],
];

// ---------------- AUDIO ----------------
POOL_ADD.audio = `
Sound cannot travel through: | A vacuum | Water | Steel | Air | Sound needs a medium with particles.
The high-pressure part of a sound wave is called: | Compression | Rarefaction | Refraction | Resonance
Sound below 20 Hz is called: | Infrasound | Ultrasound | Sub-bass | White noise
The speed of sound in air is about: | 343 m/s | 34 m/s | 3 × 10⁸ m/s | 1500 m/s
Sound travels fastest in: | Solids | Air | Vacuum | Liquids
The tone colour that makes a flute sound different from a clarinet is: | Timbre | Pitch | Phase | Period
If frequency goes up, the wavelength: | Gets shorter | Gets longer | Stays the same | Becomes zero | λ = v ÷ f.
The period of a 100 Hz wave is: | 0.01 s | 100 s | 1 s | 0.1 s | T = 1 ÷ f = 1 ÷ 100.
The threshold of hearing is: | 0 dB SPL | 60 dB SPL | 85 dB SPL | 130 dB SPL
The threshold of pain is about: | 130 dB | 60 dB | 85 dB | 20 dB
Which tube equalises pressure in the middle ear? | Eustachian tube | Ear canal | Cochlea | Auditory nerve
The snail-shaped, fluid-filled part of the ear is the: | Cochlea | Pinna | Stapes | Eardrum
Balance is controlled by the: | Semicircular canals | Ossicles | Pinna | Ear canal
We locate the direction of a sound using: | Time and level differences between two ears | The size of the eardrum | Only the loudness | The colour of the source
Many reflections that blend together are called: | Reverberation | Echo | Refraction | Absorption
Bending of sound when it passes into air of a different temperature is: | Refraction | Diffraction | Reflection | Interference
An object vibrating strongly at its natural frequency is: | Resonance | Absorption | Phase | Clipping
Soft materials such as curtains and foam mainly cause: | Absorption | Reflection | Resonance | Refraction
Equal-loudness curves are also called: | Fletcher–Munson curves | Bell curves | Polar patterns | Waveforms
A microphone is a transducer that converts: | Sound into an electrical signal | Electricity into sound | Light into sound | Digital into analogue
A dynamic microphone works with a: | Coil moving in a magnetic field | Charged capacitor plate | Laser beam | Crystal oscillator
Which microphone is warm, fragile and normally figure-8? | Ribbon | Dynamic | Boundary | Lavalier
Which pattern picks up equally from all directions? | Omnidirectional | Cardioid | Shotgun | Figure-8
A bidirectional microphone rejects sound from the: | Sides | Front | Back | Front and back
Pin 1 of an XLR connector is: | Ground | Hot (+) | Cold (−) | Phantom switch | Pin 2 is hot, pin 3 is cold.
Which connector is unbalanced? | RCA | XLR | TRS used as balanced mono | AES/EBU XLR
Professional line level is: | +4 dBu | −10 dBV | −60 dBu | +48 V
Which signal level is the lowest? | Mic level | Line level | Speaker level | Amplifier output
The PFL/Solo button lets you: | Listen to one channel without changing the output | Mute every channel | Record to disk | Add reverb
A post-fader aux is usually used for: | Effects such as reverb | Monitor (foldback) mixes | Phantom power | Gain staging
The pad switch on a mixer channel: | Reduces a very loud input signal | Boosts the bass | Turns on 48 V | Pans the sound left
Compressor "threshold" is the: | Level above which compression starts | Speed of compression | Amount of make-up gain | Number of inputs
With a 4:1 ratio, 8 dB over the threshold comes out as: | 2 dB over | 4 dB over | 8 dB over | 32 dB over | 8 ÷ 4 = 2.
Which amplifier class is very efficient and light? | Class D | Class A | Class B | Class AB
An active speaker has: | A built-in amplifier | No cables at all | Only a woofer | A microphone inside
Quadraphonic sound uses: | Four channels and four speakers | Two channels | Six speakers | One channel
A body moving back and forth about a mean position shows: | Oscillation | Rotation | Refraction | Compression ratio
Maximum distance from the mean position is the: | Amplitude | Frequency | Period | Phase
In SHM the restoring force is proportional to the: | Displacement | Time | Loudness | Temperature
Which band contains most of human speech? | Midrange (500 Hz–2 kHz) | Sub-bass | Brilliance | Infrasound
`;
MUST.audio = [
  ['What is sound?', 'A vibration that travels as a longitudinal pressure wave through a medium. Compression + rarefaction = one cycle.'],
  ['Formulas', 'v = f × λ · T = 1/f · speed in air ≈ 343 m/s (1130 ft/s).'],
  ['Properties', 'Frequency → pitch · Amplitude → loudness · Timbre → tone colour · Phase → cancellation.'],
  ['Hearing', '20 Hz–20 kHz. 85 dBA long exposure damages hearing; pain ≈ 130 dB.'],
  ['Ear', 'Outer (pinna, canal, eardrum) → Middle (malleus, incus, stapes) → Inner (cochlea, hair cells) → auditory nerve.'],
  ['7 bands', 'Sub-bass 20–60 · Bass 60–250 · Low mid 250–500 · Mid 500–2k · Upper mid 2–4k · Presence 4–6k · Brilliance 6–20k.'],
  ['Microphones', 'Dynamic = coil, rugged, no power. Condenser = capacitor, +48 V, detailed. Ribbon = warm, fragile.'],
  ['Polar patterns', 'Omni · Cardioid · Super/hypercardioid · Figure-8 · Shotgun.'],
  ['Balanced cable', 'Two signals, one inverted, plus shield → noise cancels. XLR: 1 ground, 2 hot, 3 cold.'],
  ['Mixer channel', 'Input → gain → HPF → insert → EQ → pre-aux → fader → post-aux → pan/routing.'],
  ['Compressor vs limiter', 'Compressor reduces level above threshold by a ratio. Limiter = 10:1 to ∞:1, a brick wall.'],
  ['Sound fields', 'Mono 1 · Stereo 2 · Quadraphonic 4 · 5.1 = five speakers + subwoofer.'],
];

// ---------------- ENGLISH ----------------
POOL_ADD.english = `
Which sentence is correct? | She edits the news every day. | She edit the news every day. | She is edit the news every day. | She editing the news every day. | Present simple with he/she/it takes -s.
Choose the correct sentence: "Look! The crew ___ the lights." | is setting up | sets up | set up yesterday | has set up tomorrow | "Look!" shows it is happening now.
"We ___ the edit already." | have finished | finished tomorrow | are finish | finishing | "Already" → present perfect.
"They ___ the scene yesterday." | shot | have shot | shoot | shooted | "Yesterday" → past simple. Shoot – shot – shot.
"I ___ when the power failed." | was editing | am editing | edit | have edited
"The show ___ before we arrived." | had started | has started | starts | is starting | The earlier of two past actions → past perfect.
"The programme ___ at 8 p.m. tomorrow." | will air | aired | has aired | was airing
Passive of "The crew records the show." | The show is recorded by the crew. | The show was recorded by the crew. | The show records by the crew. | The show is recording by the crew.
Passive of "They have edited the film." | The film has been edited. | The film was edited. | The film is being edited. | The film had edited.
Passive of "They will broadcast the match." | The match will be broadcast. | The match is broadcast. | The match will broadcast. | The match has been broadcast.
Passive of "They are repairing the camera." | The camera is being repaired. | The camera is repaired. | The camera was repaired. | The camera has repaired.
The passive voice is most useful when: | The action matters more than who did it | You want to sound angry | The sentence has no verb | You are giving a command
Reported speech: "I will call you tomorrow," she said. | She said that she would call me the next day. | She said that she will call me tomorrow. | She says she called me the day before. | She said that I would call her tomorrow.
Reported speech: "Where is the camera?" he asked. | He asked where the camera was. | He asked where was the camera. | He asked where is the camera. | He asked that the camera was where. | No question word order in reported questions.
Reported speech: "Are you ready?" she asked me. | She asked if I was ready. | She asked was I ready. | She asked that I am ready. | She asked are you ready.
Reported command: "Switch off the lights," he said. | He told us to switch off the lights. | He told us switch off the lights. | He said us to switch off the lights. | He told to us switching off the lights.
In reported speech "yesterday" becomes: | the day before | the next day | that day | today
In reported speech "here" becomes: | there | this | then | near
Choose the right article: "She is ___ editor." | an | a | the one | no article | Vowel sound → an.
Choose the right article: "___ sun is very bright today." | The | A | An | No article | There is only one sun.
Choose the right article: "___ MP3 file" | an | a | the only | no article | M is said "em" – a vowel sound.
"The meeting is ___ Monday." | on | in | at | by the
"The bulletin starts ___ 7 p.m." | at | on | in | of
"The festival is ___ December." | in | on | at | to
"The crew is waiting ___ the studio gate." | at | in | on | of
"The news ___ on at 8." | is | are | were | have been | "News" is singular.
"The cameras ___ in the van." | are | is | was | has
"Neither of the students ___ late." | is | are | were been | have | "Neither of" takes a singular verb.
"We have waited ___ two hours." | for | since | from | during of | For + length of time; since + starting point.
A letter that starts "Dear Mr Perera" ends with: | Yours sincerely | Yours faithfully | Good luck | Yours lovingly | Named person → sincerely.
In a formal letter, the subject line comes: | After the salutation | Before your address | After the signature | At the very end
The main parts of a report, in order, are: | Title, introduction, findings, conclusion, recommendations | Greeting, story, joke, goodbye | Signature, date, body, title | Recommendations, findings, title, introduction
A topic sentence: | Gives the main idea of a paragraph | Is always a question | Ends the essay | Lists the references
The introduction of an essay should contain: | A hook and a thesis statement | All the examples | The recommendations only | The writer's address
A notice must clearly tell: | What, when, where and who | Only the writer's opinion | The full history | A list of references
The past participle (V3) of "write" is: | written | wrote | writed | writing
The past participle (V3) of "cut" is: | cut | cutted | cutten | cutting
A summary should: | Give main points only, in your own words | Copy full paragraphs | Add your own examples | Be longer than the passage
`;
MUST.english = [
  ['Signal words', 'every day → simple · now → continuous · already/yet/since/for → perfect · yesterday/ago → past simple.'],
  ['Passive', 'Object + be (right tense) + V3 + by agent. They will broadcast it → It will be broadcast.'],
  ['Reported speech', 'One tense back: is→was, will→would, can→could, have done→had done.'],
  ['Time words', 'now→then · today→that day · tomorrow→the next day · yesterday→the day before · here→there.'],
  ['Reported questions', 'No question order: He asked where the camera was. Yes/no → if.'],
  ['Articles', 'a + consonant sound (a university) · an + vowel sound (an hour, an MP3) · the + specific.'],
  ['Prepositions of time', 'at 8 p.m. · on Monday / 15th December · in December / 2026.'],
  ['Agreement', 'The news is… · Each of the students has… · Neither of them is…'],
  ['Formal letter', 'Your address → date → their address → Dear Sir/Madam → subject → body → Yours faithfully → signature.'],
  ['Sir/Madam or name?', 'Dear Sir/Madam → Yours faithfully. Dear Mr Perera → Yours sincerely.'],
  ['Report', 'Title → introduction → findings → conclusion → recommendations. Formal, often passive.'],
  ['Essay', 'Introduction (hook + thesis) → 3 body paragraphs (topic sentence, explanation, example) → conclusion.'],
];

// ---------------- EDITING ----------------
POOL_ADD.editing = `
Editing is best defined as: | Selecting, arranging and joining shots and sound to tell a story | Adding colour to film | Recording sound on location | Writing the screenplay
The editor is often called the: | Third writer | Second director | First critic | Silent producer
Smooth, "invisible" editing that keeps time and space logical is: | Continuity editing | Montage editing | Linear editing | Concept editing
Walter Murch gives "Story" a weight of about: | 23% | 51% | 10% | 4% | Emotion 51, Story 23, Rhythm 10, Eye-trace 7, 2D plane 5, 3D space 4.
The main weakness of linear editing is: | A change early on means redoing everything after it | It needs a fast computer | It has no sound | It cannot use cuts
An assemble edit records: | Video, audio and control track together | Audio only | Titles only | Video without control track
A/B roll editing was used to make: | Dissolves between two sources | Louder sound | Smaller files | Subtitles
A politician speaking followed by a herd of sheep is a: | Concept edit | Form edit | Action edit | Screen position edit
An edit that keeps a person walking left to right in both shots is a: | Screen position edit | Form edit | Concept edit | Wipe
An edit that combines two or more types is a: | Combined edit | Double cut | Cross dissolve | Split edit only
Crossing the 180° line can be hidden with a: | Neutral shot or cutaway | Faster frame rate | Louder music | Higher bit rate
A character looks off-screen, then we see what they see. This is: | Eyeline match | Form match | Jump cut | Cross-cutting
A master shot is: | One wide shot covering the whole scene | The last shot of the film | A close-up of the hero | A shot without sound
A cutaway is useful because it: | Hides cuts and compresses time | Makes the file smaller | Removes noise | Adds control track
Leaving out unimportant time is called: | Ellipsis | Flashback | Superimposition | Montage of attraction
Soviet montage (collision of shots) is linked with: | Eisenstein | Griffith | Hitchcock | Murch
Which transition usually starts or ends a programme? | Fade from/to black | Wipe | Jump cut | Page turn
A DVE can be used for: | Picture-in-picture and squeeze effects | Recording dialogue | Focusing a lens | Balancing audio
A half-dissolve showing two images at once is a: | Superimposition | Wipe | Smash cut | Split screen
A luminance key cuts out by: | Brightness | Colour | Shape | Sound level
An upstream key (USK) is: | Part of the M/E bank and moves with the transition | Always on top of the final output | Only for audio | Added after transmission
A medium close-up (MCU) frames the subject from the: | Chest up | Knees up | Waist up | Eyes only
An extreme long shot is mainly used to: | Establish the location | Show emotion | Show small details | Hide a jump cut
A tilted camera that suggests unease is a: | Dutch angle | High angle | Bird's-eye view | POV shot
Space left in front of a person's face is: | Looking (nose) room | Headroom | Title safe | Negative lead
The Preview/Preset bus on a switcher shows: | The source that goes on air next | What is on air now | Only graphics | The audio meter
FTB on a vision mixer means: | Fade to black | Focus the background | File transfer box | Frame time base
In intra-frame compression: | Each frame is compressed on its own | Only differences between frames are stored | Sound is removed | Frames are deleted
Which codec is designed for editing rather than delivery? | ProRes | H.264 | H.265 | MP3
Live streaming to YouTube usually uses the protocol: | RTMP | SMTP | FTP | HTTPS forms only
An adjustment layer: | Applies effects to every layer below it without changing the footage | Deletes clips | Stores audio | Changes the frame rate of the project
Title-safe margins protect: | Text and subtitles from being cut off on TV | Files from viruses | Audio from clipping | Cameras from damage
Dividing one clip into two parts, for example to insert B-roll, is: | Split | Trim | Slide | Render
Cinema normally uses a frame rate of: | 24 fps | 60 fps | 15 fps | 100 fps
TV in Sri Lanka (PAL region) normally uses: | 25 fps | 24 fps | 29.97 fps | 60 fps
Instagram's square format has the aspect ratio: | 1:1 | 4:3 | 16:9 | 9:16
A sound bridge: | Carries sound from one scene into the next | Connects two microphones | Is a type of wipe | Removes noise
The last step of the editing workflow is: | Export | Import | Rough cut | Organise
`;
MUST.editing = [
  ['Definition', 'Selecting, arranging and joining shots and sound to tell a story with meaning, pace and rhythm.'],
  ['5 types of edit', 'Action · Screen position · Form (match) · Concept · Combined.'],
  ['180° and 30° rules', 'Stay on one side of the line. Move at least 30° between shots, or you get a jump cut.'],
  ['J-cut / L-cut', 'J = next sound comes first. L = old sound continues over the new picture.'],
  ['Transitions', 'Cut · Dissolve · Fade · Wipe · DVE · Superimpose.'],
  ['Linear vs non-linear', 'Linear = tape, in order, hard to change. NLE = files, random access, undo.'],
  ['Stages', 'Assembly → Rough cut → Fine cut → Picture lock.'],
  ['Murch\'s Rule of Six', 'Emotion 51 · Story 23 · Rhythm 10 · Eye-trace 7 · 2D plane 5 · 3D space 4.'],
  ['Keys', 'Luminance = brightness. Chroma = colour. USK moves with the shot; DSK stays on top (logos).'],
  ['Shot sizes', 'ELS · LS · MLS (knees) · MS (waist) · MCU (chest) · CU (face) · ECU (eyes).'],
  ['CCU', 'Remote control of iris, black level, gain and colour so all cameras match.'],
  ['Cut / trim / split', 'Cut = change clip. Trim = shorten the ends. Split = divide one clip in two.'],
  ['Frame rates', '24 cinema · 25/30 TV · 60 sport and slow motion.'],
];

// ---------------- BROADCASTING ----------------
POOL_ADD.broadcast = `
The speed of electromagnetic waves is: | 3 × 10⁸ m/s | 343 m/s | 3 × 10⁶ m/s | 1500 m/s
Electromagnetic waves are: | Transverse and need no medium | Longitudinal and need air | Sound waves | Only found in cables
The wavelength of a 600 MHz signal is: | 0.5 m | 5 m | 1 m | 2 m | λ = 3×10⁸ ÷ 6×10⁸ = 0.5 m.
The wavelength of a 100 MHz FM signal is: | 3 m | 0.3 m | 30 m | 1 m | λ = 3×10⁸ ÷ 1×10⁸ = 3 m.
VHF covers: | 30–300 MHz | 300 MHz–3 GHz | 3–30 GHz | 3–30 kHz
UHF covers: | 300 MHz–3 GHz | 30–300 MHz | 3–30 GHz | 30–300 kHz
Satellite and microwave links mainly use: | SHF (3–30 GHz) | VHF | MF | LF
One complete TV picture is called a: | Frame | Field | Line | Burst
A field in interlaced scanning contains: | Half the lines of a frame | All the lines of a frame | Two frames | Only the sound
The field rate in System B/G is: | 50 fields per second | 25 fields per second | 60 fields per second | 100 fields per second
Why is interlaced scanning used? | To reduce flicker without extra bandwidth | To improve the sound | To make the picture wider | To remove colour
System G channels (UHF) are ___ wide. | 8 MHz | 7 MHz | 6 MHz | 5 MHz
System B channels (VHF) are ___ wide. | 7 MHz | 8 MHz | 6 MHz | 10 MHz
The sound carrier is above the vision carrier by: | 5.5 MHz | 1.25 MHz | 8 MHz | 4.43 MHz
The active part of one scanning line is about: | 52 µs | 12 µs | 64 µs | 25 µs | 52 active + 12 blanking = 64 µs.
Horizontal blanking lasts about: | 12 µs | 52 µs | 64 µs | 20 ms
The colour burst is carried in the: | Back porch of horizontal blanking | Sound carrier | Active picture | Vertical sync only
Teletext and test signals are placed in the: | Vertical blanking interval | Sound carrier | Colour burst | Horizontal active line
Red + Green light gives: | Yellow | Cyan | Magenta | White
Green + Blue light gives: | Cyan | Yellow | Magenta | Black
The primaries of subtractive mixing are: | Cyan, magenta, yellow | Red, green, blue | Red, yellow, blue | Black, white, grey
The luminance equation is: | Y = 0.30R + 0.59G + 0.11B | Y = 0.59R + 0.30G + 0.11B | Y = 0.11R + 0.59G + 0.30B | Y = R + G + B
Which colour bar has the lowest luminance (not black)? | Blue (0.11) | Red (0.30) | Green (0.59) | Cyan (0.70)
The luminance of the green bar is: | 0.59 | 0.30 | 0.11 | 0.89
Sri Lanka's analogue colour system was: | PAL | NTSC | SECAM | ATSC
NTSC uses: | 525 lines, 60 fields | 625 lines, 50 fields | 1080 lines, 25 frames | 405 lines, 50 fields
Analogue TV pictures are transmitted using: | Vestigial sideband AM | FM | COFDM | QAM
The vestigial sideband is used to: | Save bandwidth | Improve the sound | Add subtitles | Encrypt the signal
Picture carrier = lower channel edge + | 1.25 MHz | 5.5 MHz | 8 MHz | 0.5 MHz
A UHF channel covers 582–590 MHz. The picture carrier is: | 583.25 MHz | 587.50 MHz | 588.75 MHz | 582.00 MHz | 582 + 1.25.
Sri Lanka adopted which digital terrestrial standard? | ISDB-T | ATSC | DTMB | DVB-C
Digital reception that is perfect and then suddenly fails is the: | Cliff effect | Ghosting effect | Snow effect | Rain effect
DVB-S is used for: | Satellite | Cable | Terrestrial | Mobile phones
Compression that removes redundancy inside one frame is: | Spatial (intra-frame) | Temporal (inter-frame) | Lossless audio | Modulation
A satellite device that receives, changes frequency and amplifies is a: | Transponder | Modem | Encoder | Femtocell
Signal loss in satellite TV during heavy rain is called: | Rain fade | Ghosting | Flicker | Handover
Passing a call from one cell to another as the user moves is: | Handover | Uplink | Frequency reuse | Roaming charge
Using the same frequency in cells that are not next to each other is: | Frequency reuse | Handover | Interlacing | Multiplexing
A cell covering kilometres in rural areas is a: | Macrocell | Picocell | Femtocell | Microcell
SMS and GSM came with: | 2G | 1G | 3G | 4G
`;
MUST.broadcast = [
  ['Wave formula', 'c = f × λ, c = 3 × 10⁸ m/s. 600 MHz → 0.5 m.'],
  ['System B/G', '625 lines · 25 frames · 50 fields · interlaced 2:1 · B = 7 MHz, G = 8 MHz.'],
  ['Line calculation', '625 × 25 = 15,625 lines/s → 1 ÷ 15,625 = 64 µs (52 active + 12 blanking).'],
  ['Frame, field, line', 'Line = one horizontal sweep. Field = half the lines. Frame = full picture.'],
  ['Blanking', 'Hides the retrace, carries sync pulses and colour burst.'],
  ['Luminance', 'Y = 0.30R + 0.59G + 0.11B → Yellow 0.89, Cyan 0.70, Magenta 0.41.'],
  ['Colour mixing', 'Additive RGB: R+G yellow, G+B cyan, R+B magenta. Subtractive CMY for print.'],
  ['Carriers', 'Picture = lower edge + 1.25 MHz. Sound = picture + 5.5 MHz. Ch 33: 567.25 and 572.75.'],
  ['Modulation', 'Picture = VSB AM · Sound = FM · Digital = COFDM.'],
  ['Digital standards', 'DVB-T (Europe) · ATSC (USA) · ISDB-T (Japan, Sri Lanka) · DTMB (China).'],
  ['1080i vs 1080p', 'i = two fields per frame, less bandwidth. p = all lines at once, smoother.'],
  ['Satellite', 'Uplink = earth → satellite. Downlink = satellite → earth. Orbit 35,786 km.'],
  ['Compression', 'H.265 is about 50% better than H.264. More channels, less storage, HD/4K possible.'],
  ['Mobile', 'Cells: macro → micro → pico → femto. 1G voice · 2G SMS · 3G internet · 4G LTE · 5G low delay.'],
];

// ---------------- ICT ----------------
POOL_ADD.ict = `
The cell in column B, row 3 is written as: | B3 | 3B | B-3 | (B,3)
Every Excel formula starts with: | = | # | @ | :
In =A1+B1*2 Excel calculates first: | B1*2 | A1+B1 | A1*2 | Left to right
The operator that joins text is: | & | + | % | ^
The error #REF! means: | A cell used in the formula was deleted | The column is too narrow | The function name is misspelt | Division by zero
The error #N/A usually appears when: | A lookup value is not found | Text is too long | The file is locked | The cell is empty
"####" in a cell means: | The column is too narrow | The formula is wrong | The value is zero | The cell is protected
Which is a mixed reference? | $A1 | $A$1 | A1 | Sheet2!A1
The formula =B2*$E$1 copied one row down becomes: | =B3*$E$1 | =B3*$E$2 | =B2*$E$1 | =C2*$E$1
Copying =A1+B1 one column to the right gives: | =B1+C1 | =A2+B2 | =A1+B1 | =$A$1+$B$1
Which formula gives the highest mark? | =MAX(B2:B10) | =HIGH(B2:B10) | =TOP(B2:B10) | =RANK(B2:B10)
=COUNT(A1:A5) on a list of 3 numbers and 2 names gives: | 3 | 5 | 2 | 0 | COUNT counts numbers only; COUNTA would give 5.
=ROUND(12.3456,2) gives: | 12.35 | 12.34 | 12.3 | 12
Which counts how many students have "Pass" in D2:D20? | =COUNTIF(D2:D20,"Pass") | =SUMIF(D2:D20,"Pass") | =COUNT("Pass") | =IF(D2:D20,"Pass")
The correct order of SUMIF arguments is: | range, criteria, sum_range | sum_range, criteria, range | criteria, range, sum_range | range, sum_range, criteria
=IF(AND(B2>=40,C2>=40),"Pass","Fail") with B2=60 and C2=35 gives: | Fail | Pass | 35 | Error | AND needs both conditions to be true.
=IF(OR(B2>=40,C2>=40),"Pass","Fail") with B2=60 and C2=35 gives: | Pass | Fail | 60 | Error
VLOOKUP searches for the value in the ___ column of the table. | First | Last | Second | Any
FALSE as the last part of VLOOKUP means: | Exact match | Approximate match | Hide the result | Sort descending
Why is $E$2:$E$20 absolute inside RANK? | So the range does not shift when copied | To make it faster | To hide the range | To sort the list
=LEFT("Kandy",3) gives: | Kan | ndy | 3 | Kandy3
=LEN("Media") gives: | 5 | 4 | Media | 6
Which function shows today's date? | =TODAY() | =DATE() | =DAY() | =TIME()
Colouring cells automatically by their value is: | Conditional formatting | Data validation | Filtering | Freeze panes
Data bars, colour scales and icon sets belong to: | Conditional formatting | Charts | Sorting | Page layout
Rows hidden by a filter are: | Still in the sheet, not deleted | Permanently deleted | Moved to a new sheet | Changed to zero
The best chart to show a trend over time is a: | Line chart | Pie chart | Bubble chart | Radar chart
Keeping headings visible while scrolling uses: | Freeze panes | Merge cells | Wrap text | Print area
A network covering a city is a: | MAN | LAN | PAN | WAN
A Bluetooth connection between phone and headset is a: | PAN | LAN | MAN | WAN
A device that sends data to ALL ports is a: | Hub | Switch | Router | Modem
A modem converts between: | Digital and analogue signals | Text and pictures | IP and MAC addresses | Wi-Fi and Bluetooth
DNS is used to: | Change domain names into IP addresses | Give out IP addresses automatically | Send email | Block viruses
Automatic IP addresses are given by: | DHCP | DNS | FTP | HTTP
The address fixed in the network card hardware is the: | MAC address | IP address | Email address | URL
The protocol used to SEND email is: | SMTP | POP3 | HTTP | FTP
In a ring topology each computer is connected to: | The two computers next to it | One central switch | Every other computer | A single backbone cable
In which topology is every device connected to every other device? | Mesh | Star | Bus | Ring
The connector used on UTP network cable is: | RJ-45 | XLR | HDMI | BNC
A device or software that blocks unauthorised access is a: | Firewall | Repeater | Hub | Bridge
`;
MUST.ict = [
  ['References', 'A1 relative · $A$1 absolute · $A1 / A$1 mixed. F4 toggles.'],
  ['Order', 'Brackets → ^ → × ÷ → + −.'],
  ['IF and nested IF', '=IF(C2>=75,"A",IF(C2>=65,"B",IF(C2>=50,"C","F")))'],
  ['Conditional functions', '=COUNTIF(range,criteria) · =SUMIF(range,criteria,sum_range) · =AVERAGEIF(range,criteria,avg_range)'],
  ['RANK', '=RANK(E2,$E$2:$E$20,0) → 0 = highest is 1st.'],
  ['VLOOKUP', '=VLOOKUP(value, table, column number, FALSE) → FALSE = exact match.'],
  ['COUNT family', 'COUNT = numbers · COUNTA = not empty · COUNTBLANK = empty.'],
  ['Errors', '#DIV/0! zero · #REF! deleted cell · #NAME? misspelt · #N/A not found · #VALUE! wrong type.'],
  ['Network sizes', 'PAN < LAN < MAN < WAN.'],
  ['Devices', 'Hub = all ports · Switch = MAC · Router = IP, joins networks · Modem = digital↔analogue.'],
  ['Topologies', 'Bus · Star (most common) · Ring · Mesh · Tree.'],
  ['Protocols', 'HTTP/HTTPS web · FTP files · SMTP send mail · POP3/IMAP receive · DNS names · DHCP auto IP.'],
];

// ---------------- ETHICS & MEDIA LAW ----------------
POOL_ADD.ethics = `
"Law sets limits, ethics set ___." | Standards | Prices | Taxes | Punishments
Media is called the "Fourth Estate" because it: | Monitors government power | Owns land | Makes the laws | Collects taxes
Freedom of speech and expression is guaranteed by: | Article 14(1)(a) | Article 12 | Article 11 | Article 17
Article 10 of the Constitution protects: | Freedom of thought, conscience and religion | The right to equality | Freedom from torture | The right to information
Freedom from torture is in: | Article 11 | Article 10 | Article 13 | Article 15
The right to equality is in: | Article 12 | Article 14 | Article 17 | Article 14A
Restrictions on fundamental rights are found in: | Article 15 | Article 10 | Article 12 | Article 14A
The right of access to information is in: | Article 14A | Article 14(1)(a) | Article 11 | Article 13
Fundamental rights are in which chapter of the 1978 Constitution? | Chapter III | Chapter I | Chapter V | Chapter X
Sri Lanka's Right to Information Act is: | No. 12 of 2016 | No. 36 of 2003 | No. 9 of 2024 | No. 19 of 2006
The RTI Commission has: | 5 members | 3 members | 9 members | 12 members
An RTI request goes first to the: | Information Officer | President | Supreme Court | Police
If information concerns life or liberty it must be given within: | 48 hours | 14 days | 21 days | 7 days
If an RTI request is refused, the first appeal goes to the: | Designated Officer | Supreme Court | Newspaper editor | Information Officer
The Online Safety Act is: | No. 9 of 2024 | No. 12 of 2016 | No. 9 of 2022 | No. 5 of 1973
The law that protects personal data in Sri Lanka is the: | PDPA No. 9 of 2022 | Online Safety Act | RTI Act | Official Secrets Act
The main criticism of the Online Safety Act is that it: | May limit free speech because its rules are broad | Has no Commission | Only covers newspapers | Does not protect children
Sri Lanka's Intellectual Property Act is: | No. 36 of 2003 | No. 12 of 2016 | No. 19 of 2006 | No. 5 of 1973
NIPO stands for: | National Intellectual Property Office | National Internet Policy Office | New Invention Patent Order | National Information Press Organisation
Copyright protection begins: | Automatically when the work is created | After registration at NIPO | After 20 years | When the work is sold
Copyright lasts for: | Life of the author + 70 years | 20 years | 10 years | 15 years
A patent lasts for: | 20 years | 70 years | 10 years | For ever
A trademark lasts for: | 10 years, renewable again and again | 20 years only | Life + 70 years | 5 years only
An industrial design can be protected for a maximum of: | 15 years | 5 years | 20 years | 70 years | 5 years, renewable twice.
To get a patent, an invention must be new, inventive and: | Industrially applicable | Artistic | Cheap | Already popular
The right to be named as the author is a(n): | Moral right | Economic right | Patent right | Trade right
The right to reproduce and broadcast a work is a(n): | Economic right | Moral right | Voting right | Trade secret
Translations and adaptations are examples of: | Derivative works | Patents | Trade names | Trade secrets
The symbol ® can be used: | Only after the mark is registered | By anyone at any time | Only for songs | Only for patents
The Coca-Cola recipe is protected as a: | Trade secret | Patent | Copyright | Industrial design
Which is one of the four fair-use factors? | Effect on the market value of the work | The colour of the cover | The age of the user | The size of the court
A false statement in permanent form, such as print, that harms reputation is: | Libel | Slander | Contempt | Copyright
Spoken defamation is: | Slander | Libel | Sub judice | Privilege
Publishing material that could prejudice a fair trial may be: | Contempt of court | Fair comment | Fair use | Freedom of assembly
The Sri Lanka Press Council Law is: | No. 5 of 1973 | No. 36 of 2003 | No. 9 of 2022 | No. 56 of 2007
"Ethos", the Greek root of ethics, means: | Character | Law | People | Freedom
Which is one of the SPJ code's four principles? | Minimise harm | Maximise profit | Publish first | Protect advertisers
Article 19 of the UDHR (1948) is about: | Freedom of opinion and expression | Copyright | Marriage | Taxation
"Democracy" comes from demos (people) and: | Kratos (rule) | Ethos (character) | Logos (word) | Polis (city)
The #MeToo movement was founded in 2006 by: | Tarana Burke | Mohamed Bouazizi | Kevin Carter | Abraham Lincoln
The Arab Spring began in 2010 in: | Tunisia | Egypt | Libya | Syria
`;
MUST.ethics = [
  ['Law vs ethics', 'Law is enforced; ethics are voluntary values. "Law sets limits, ethics set standards."'],
  ['Article 14(1)(a)', 'Freedom of speech and expression including publication. Limited by Article 15.'],
  ['Article list', '10 thought · 11 torture · 12 equality · 13 arrest · 14 expression etc. · 14A information · 15 limits · 17 Supreme Court.'],
  ['Restrictions', 'National security, public order, racial/religious harmony, contempt, defamation, morality.'],
  ['RTI Act 12 of 2016', '5-member Commission. Officer → decision in 14 working days (48 h for life/liberty) → Designated Officer → Commission.'],
  ['Online Safety Act 9 of 2024', '5-member Commission, prohibited statements, declared online locations, child protection.'],
  ['IP Act 36 of 2003', 'Copyright life + 70 · Patent 20 · Trademark 10 renewable · Design 5 × 3 = 15.'],
  ['Economic vs moral rights', 'Economic = reproduce, adapt, broadcast; can be sold. Moral = be named, object to distortion; cannot be sold.'],
  ['Fair use – 4 factors', 'Purpose · nature of work · amount used · effect on the market.'],
  ['SPJ code', 'Report truth · Minimise harm · Act independently · Be accountable.'],
  ['Defamation', 'Libel = permanent, slander = spoken. Defences: truth, fair comment, privilege, consent.'],
  ['Two court cases', 'Amaratunga v Sirimal (Jana Ghosha, 1993) · Deshapriya v Nuwara Eliya (Yukthiya, 1995).'],
  ['Marks', '© copyright · ™ unregistered mark · ® registered mark · ℠ service mark.'],
];
