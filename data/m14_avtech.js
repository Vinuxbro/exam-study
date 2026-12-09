M({
id:'avtech', code:'Basic Application of AV Techniques', title:'Basics Application of AV Techniques', lecturer:'', basis:'general',
overview:`No class files were in Classroom for this module. Notes cover the standard AV techniques syllabus: camera basics (exposure triangle, white balance, focus, lenses), camera support &amp; movement, lighting (three-point, colour temperature), audio recording on location, single vs multi-camera production, studio &amp; OB setup, video signals and connectors. Some overlap with Editing and Broadcasting.`,
notes:[
{h:'1. Camera exposure', html:`<ul><li><b>Exposure triangle</b>: <b>Aperture</b> (f-stop – lens opening; small f-number e.g. f/1.8 = wide = more light &amp; shallow depth of field), <b>Shutter speed</b> (exposure time per frame; video rule: <b>1/(2×frame rate)</b> → 1/50 at 25 fps = 180° shutter), <b>ISO/Gain</b> (sensor sensitivity; higher = brighter but noisier).</li>
<li><b>ND filters</b> reduce light without changing aperture/shutter.</li>
<li><b>Depth of field</b> – range of acceptable focus; shallow with wide aperture, long focal length, close subject.</li>
<li>Exposure tools: zebra stripes, histogram, false colour, waveform monitor.</li></ul>`},
{h:'2. White balance & colour temperature', html:`<ul><li>Colour temperature in <b>Kelvin (K)</b>: candle ~1900 K, <b>tungsten 3200 K</b> (orange), <b>daylight 5600 K</b> (blue-ish), overcast/shade 6500–7500 K.</li>
<li><b>White balance</b> tells the camera what is white so colours look natural – use presets or manual WB on a white card.</li>
<li>Mixing light sources: use gels (<b>CTO</b> – makes light warmer, <b>CTB</b> – makes it cooler).</li></ul>`},
{h:'3. Lenses & focus', html:`<ul><li><b>Focal length</b> (mm): wide-angle (&lt;35 mm, wide view, exaggerated depth), normal (~50 mm on full frame), telephoto (&gt;70 mm, narrow view, compressed background).</li>
<li><b>Zoom lens</b> (variable focal length) vs <b>prime lens</b> (fixed, sharper, faster).</li>
<li>Focus techniques: manual focus, <b>rack focus/pull focus</b> (shift focus between subjects), follow focus, focus peaking; zoom in–focus–zoom out on ENG cameras.</li>
<li>Sensor size affects field of view and depth of field (crop factor).</li></ul>`},
{h:'4. Camera support & movement', html:`<ul><li>Support: tripod with fluid head, monopod, shoulder rig, dolly &amp; track, jib/crane, gimbal/Steadicam, slider, pedestal (studio), drone.</li>
<li>Movements: <b>pan</b> (horizontal pivot), <b>tilt</b> (vertical pivot), <b>dolly/track</b> (camera moves towards/away/alongside), <b>truck</b> (sideways), <b>pedestal</b> (camera moves up/down), <b>crane/boom</b>, <b>arc</b>, <b>zoom</b> (lens, not camera moves), handheld.</li>
<li>Good practice: level the tripod, smooth starts and ends, motivate every move.</li></ul>`},
{h:'5. Lighting', html:`<ul><li><b>Three-point lighting</b>: <b>Key light</b> (main, 30–45° to side), <b>Fill light</b> (opposite side, softer, controls shadows), <b>Back light</b> (behind subject, separates from background). Plus background/set light.</li>
<li><b>Hard light</b> (small source, sharp shadows – Fresnel, sun) vs <b>soft light</b> (large diffused source – softbox, bounce).</li>
<li><b>Lighting ratio</b> key:fill – low (2:1) = bright, even (news, comedy); high (8:1) = dramatic (low-key).</li>
<li><b>High-key</b> (bright, few shadows) vs <b>low-key</b> (dark, contrast, drama/horror).</li>
<li>Fixtures: Fresnel, open face/redhead, LED panels, softboxes, HMI (daylight), Kino Flo. Control: barn doors, flags, scrims, diffusion, reflectors, dimmers, gels.</li>
<li>Inverse square law: double the distance → ¼ the light.</li></ul>`},
{h:'6. Location sound', html:`<ul><li>Use the right mic: shotgun on a boom for drama, lavalier for interviews, handheld for vox pops.</li>
<li>Monitor with closed headphones; record levels peaking around −12 to −6 dBFS; record at 48 kHz/24-bit.</li>
<li>Record <b>room tone / wild track</b> (30–60 s of silence) for editing.</li>
<li>Reduce noise: switch off fans/AC, wind protection (dead cat), keep mic close, avoid handling noise.</li>
<li>Sync sound: clapperboard/slate, timecode, scratch audio.</li></ul>`},
{h:'7. Single-camera vs multi-camera production', html:`<table><tr><th>Single-camera</th><th>Multi-camera</th></tr>
<tr><td>One camera, shot by shot, re-set for each angle</td><td>Several cameras record/switch simultaneously</td></tr>
<tr><td>More control of lighting and framing for each shot (film, drama, ads)</td><td>Fast, efficient; live events, news, talk shows, sports, sitcoms</td></tr>
<tr><td>Edited in post</td><td>Switched live on a vision mixer or ISO-recorded and edited</td></tr>
<tr><td>Slower, costly in time</td><td>Lighting compromise, needs bigger crew/equipment</td></tr></table>
<p><b>Studio chain</b>: cameras → CCUs → vision mixer → recorders/transmission; sound mixer; lighting console; graphics; playout; talkback &amp; tally; monitors (PGM/PVW). Crew: director, vision mixer, floor manager, camera operators, sound, lighting, graphics, VT.</p>
<p><b>OB (Outside Broadcast)</b>: OB van with mini-PCR, cameras on location, links via fibre, microwave or satellite (SNG) back to the station. <b>ENG</b> (Electronic News Gathering) – single camera + reporter; <b>EFP</b> (Electronic Field Production) – more planned field production.</p>`},
{h:'8. Video signals & connectors', html:`<ul><li>Analogue: composite (RCA/BNC – Y+C together), S-Video (Y/C separate), component (Y, Pb, Pr).</li>
<li>Digital: <b>SDI</b> (BNC, professional; SD-SDI 270 Mb/s, HD-SDI 1.5 Gb/s, 3G-SDI, 12G-SDI for 4K; long cable runs, locking), <b>HDMI</b> (consumer/prosumer, short runs, includes audio), DisplayPort, fibre, IP video (NDI, SMPTE 2110).</li>
<li><b>Genlock</b> – synchronising all video equipment to a reference (black burst/tri-level) so switching is clean. <b>Tally</b> – red light showing a camera is on air. <b>Intercom/talkback</b> – crew communication.</li>
<li>Monitoring: waveform (luminance levels), vectorscope (colour/hue &amp; saturation), audio meters.</li></ul>`},
{h:'9. Production stages & paperwork', html:`<ul><li>Pre-production: idea, script, budget, recce, schedule, call sheet, equipment list, permits, release forms.</li>
<li>Production: set up, rehearse, shoot, log shots, slate each take, continuity notes.</li>
<li>Post-production: ingest, edit, sound, colour, graphics, export, deliver.</li></ul>`}
],
terms:[
['Aperture','Lens opening controlling light; measured in f-stops.'],
['Shutter speed','Time each frame is exposed; 1/50 s at 25 fps.'],
['ISO / Gain','Sensor sensitivity; higher = brighter but noisier.'],
['ND filter','Neutral density filter reducing light without colour change.'],
['Depth of field','Range of distance in acceptable focus.'],
['Colour temperature','Colour of light in Kelvin; tungsten 3200 K, daylight 5600 K.'],
['White balance','Setting the camera so white appears white under a light source.'],
['CTO / CTB','Gels making light warmer (orange) / cooler (blue).'],
['Focal length','Lens property (mm) determining field of view.'],
['Rack focus','Shifting focus from one subject to another during a shot.'],
['Pan / Tilt','Horizontal / vertical pivot of the camera.'],
['Dolly / Track','Moving the whole camera towards/away/alongside the subject.'],
['Pedestal','Raising or lowering the camera vertically.'],
['Key light','Main light on the subject.'],
['Fill light','Softer light filling shadows from the key.'],
['Back light','Light from behind separating subject from background.'],
['High-key / Low-key','Bright low-contrast / dark high-contrast lighting.'],
['Inverse square law','Light intensity falls with the square of distance.'],
['Room tone','Recording of a location\'s ambient silence for editing.'],
['Multi-camera production','Several cameras shooting simultaneously, switched live or later.'],
['OB','Outside Broadcast – live production on location with an OB van.'],
['ENG','Electronic News Gathering – small single-camera news crew.'],
['SDI','Professional digital video interface on BNC connectors.'],
['Genlock','Synchronising video equipment to a common reference.'],
['Tally light','Red light indicating a camera is on air.'],
['Waveform monitor','Displays luminance (brightness) levels of video.'],
['Vectorscope','Displays chrominance (hue and saturation).']
],
mcq:[
['A wider aperture (e.g. f/2) gives:',['More light and shallower depth of field','Less light','Deeper depth of field','Slower shutter'],0,''],
['Normal shutter speed for 25 fps video:',['1/50 s','1/1000 s','1/25 s','1/4 s'],0,'180° rule.'],
['Tungsten light colour temperature is about:',['3200 K','5600 K','10000 K','1000 K'],0,''],
['Daylight colour temperature is about:',['5600 K','3200 K','1900 K','2500 K'],0,''],
['The main light in three-point lighting:',['Key light','Fill light','Back light','Kicker'],0,''],
['Light that separates the subject from the background:',['Back light','Fill light','Key light','Practical'],0,''],
['Dark, high-contrast lighting used in horror is:',['Low-key','High-key','Flat','Even'],0,''],
['Rotating the camera horizontally on a tripod is a:',['Pan','Tilt','Dolly','Pedestal'],0,''],
['Moving the camera physically towards the subject is a:',['Dolly in','Zoom in','Tilt up','Pan'],0,''],
['Shifting focus from foreground to background subject is:',['Rack focus','Zoom','Truck','Iris'],0,''],
['Doubling the distance of a light gives:',['¼ the light','½ the light','Double light','Same light'],0,''],
['Professional digital video connection with BNC:',['SDI','HDMI','USB','VGA'],0,''],
['A red light on top of a studio camera is the:',['Tally light','Recording LED','Power light','Genlock'],0,''],
['Live talk shows are typically shot with:',['Multi-camera production','Single-camera film style','Stop-motion','Drone only'],0,''],
['Instrument showing hue and saturation:',['Vectorscope','Waveform','Audio meter','Histogram'],0,''],
['Room tone is recorded to:',['Fill gaps smoothly in editing','Test the mic','Sync cameras','Set white balance'],0,''],
['Gel that makes daylight match tungsten:',['CTO','CTB','ND','Diffusion'],0,'']
],
exam_q:[
{q:'Explain the exposure triangle and its effect on the image.',m:10,a:`Aperture (f-stop) – size of the lens opening; wide (f/1.8) lets in more light and gives shallow depth of field (blurred background); narrow (f/11) less light, deep focus.
Shutter speed – how long each frame is exposed; in video usually 1/(2×fps) e.g. 1/50 at 25 fps for natural motion blur; faster = crisp/staccato motion, darker; slower = more blur, brighter.
ISO/Gain – sensor sensitivity; higher gives brighter image but more noise/grain.
The three are balanced to achieve correct exposure; ND filters reduce light when you want a wide aperture in bright sun.`},
{q:'Explain three-point lighting with a diagram and describe high-key and low-key lighting.',m:12,a:`Key light – main and brightest light, 30–45° to one side of the camera and above eye level; creates shape.
Fill light – on the opposite side, softer/lower intensity; fills shadows; key:fill ratio controls contrast.
Back light – behind and above the subject; rim of light separates subject from background and adds depth.
(+ Background light.)
Diagram: subject in centre, camera in front, key front-left, fill front-right, back light behind.
High-key: bright, low contrast, few shadows, low ratio (2:1) – news, comedy, ads.
Low-key: dark, high contrast, strong shadows, high ratio (8:1) – thriller, horror, film noir.`},
{q:'Compare single-camera and multi-camera production with examples.',m:10,a:`Single-camera: one camera records each shot separately; scene repeated for each angle; lighting and framing optimised for each shot; edited in post; slower; used for films, dramas, commercials, music videos.
Multi-camera: several cameras cover action simultaneously from different angles; switched live with a vision mixer (or ISO recorded); fast and efficient; consistent performance and continuity; needs compromise lighting, larger crew, control room; used for news, talk shows, sports, concerts, sitcoms, live events.`},
{q:'Describe the equipment chain and crew of a multi-camera TV studio.',m:12,a:`Equipment: studio cameras on pedestals → CCUs (vision engineer controls exposure/colour) → vision mixer (switches PGM/PVW, effects, keys) → recorders/playout/transmission; graphics system (CG) and VT/playout inputs; audio mixer with mics; lighting grid and console; monitors (multiviewer, waveform/vectorscope); sync generator (genlock); talkback/intercom; tally; teleprompter.
Crew: producer, director, assistant director/PA, vision mixer, floor manager, camera operators, vision engineer, sound mixer/boom operator, lighting director, graphics operator, VT operator, technical director, presenters.`},
{q:'Explain colour temperature and white balance, and how to deal with mixed lighting.',m:8,a:`Colour temperature describes the colour of light in Kelvin: low (≈3200 K tungsten) = warm/orange; high (≈5600 K daylight, 6500 K+ shade) = cool/blue.
White balance sets the camera so a white object appears white under the light source – via presets or manual white balance on a white card; wrong WB gives orange or blue casts.
Mixed lighting (e.g. window daylight + tungsten lamps): choose one balance and gel the other source – CTB on tungsten to match daylight, or CTO on windows to match tungsten; or turn off/replace sources with bi-colour LEDs.`}
],
files:[]
});
