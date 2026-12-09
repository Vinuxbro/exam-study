M({
id:'broadcast', code:'D32T002M18', title:'Basics of Broadcasting Technology', lecturer:'', basis:'class',
overview:`<b>Covers:</b> electromagnetic waves &amp; spectrum, TV principles (scanning, frames/fields, lines, blanking, sync), System B/G (625/50 PAL), colour TV (additive colour, luminance &amp; chrominance), modulation &amp; channels, satellite broadcasting, SDTV/HDTV/4K/8K, compression (H.264/H.265), digital terrestrial TV standards, mobile networks &amp; cells, point-to-point vs multipoint, webcasting &amp; podcasting. <b>The model paper is in the "Past / model paper" tab with worked answers – calculations come up every year!</b>`,
notes:[
{h:'1. Electromagnetic waves', html:`<ul><li>EM waves = oscillating <b>electric and magnetic fields at right angles</b> to each other and to the direction of travel (transverse). No medium needed – travel in vacuum.</li>
<li>Speed <b>c = 3 × 10⁸ m/s</b>. Formula: <b>c = f × λ</b> → λ = c / f.</li>
<li>Characteristics: frequency, wavelength, amplitude, polarisation (horizontal/vertical), propagation (ground wave, sky wave, line-of-sight/space wave), reflection, refraction, diffraction, attenuation.</li>
<li>Bands: <b>VHF 30–300 MHz</b>, <b>UHF 300 MHz–3 GHz</b> (TV), <b>SHF 3–30 GHz</b> (satellite, microwave links).</li>
<li>Example: 600 MHz → λ = 3×10⁸ / 6×10⁸ = <b>0.5 m</b>.</li></ul>`},
{h:'2. TV picture principles – scanning', html:`<ul><li>The picture is <b>scanned line by line</b>, left to right, top to bottom.</li>
<li><b>Scanning line</b> = one horizontal line of the picture. <b>Frame</b> = one complete picture. <b>Field</b> = half a frame (odd or even lines).</li>
<li><b>Interlaced scanning</b> (used in System B/G): each frame = 2 fields (odd lines, then even lines) → 50 fields/s reduces flicker without extra bandwidth.</li>
<li><b>Progressive scanning</b>: all lines drawn in order in one pass (computer screens, 1080p).</li>
<li><b>System B/G (PAL, Sri Lanka/Europe)</b>: <b>625 lines, 25 frames/s, 50 fields/s, 2:1 interlace</b>; B = VHF 7 MHz channels, G = UHF 8 MHz channels; video bandwidth 5 MHz; sound carrier 5.5 MHz above vision.</li>
<li>Lines per second = 625 × 25 = <b>15,625</b> (line frequency 15.625 kHz).</li>
<li>Line period H = 1 / 15,625 = <b>64 µs</b> (≈52 µs active + 12 µs blanking).</li>
<li>Aspect ratio: <b>SDTV 4:3</b>, <b>HDTV 16:9</b>.</li></ul>`},
{h:'3. Blanking & sync', html:`<ul><li><b>Blanking interval</b>: time when the beam/scanning returns (retrace/fly-back) and the picture is blanked (black) so the return trace is not visible.</li>
<li><b>Horizontal blanking</b> (~12 µs) between lines – contains the <b>horizontal sync pulse</b> and <b>colour burst</b> (front porch, sync, back porch).</li>
<li><b>Vertical blanking</b> (~25 lines per field) between fields – contains <b>vertical sync</b> and is used for teletext, test signals, VITC.</li>
<li>Purpose: synchronise receiver scanning with the camera; give time for retrace; carry sync and burst.</li></ul>`},
{h:'4. Colour television', html:`<ul><li><b>Additive mixing</b> (light – TV, monitors): primaries <b>Red, Green, Blue</b>; R+G = Yellow, G+B = Cyan, R+B = Magenta; R+G+B = White.</li>
<li><b>Subtractive mixing</b> (pigments/ink – printing): primaries <b>Cyan, Magenta, Yellow</b> (+K); all together = black.</li>
<li>Secondary colours of RGB system: <b>Cyan, Magenta, Yellow</b>.</li>
<li><b>Luminance (Y)</b> = brightness (black-&amp;-white information): <b>Y = 0.30R + 0.59G + 0.11B</b> (exact 0.299/0.587/0.114).</li>
<li><b>Chrominance (C)</b> = colour information (hue + saturation) sent as colour-difference signals <b>R−Y and B−Y</b> (U and V). Keeps compatibility with B&amp;W sets and saves bandwidth.</li>
<li>Colour standards: <b>PAL</b> (Europe, Sri Lanka), <b>NTSC</b> (USA, Japan – 525/60), <b>SECAM</b> (France, Russia).</li></ul>
<table><tr><th>Bar</th><th>R G B</th><th>Y</th></tr>
<tr><td>White</td><td>1 1 1</td><td>1.00</td></tr><tr><td>Yellow</td><td>1 1 0</td><td>0.30+0.59 = <b>0.89</b></td></tr><tr><td>Cyan</td><td>0 1 1</td><td>0.59+0.11 = <b>0.70</b></td></tr><tr><td>Green</td><td>0 1 0</td><td>0.59</td></tr><tr><td>Magenta</td><td>1 0 1</td><td>0.30+0.11 = <b>0.41</b></td></tr><tr><td>Red</td><td>1 0 0</td><td>0.30</td></tr><tr><td>Blue</td><td>0 0 1</td><td>0.11</td></tr><tr><td>Black</td><td>0 0 0</td><td>0</td></tr></table>`},
{h:'5. Modulation & channel carriers', html:`<ul><li>Analogue TV: picture = <b>AM – vestigial sideband (VSB)</b>, negative modulation; sound = <b>FM</b>.</li>
<li>VSB saves bandwidth (one full sideband + a vestige of the other).</li>
<li><b>System G (UHF, 8 MHz channel)</b>: picture carrier = lower channel edge <b>+ 1.25 MHz</b>; sound carrier = picture carrier <b>+ 5.5 MHz</b>.</li>
<li>Example UHF Ch 33 (566–574 MHz): picture = 566 + 1.25 = <b>567.25 MHz</b>; sound = 567.25 + 5.5 = <b>572.75 MHz</b>.</li>
<li>Digital TV uses <b>COFDM</b> (DVB-T/T2, ISDB-T) or 8-VSB (ATSC), and QAM/QPSK.</li></ul>`},
{h:'6. Analogue vs digital broadcasting', html:`<table><tr><th>Analogue</th><th>Digital</th></tr>
<tr><td>One programme per channel</td><td>Several programmes per channel (multiplex)</td></tr>
<tr><td>Noise, ghosting, snow</td><td>Clean picture until cliff-edge failure</td></tr>
<tr><td>No compression</td><td>Compression (MPEG-2/H.264/H.265)</td></tr>
<tr><td>Limited extra services</td><td>EPG, HD, subtitles, interactive services</td></tr>
<tr><td>Wasteful spectrum</td><td>Efficient spectrum (digital dividend)</td></tr></table>`},
{h:'7. Digital TV standards & resolutions', html:`<ul><li><b>DTTB standards</b>: <b>DVB-T / DVB-T2</b> (Europe, much of Asia/Africa), <b>ATSC</b> (USA, Canada, Korea), <b>ISDB-T</b> (Japan, Brazil, South America; Sri Lanka adopted ISDB-T), <b>DTMB</b> (China).</li>
<li>Satellite: DVB-S/S2; cable: DVB-C.</li></ul>
<table><tr><th>Format</th><th>Resolution</th></tr>
<tr><td>SD (PAL)</td><td>720 × 576</td></tr><tr><td>HD 720p</td><td>1280 × 720</td></tr><tr><td>Full HD 1080i/p</td><td>1920 × 1080</td></tr><tr><td>4K UHD</td><td><b>3840 × 2160</b></td></tr><tr><td>8K UHD</td><td><b>7680 × 4320</b></td></tr></table>
<ul><li><b>SDTV vs HDTV</b>: HDTV has ~5× more pixels, 16:9 widescreen, sharper detail, better colour, multichannel audio.</li>
<li><b>1080i vs 1080p</b>: 1080i = interlaced, two fields of 540 lines each per frame (motion artefacts, less bandwidth); 1080p = progressive, all 1080 lines each frame (smoother, sharper, more bandwidth).</li></ul>`},
{h:'8. Compression', html:`<ul><li>Uncompressed HD video is ~1.5 Gb/s – too large to broadcast; compression removes redundant data.</li>
<li><b>Spatial (intra-frame)</b> – redundancy within a frame (DCT). <b>Temporal (inter-frame)</b> – only changes between frames (motion estimation, I/P/B frames, GOP).</li>
<li><b>Lossless</b> vs <b>lossy</b>.</li>
<li><b>H.264 / MPEG-4 AVC</b>: widely used for HD broadcast, Blu-ray, streaming.</li>
<li><b>H.265 / HEVC</b>: ~50% better compression than H.264 for the same quality; used for 4K/8K; needs more processing.</li>
<li>Importance: more channels in the same bandwidth, HD/UHD possible, lower transmission and storage cost, streaming over internet.</li></ul>`},
{h:'9. Satellite broadcasting', html:`<ul><li><b>Geostationary orbit</b> ≈ 35,786 km above the equator; satellite appears fixed so dishes don't move.</li>
<li><b>Uplink</b>: earth station transmits the signal UP to the satellite (higher frequency). <b>Transponder</b> receives, changes frequency, amplifies. <b>Downlink</b>: satellite transmits back DOWN to a wide footprint (lower frequency) to dishes/LNB.</li>
<li>Bands: <b>C-band</b> (4/6 GHz, rain-resistant), <b>Ku-band</b> (12/14 GHz, DTH small dishes), Ka-band.</li>
<li>Advantages: huge coverage area (footprint), reaches remote areas, DTH, quick setup for live events/SNG, many channels. Disadvantages: delay (~0.25 s), rain fade, expensive launch.</li></ul>`},
{h:'10. Communication types & mobile networks', html:`<ul><li><b>Point-to-point</b>: one transmitter to one receiver (microwave link, phone call, STL link).</li>
<li><b>Point-to-multipoint</b>: one transmitter to many receivers (broadcasting TV/radio, satellite DTH).</li>
<li><b>Cellular concept</b>: area divided into small <b>hexagonal cells</b>, each with a base station (BTS) using low power; <b>frequency reuse</b> in non-adjacent cells; <b>handover</b> as users move; increases capacity.</li>
<li>Cell sizes: <b>macro</b> (km – rural/highways), <b>micro</b> (hundreds of m – urban), <b>pico</b> (buildings, malls), <b>femto</b> (home/office).</li>
<li>Generations: <b>1G</b> analogue voice (1980s); <b>2G</b> digital GSM, SMS; <b>2.5G</b> GPRS/EDGE; <b>3G</b> UMTS mobile internet, video calls; <b>4G</b> LTE all-IP high speed, HD streaming; <b>5G</b> very high speed, low latency, IoT.</li></ul>`},
{h:'11. Webcasting & podcasting', html:`<ul><li><b>Webcasting</b>: broadcasting audio/video over the internet, often <b>live streaming</b> to many viewers (YouTube Live, Facebook Live). Uses: live events, conferences, lectures, news, sports, worship. Needs encoder, streaming server/CDN, bandwidth.</li>
<li><b>Podcasting</b>: <b>on-demand</b> episodic audio/video files distributed via RSS for download/streaming (Spotify, Apple Podcasts). Uses: education, news analysis, storytelling, marketing, interviews. Low cost, listen anytime.</li>
<li>IPTV &amp; OTT – TV delivered over IP networks / internet (Netflix).</li></ul>`}
],
terms:[
['Scanning line','One horizontal line of the TV picture.'],
['Frame','One complete TV picture (all lines).'],
['Field','Half a frame – all odd or all even lines.'],
['Interlaced scanning','Odd lines then even lines in two fields per frame.'],
['Progressive scanning','All lines scanned in order in one pass.'],
['System B/G lines & frames','625 lines, 25 frames (50 fields) per second.'],
['Line period (B/G)','64 µs (1/15,625 s).'],
['Lines per second (B/G)','625 × 25 = 15,625.'],
['Blanking interval','Period when the picture is blanked so retrace is invisible; carries sync.'],
['SDTV aspect ratio','4:3'],
['HDTV aspect ratio','16:9'],
['Additive primaries','Red, Green, Blue.'],
['Subtractive primaries','Cyan, Magenta, Yellow.'],
['Luminance formula','Y = 0.30R + 0.59G + 0.11B'],
['Luminance of Yellow / Cyan / Magenta','0.89 / 0.70 / 0.41'],
['Chrominance','Colour information (hue & saturation), sent as R−Y, B−Y.'],
['PAL / NTSC / SECAM','Analogue colour standards: Europe-Asia / USA-Japan / France-Russia.'],
['Picture modulation (analogue)','AM with vestigial sideband (VSB).'],
['Sound modulation (analogue)','FM.'],
['System G vision carrier','Channel lower edge + 1.25 MHz.'],
['Sound–vision spacing (B/G)','5.5 MHz.'],
['c = f × λ','Speed of EM waves (3×10⁸ m/s) = frequency × wavelength.'],
['UHF','300 MHz – 3 GHz; used for terrestrial TV.'],
['4K UHD','3840 × 2160 pixels.'],
['8K UHD','7680 × 4320 pixels.'],
['DTTB standards','DVB-T/T2, ATSC, ISDB-T, DTMB.'],
['H.265 / HEVC','Codec with ~50% better compression than H.264.'],
['Uplink','Earth station to satellite transmission.'],
['Downlink','Satellite to earth receivers transmission.'],
['Geostationary orbit','~35,786 km above equator; satellite appears fixed.'],
['Transponder','Satellite receiver-amplifier-transmitter that shifts frequency.'],
['Footprint','Ground area covered by a satellite beam.'],
['Frequency reuse','Using the same frequencies in non-adjacent mobile cells.'],
['Handover','Transferring a call between cells as a user moves.'],
['Point-to-multipoint','One transmitter to many receivers (broadcasting).'],
['Webcasting','Live/one-to-many streaming over the internet.'],
['Podcasting','On-demand episodic audio/video via RSS.']
],
mcq:[
['Scanning method in System B/G:',['Interlaced','Progressive','Random','Spiral'],0,''],
['System B/G uses:',['625 lines, 25 frames/s','525 lines, 30 frames/s','1080 lines, 60 frames/s','405 lines, 25 frames/s'],0,''],
['Horizontal line period in B/G:',['64 µs','20 ms','40 ms','15.6 µs'],0,'1 / (625 × 25).'],
['Number of lines per second in B/G:',['15,625','625','31,250','50'],0,''],
['Luminance of the yellow bar is:',['0.89','0.70','0.41','0.59'],0,'0.30 + 0.59'],
['Luminance of the cyan bar is:',['0.70','0.89','0.41','0.11'],0,'0.59 + 0.11'],
['Luminance of the magenta bar is:',['0.41','0.70','0.30','0.89'],0,'0.30 + 0.11'],
['Primary colours of additive TV system:',['Red, Green, Blue','Cyan, Magenta, Yellow','Red, Yellow, Blue','Black, White, Grey'],0,''],
['Picture carrier for UHF ch. 33 (566–574 MHz):',['567.25 MHz','572.75 MHz','566 MHz','570 MHz'],0,'566 + 1.25'],
['Sound carrier for UHF ch. 33:',['572.75 MHz','567.25 MHz','574 MHz','571.5 MHz'],0,'567.25 + 5.5'],
['Analogue TV sound uses:',['FM','AM-VSB','PCM','QAM'],0,''],
['Aspect ratio of HDTV:',['16:9','4:3','1:1','21:9'],0,''],
['Resolution of 4K UHD:',['3840 × 2160','1920 × 1080','7680 × 4320','1280 × 720'],0,''],
['Which is NOT a DTTB standard?',['H.265','DVB-T2','ISDB-T','ATSC'],0,'H.265 is a codec.'],
['Wavelength of a 300 MHz wave:',['1 m','10 m','0.1 m','3 m'],0,'3×10⁸ / 3×10⁸'],
['In satellite broadcasting, the uplink is:',['Earth station → satellite','Satellite → home dish','Studio → transmitter tower','Dish → TV'],0,''],
['Geostationary satellites are about ___ km high:',['35,786','400','2,000','384,000'],0,''],
['1080i differs from 1080p because 1080i:',['Uses two interlaced fields per frame','Has more lines','Is 4K','Has no compression'],0,''],
['Compared to H.264, H.265 gives:',['About 50% better compression','Lower quality always','No compression','Analogue output'],0,''],
['The smallest mobile cell for a home is a:',['Femtocell','Macrocell','Microcell','Picocell'],0,''],
['Broadcasting TV to many homes is:',['Point-to-multipoint','Point-to-point','Peer-to-peer','Full duplex'],0,''],
['4G networks are mainly based on:',['LTE, all-IP','Analogue FM','GSM voice only','Dial-up'],0,''],
['Chrominance carries:',['Hue and saturation','Brightness only','Sync only','Sound'],0,''],
['On-demand episodic audio via RSS is:',['Podcasting','Webcasting','Simulcast','Teletext'],0,'']
],
exam_q:[
{q:'Explain the terms frame, field and scanning line, and the purpose of the blanking interval.',m:10,a:`Scanning line – one horizontal line traced across the screen from left to right; the picture is built from many lines (625 in B/G).
Frame – one complete picture containing all lines; B/G = 25 frames/s.
Field – half a frame in interlaced scanning; field 1 = odd lines, field 2 = even lines; 50 fields/s; reduces flicker without increasing bandwidth.
Blanking interval – the period when the video signal is held at black level while the scanning returns (horizontal retrace after each line, vertical retrace after each field) so the return path isn't visible. It carries the horizontal & vertical sync pulses (to lock the receiver to the camera) and the colour burst; vertical blanking also carries teletext/test signals.`},
{q:'Calculate the line period and number of lines per second in System B/G.',m:8,a:`Lines per frame = 625, frames per second = 25
Lines per second = 625 × 25 = 15,625 lines/s (line frequency 15.625 kHz)
Line period H = 1 / 15,625 = 0.000064 s = 64 µs
(About 52 µs is active picture and 12 µs is horizontal blanking.)`},
{q:'Calculate the luminance levels for the cyan, yellow and magenta colour bars.',m:12,a:`Y = 0.30R + 0.59G + 0.11B (R, G, B = 1 or 0 for 100% bars)
Yellow = R + G → Y = 0.30 + 0.59 = 0.89
Cyan = G + B → Y = 0.59 + 0.11 = 0.70
Magenta = R + B → Y = 0.30 + 0.11 = 0.41
(Full order of a colour bar: White 1.00, Yellow 0.89, Cyan 0.70, Green 0.59, Magenta 0.41, Red 0.30, Blue 0.11, Black 0 – decreasing staircase.)`},
{q:'Calculate the picture and sound carrier frequencies for UHF channel 33 (566–574 MHz).',m:7,a:`System G (8 MHz UHF channel):
Picture (vision) carrier = lower edge + 1.25 MHz = 566 + 1.25 = 567.25 MHz
Sound carrier = vision carrier + 5.5 MHz = 567.25 + 5.5 = 572.75 MHz
Modulation: picture AM-VSB (negative), sound FM.`},
{q:'Explain additive and subtractive colour mixing, and identify primary and secondary colours of the RGB system.',m:8,a:`Additive – mixing coloured LIGHT; colours add together towards white. Used in TV, cameras, monitors. Primaries: Red, Green, Blue. R+G = Yellow, G+B = Cyan, R+B = Magenta, R+G+B = White.
Subtractive – mixing PIGMENTS/inks/filters; each absorbs (subtracts) part of white light; colours move towards black. Used in printing (CMYK), painting. Primaries: Cyan, Magenta, Yellow.
RGB system: primaries R, G, B; secondaries Cyan, Magenta, Yellow.`},
{q:'Explain uplink and downlink in satellite broadcasting and give advantages of satellite broadcasting.',m:5,a:`Uplink – the earth station sends the programme signal up to the satellite (e.g. 14 GHz Ku/6 GHz C) via a large dish.
Transponder on the satellite receives, amplifies and converts frequency.
Downlink – the satellite retransmits the signal down (e.g. 12 GHz Ku/4 GHz C) over a wide footprint to receive dishes with LNBs.
Advantages: very wide coverage including remote areas; direct-to-home TV; one uplink serves millions; quick for live/outside broadcasts (SNG); many channels.`},
{q:'Explain the cellular concept and the different cell sizes in mobile networks.',m:6,a:`Cellular concept: the service area is divided into small (hexagonal) cells, each with a low-power base station. The same frequencies are reused in non-adjacent cells (frequency reuse), greatly increasing capacity. As the user moves, the call is passed between cells (handover). Base stations connect to the mobile switching centre.
Cell sizes: Macrocell (several km, rural/highways), Microcell (hundreds of metres, city streets), Picocell (inside buildings, malls, stations), Femtocell (home/small office, connects via broadband).`},
{q:'Explain the relationship between frequency, wavelength and velocity of EM waves with a formula and an example.',m:6,a:`c = f × λ, where c = 3 × 10⁸ m/s (velocity of EM waves), f = frequency (Hz), λ = wavelength (m).
Frequency and wavelength are inversely proportional – higher frequency means shorter wavelength.
Example: a 600 MHz UHF TV signal: λ = 3×10⁸ / 600×10⁶ = 0.5 m. A 100 MHz FM signal: λ = 3 m. (Antenna size relates to wavelength – e.g. a half-wave dipole for 600 MHz is 25 cm.)`},
{q:'Explain the importance of video compression and compare H.264 and H.265.',m:8,a:`Importance: uncompressed HD ≈ 1.5 Gb/s – impossible to broadcast economically. Compression removes spatial and temporal redundancy so that several HD channels fit into one 8 MHz multiplex, enables HD/4K and internet streaming, reduces storage and transmission cost.
H.264 (MPEG-4 AVC): standard for HD broadcast, Blu-ray, streaming; good quality at moderate bit rate.
H.265 (HEVC): about 50% lower bit rate for the same quality; larger coding units (up to 64×64); supports 4K/8K and HDR; needs more processing power for encoding/decoding.`},
{q:'Write short notes on (a) Webcasting (b) Podcasting (c) Evolution of mobile generations.',m:12,a:`(a) Webcasting – one-to-many audio/video transmission over the internet, usually live (YouTube Live, Facebook Live). Needs camera, encoder, streaming server/CDN. Applications: events, lectures, worship, sports, news, corporate meetings.
(b) Podcasting – series of digital audio/video episodes distributed on-demand via RSS feeds; listeners subscribe and download/stream anytime (Spotify, Apple Podcasts). Applications: education, news analysis, storytelling, marketing, interviews. Low cost to produce.
(c) 1G – analogue voice (1980s). 2G – digital GSM, SMS, better security. 2.5G/2.75G – GPRS/EDGE packet data. 3G – UMTS, mobile internet, video calls. 4G – LTE, all-IP, high-speed broadband, HD streaming. 5G – multi-Gbps, very low latency, massive IoT, network slicing.`}
],
paper:{
title:'2026 Model Paper – Basics of Broadcasting Technology (D32T002M18)',
rules:'Answer Question 01 and any FOUR other questions. All questions carry equal marks. 3 hours.',
minutes:180,
questions:[
{q:`<b>(Compulsory)</b> (i) State the scanning method used in System B/G. (ii) State the total number of scanning lines and frames per second in System B/G. (iii) Calculate the duration of one horizontal line period in System B/G. (iv) Identify the three primary colours of the additive colour TV system. (v) Name two digital terrestrial TV broadcasting standards. <i>(20 marks)</i>`, a:`(i) Interlaced scanning (2:1).
(ii) 625 lines; 25 frames per second (50 fields/s).
(iii) Lines/s = 625 × 25 = 15,625 → H = 1/15,625 = 64 µs.
(iv) Red, Green, Blue.
(v) Any two: DVB-T/DVB-T2, ATSC, ISDB-T, DTMB.`},
{q:`(a) Explain frame, field and scanning line. (6) (b) Compare 1080i and 1080p. (4) (c) Calculate total scanning lines per second. (4) (d) State aspect ratios of SDTV and HDTV. (2) (e) Explain the purpose of the blanking interval. (4)`, a:`(a) see Exam questions tab Q1.
(b) 1080i – interlaced: each frame sent as two fields of 540 lines (odd/even); less bandwidth, possible motion artefacts (combing). 1080p – progressive: all 1080 lines each frame; smoother motion, sharper, more bandwidth.
(c) 625 × 25 = 15,625 lines/s.
(d) SDTV 4:3; HDTV 16:9.
(e) Blanking hides the retrace and carries sync pulses and colour burst so the receiver stays locked.`},
{q:`(a) Difference between additive and subtractive colour mixing with examples. (4) (b) Primary and secondary colours in RGB. (4) (c) Calculate luminance of Cyan, Yellow, Magenta colour bars. (12)`, a:`(a) Additive = light (TV), R+G+B = white; subtractive = pigments (printing), C+M+Y = black.
(b) Primary R, G, B; secondary Cyan, Magenta, Yellow.
(c) Y = 0.30R + 0.59G + 0.11B → Cyan 0.70, Yellow 0.89, Magenta 0.41 (show each step).`},
{q:`(a) Modulation methods for picture and sound in analogue TV. (4) (b) Calculate picture and sound carriers for UHF Ch 33 (566–574 MHz). (7) (c) Uplink & downlink in satellite broadcasting + two advantages. (5) (d) Two differences between analogue and digital TV. (4)`, a:`(a) Picture: amplitude modulation with vestigial sideband (AM-VSB, negative). Sound: frequency modulation (FM).
(b) Picture = 566 + 1.25 = 567.25 MHz; Sound = 567.25 + 5.5 = 572.75 MHz.
(c) Uplink = earth station → satellite; downlink = satellite → receivers. Advantages: wide coverage, reaches remote areas, DTH, fast live links.
(d) Digital: multiple programmes per channel; no noise/ghosting (clean or nothing); efficient spectrum; extra services (EPG, HD).`},
{q:`(a) SDTV vs HDTV in resolution and quality. (4) (b) Horizontal and vertical resolution of 4K and 8K. (6) (c) Importance of video compression in digital TV. (4) (d) Three DTTB standards. (6)`, a:`(a) SDTV 720×576 (PAL), 4:3, lower detail; HDTV 1280×720 or 1920×1080, 16:9, ~5× more pixels, sharper, better colour & sound.
(b) 4K UHD: 3840 (H) × 2160 (V). 8K UHD: 7680 (H) × 4320 (V).
(c) Reduces huge bit rates so more channels fit in a multiplex; enables HD/UHD; lowers cost of transmission/storage.
(d) DVB-T/T2 (Europe), ATSC (USA), ISDB-T (Japan/Brazil/Sri Lanka), DTMB (China) – explain each with region, modulation (COFDM / 8-VSB).`},
{q:`(a) Important characteristics of EM waves in broadcasting. (6) (b) Define frequency and wavelength. (2) (c) Cell-based communication in mobile networks. (6) (d) Relationship between f, λ and velocity with formula. (6)`, a:`(a) Transverse E & M fields, travel at 3×10⁸ m/s, no medium needed, can be reflected/refracted/diffracted, polarisation, attenuation with distance, propagation modes (ground, sky, line-of-sight), frequency bands (VHF/UHF/SHF).
(b) Frequency = number of cycles per second (Hz); wavelength = distance between two consecutive identical points of a wave (m).
(c) see Exam questions – cellular concept.
(d) c = f λ; inverse relationship; worked example.`},
{q:`Short notes on FIVE: (a) Point-to-point & point-to-multipoint (b) Cell sizes (c) Podcasting (d) H.264 & H.265 (e) Mobile generations (f) Horizontal blanking interval (g) Luminance & chrominance (h) Webcasting.`, a:`Write 5–6 lines each + a diagram where useful. Use the notes sections 3, 4, 8, 10 and 11. Luminance = brightness (Y = 0.30R+0.59G+0.11B, compatible with B&W); chrominance = colour difference signals (R−Y, B−Y) carrying hue & saturation on a subcarrier (4.43 MHz in PAL).`}
],
note:'Every model paper question has calculations – practise 64 µs, 15,625 lines/s, luminance 0.89/0.70/0.41 and the channel carrier calculation until you can do them without notes.'
},
files:['05 Basics of Broadcasting Technology/2026 MODEL  Paper.pdf','05 Basics of Broadcasting Technology/TV Pricipals 19th aug 2026.pdf','05 Basics of Broadcasting Technology/TV Pricipals part 2  09th Sep 2026.pdf','05 Basics of Broadcasting Technology/Analog Broadcasting 1st presentation 05th aug 2026.pdf','05 Basics of Broadcasting Technology/Analog Broadcasting 2nd presentation 12th aug 2026.pdf','05 Basics of Broadcasting Technology/Analog Broadcasting 2nd presentation part 2.pdf','05 Basics of Broadcasting Technology/colour_tv basic part 1 on 09 sep 2026 .pdf','05 Basics of Broadcasting Technology/colour_tv basic part 2 on 23rd Sep 2026 .pdf','05 Basics of Broadcasting Technology/HDTV.pdf','05 Basics of Broadcasting Technology/Compression.pdf','05 Basics of Broadcasting Technology/Satellite Broadcasting.pdf','05 Basics of Broadcasting Technology/mobile conectivity .pdf','05 Basics of Broadcasting Technology/different connectivity.pdf','05 Basics of Broadcasting Technology/web casting.pdf','05 Basics of Broadcasting Technology/Broadcasting_Technology_Report.pdf','05 Basics of Broadcasting Technology/Assignment uni coll.pdf']
});
