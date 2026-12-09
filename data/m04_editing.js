M({
id:'editing', code:'Basics of Editing Technology & Techniques', title:'Basics of Editing Technology and Techniques', lecturer:'', basis:'class',
overview:`<b>Covers:</b> what editing is, history (film → tape → NLE), linear vs non-linear, the role of the editor, basic edit types (action, screen-position/directional, form, concept, combined), continuity rules (180°, 30°, eyeline), time compression &amp; montage, elements of the edit (cut, dissolve, fade, wipe, DVE, keys, J/L cuts), shot sizes &amp; composition, video switcher &amp; CCU, file formats &amp; codecs, live-streaming software.`,
notes:[
{h:'1. What is editing?', html:`<ul><li><b>Editing</b> = selecting, arranging and joining shots (and sound) to tell a story with the right <b>meaning, pace and rhythm</b>.</li>
<li>Two broad approaches: <b>continuity (invisible) editing</b> – smooth, logical time &amp; space; and <b>montage / expressive editing</b> – juxtaposing shots to create ideas and emotion.</li>
<li>The editor is called the <b>"third writer"</b> (script → shoot → edit).</li>
<li><b>Kuleshov effect</b>: the meaning of a shot changes depending on the shot next to it (same face + soup = hunger; + coffin = grief).</li>
<li><b>Walter Murch's Rule of Six</b> (priority for a cut): <b>Emotion 51%</b>, Story 23%, Rhythm 10%, Eye-trace 7%, 2D plane of screen 5%, 3D space 4%.</li></ul>`},
{h:'2. History & linear vs non-linear', html:`<ul><li><b>Film editing</b>: physically cutting and splicing film (Moviola, Steenbeck).</li>
<li><b>Videotape editing</b> (1956 2" Quad tape; physical cutting first, then electronic): <b>linear editing</b> – copying shots in order from player(s) to recorder. <b>Assemble edit</b> (records video, audio and control track together) vs <b>insert edit</b> (replaces video/audio on a tape that already has control track). Edit controller, <b>timecode (SMPTE HH:MM:SS:FF)</b>, A/B roll for dissolves.</li>
<li><b>Non-linear editing (NLE)</b>: digital files on a computer; random access, any order, unlimited undo/versions. e.g. Adobe Premiere Pro, Avid Media Composer, Final Cut Pro, DaVinci Resolve.</li></ul>
<table><tr><th>Linear</th><th>Non-linear</th></tr><tr><td>Tape-based, sequential</td><td>File-based, random access</td></tr><tr><td>Changes early mean re-doing everything after</td><td>Change anything anytime</td></tr><tr><td>Generation loss (analogue)</td><td>No generation loss</td></tr><tr><td>Expensive hardware</td><td>Software on a PC</td></tr></table>
<p><b>Offline</b> = creative edit with proxies; <b>online</b> = final finishing at full quality.</p>`},
{h:'3. Role of the editor', html:`<ul><li><b>Storyteller</b> – selects best takes, builds structure, creates subtext.</li>
<li><b>Technician</b> – ingest, organising bins, NLE operation, export.</li>
<li><b>Collaborator</b> – editor's assembly → director's cut → producer's cut; serves the story, not ego.</li>
<li><b>Rhythm &amp; emotion</b> – pacing (fast cutting = tension/action; slow = drama/reflection), works with music, protects performances.</li>
<li>Stages: <b>assembly cut → rough cut → fine cut → picture lock</b>.</li></ul>`},
{h:'4. Basic types of edit (5)', html:`<table><tr><th>Edit</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Action (movement / continuity) edit</b></td><td>Cut during an action so it continues in the next shot – cut is invisible ("cut on action").</td><td>Hand reaches for door (wide) → CU of hand turning the knob.</td></tr>
<tr><td><b>Screen position (directional / placement) edit</b></td><td>Keeps screen direction and position consistent so the viewer's mental map is preserved (180° rule, eyeline).</td><td>Person walks L→R, keeps walking L→R in next shot.</td></tr>
<tr><td><b>Form (match) edit</b></td><td>Cut between two shots with similar shape, colour or movement.</td><td>Round clock face → round moon.</td></tr>
<tr><td><b>Concept (idea / dynamic) edit</b></td><td>Two unrelated shots together suggest an idea in the viewer's mind.</td><td>Politician speaking → sheep herd.</td></tr>
<tr><td><b>Combined edit</b></td><td>Combines two or more of the above.</td><td>Match on action that also implies an idea.</td></tr></table>`},
{h:'5. Continuity rules', html:`<ul><li><b>180° rule</b>: keep the camera on one side of the imaginary line (axis of action) between characters so they keep their left/right positions. "Crossing the line" confuses viewers (fix with a neutral shot, camera move across the line, or cutaway).</li>
<li><b>30° rule</b>: move the camera at least 30° (and/or change shot size) between consecutive shots of the same subject, otherwise you get a jump cut.</li>
<li><b>Eyeline match</b>: character looks off-screen → cut to what they see, matching direction.</li>
<li><b>Shot–reverse-shot</b> for conversations; <b>establishing shot</b> to show location, re-establishing when needed.</li>
<li>Coverage: <b>master shot</b>, singles, OTS, <b>cutaway</b> (to something else in the scene – hides cuts/compresses time), <b>insert</b> (close detail), <b>reaction shot</b>.</li></ul>`},
{h:'6. Manipulating time', html:`<ul><li><b>Ellipsis</b> – leaving out unimportant time (e.g. car leaves → car arrives).</li>
<li><b>Montage sequence</b> – series of short shots compressing a long period (training montage). <b>Soviet montage</b> (Eisenstein): collision of shots creates new meaning.</li>
<li><b>Jump cut</b> – cut between two similar shots of the same subject; deliberate style to show time passing or energy.</li>
<li><b>Cross-cutting / parallel editing</b> – alternating between two actions happening at the same time.</li>
<li>Expanding time – overlapping action, slow motion; <b>flashback / flash-forward</b>.</li></ul>`},
{h:'7. Elements of the edit (transitions)', html:`<table><tr><th>Element</th><th>Use</th></tr>
<tr><td><b>Cut</b></td><td>Instant change; most common; continuous time. Types: straight cut, jump cut, match cut, cutaway, J-cut, L-cut, smash cut.</td></tr>
<tr><td><b>Dissolve (mix)</b></td><td>One shot fades into another – passage of time, change of place, soft/emotional link.</td></tr>
<tr><td><b>Fade</b></td><td>To/from black (or white) – start/end of scene or programme, major time change.</td></tr>
<tr><td><b>Wipe</b></td><td>New shot pushes off the old with a visible edge/pattern – stylised, sports/news, scene change.</td></tr>
<tr><td><b>DVE</b> (Digital Video Effect)</td><td>Picture manipulations: squeeze, zoom, flip, page turn, picture-in-picture, 3D cube.</td></tr>
<tr><td><b>Superimpose</b></td><td>Two images seen at once (half-dissolve), e.g. titles over picture.</td></tr></table>
<p><b>J-cut</b>: audio of the next shot starts BEFORE its picture. <b>L-cut</b>: audio of the current shot continues OVER the next picture. Used for smooth dialogue scenes.</p>
<p><b>Sound mixing in the edit</b>: dialogue first priority → music → effects; ducking music under voice; EQ; stems; loudness standards.</p>`},
{h:'8. Keying', html:`<ul><li><b>Key</b> = cutting a hole in one picture and filling it with another.</li>
<li><b>Luminance key</b> – cuts by brightness (white/black text).</li>
<li><b>Chroma key</b> – cuts out one colour (green/blue screen) – weather, virtual sets. Needs even lighting, no spill, no matching costume colour.</li>
<li><b>Upstream key (USK)</b> – applied <i>within</i> the M/E bank, part of the program transition (moves with the shot, e.g. chroma key background).</li>
<li><b>Downstream key (DSK)</b> – added <i>after</i> the M/E, on top of the final output; stays on across transitions (logos, lower thirds, tickers).</li></ul>`},
{h:'9. Shot sizes & composition', html:`<table><tr><th>Shot</th><th>Frame</th><th>Purpose</th></tr>
<tr><td>ELS / EWS</td><td>Huge landscape, person tiny</td><td>Establish location</td></tr>
<tr><td>LS / WS</td><td>Whole body</td><td>Action, relation to setting</td></tr>
<tr><td>MLS / Cowboy</td><td>Knees up</td><td>Body language</td></tr>
<tr><td>MS / Mid</td><td>Waist up</td><td>Interviews, presenters</td></tr>
<tr><td>MCU</td><td>Chest up</td><td>News reading, dialogue</td></tr>
<tr><td>CU</td><td>Face</td><td>Emotion</td></tr>
<tr><td>ECU / BCU</td><td>Eyes / detail</td><td>Intensity, detail</td></tr></table>
<p>Other: two-shot, OTS (over the shoulder), POV, high/low angle, Dutch angle, bird's eye.</p>
<p>Composition: <b>rule of thirds</b>, <b>headroom</b>, <b>looking/nose room</b> (lead room), leading lines, balance, depth (foreground-background), framing, symmetry.</p>`},
{h:'10. Video switcher (vision mixer) & CCU', html:`<ul><li><b>Vision mixer / switcher</b>: selects between multiple video sources live. Buses: <b>Program (PGM)</b> = on air; <b>Preview/Preset (PVW)</b> = next source; M/E (mix-effects) bank, T-bar/fader, Cut &amp; Auto buttons, keyers (USK/DSK), DVE, aux outputs.</li>
<li>Transitions: cut, mix (dissolve), wipe, DVE; also <b>fade to black (FTB)</b>.</li>
<li><b>CCU (Camera Control Unit)</b>: remote control of a studio/OB camera from the control room by the <b>vision engineer</b> – iris (exposure), black level, gain, white/colour balance, shutter. Lets all cameras be <b>matched</b>; frees the operator to concentrate on framing. Connected by multicore, <b>triax</b> or fibre cable. Also supplies power, tally, intercom, return video.</li></ul>`},
{h:'11. File formats, codecs & streaming', html:`<ul><li><b>Container</b> (wrapper) holds video, audio and metadata: <b>MP4, MOV, MXF, AVI, MKV</b>.</li>
<li><b>Codec</b> compresses/decompresses: <b>H.264/AVC, H.265/HEVC</b> (delivery), <b>ProRes, DNxHD/HR</b> (editing/mezzanine), XAVC (camera).</li>
<li>Intra-frame (each frame on its own – easy to edit) vs Inter-frame/Long-GOP (I, P, B frames – smaller files, harder to edit).</li>
<li>Key settings: resolution, frame rate (25p, 50i), bit rate, aspect ratio, colour depth, audio sample rate (48 kHz).</li>
<li><b>Live streaming software</b>: OBS Studio, vMix, Wirecast, StreamYard – capture sources, switch scenes, add graphics, encode (RTMP) to YouTube/Facebook.</li></ul>`}
],
terms:[
['Editing','Selecting, arranging and joining shots and sound to tell a story.'],
['Continuity editing','Invisible editing that keeps time and space logical.'],
['Montage','Series of short shots that compress time or create meaning.'],
['Kuleshov effect','A shot\'s meaning changes based on the shot next to it.'],
['Rule of Six','Murch: emotion, story, rhythm, eye-trace, 2D plane, 3D space.'],
['Linear editing','Tape-based editing in sequence from player to recorder.'],
['Non-linear editing (NLE)','Computer file-based editing with random access.'],
['Assemble edit','Tape edit recording video, audio and control track together.'],
['Insert edit','Tape edit replacing video/audio on a tape with existing control track.'],
['Timecode','SMPTE address HH:MM:SS:FF for every frame.'],
['Action edit','Cut during movement so the action continues seamlessly.'],
['Screen position edit','Keeps direction/placement consistent across cuts.'],
['Form edit','Cut between shots with similar shape, colour or movement.'],
['Concept edit','Juxtaposed shots suggesting an idea not shown.'],
['180° rule','Keep the camera on one side of the line of action.'],
['30° rule','Move the camera at least 30° between shots of the same subject.'],
['Eyeline match','Cut to what a character is looking at, matching direction.'],
['Cutaway','Shot of something else related to the scene, used to hide cuts.'],
['Insert shot','Close-up of a detail within the scene.'],
['Jump cut','Abrupt cut between similar shots of the same subject.'],
['Cross-cutting','Alternating between two simultaneous actions.'],
['Dissolve','Gradual blend from one shot to the next.'],
['Fade','Transition to/from black.'],
['Wipe','Transition where a moving edge replaces one shot with another.'],
['DVE','Digital Video Effect – squeezes, flips, PIP, 3D moves.'],
['J-cut','Next shot\'s audio starts before its picture.'],
['L-cut','Current shot\'s audio continues over the next picture.'],
['Chroma key','Removing a colour (green/blue) and replacing it with another image.'],
['Upstream key','Key inside the M/E bank, part of the transition.'],
['Downstream key','Key added after the M/E on top of output – logos, lower thirds.'],
['Picture lock','Final approved edit, no more picture changes.'],
['Rule of thirds','Place key subjects on the lines/intersections of a 3×3 grid.'],
['Headroom','Space between the top of the head and the frame.'],
['Vision mixer','Switcher that selects/mixes live video sources.'],
['CCU','Camera Control Unit – remote control of iris, black, gain, colour.'],
['Codec','Compressor/decompressor, e.g. H.264, ProRes.'],
['Container','File wrapper like MP4, MOV, MXF.'],
['Long-GOP','Inter-frame compression with I, P, B frames.']
],
mcq:[
['Cutting from a wide shot of a hand reaching to a CU of the hand turning the knob is a(n):',['Action edit','Concept edit','Form edit','Jump cut'],0,''],
['Cutting from a round clock face to a round full moon is a:',['Form edit','Action edit','Screen position edit','Cutaway'],0,''],
['The 180° rule is about:',['Keeping the camera on one side of the line of action','Shutter angle','Camera tilt','Rotating the image'],0,''],
['A cut where the next shot\'s sound starts before its picture is a:',['J-cut','L-cut','Jump cut','Smash cut'],0,''],
['Which key stays on through transitions, e.g. a channel logo?',['Downstream key','Upstream key','Chroma key on M/E','Luma wipe'],0,''],
['Walter Murch\'s most important criterion is:',['Emotion','Story','Rhythm','3D space'],0,'51%.'],
['The Kuleshov effect shows that:',['Meaning comes from juxtaposition of shots','Long takes are better','Sound matters more','Colour affects emotion'],0,''],
['Which is non-linear?',['Editing in DaVinci Resolve','Assemble editing on U-matic tape','Copying player to recorder','A/B roll tape'],0,''],
['Insert editing requires:',['A tape that already has control track','A blank tape only','No timecode','Film'],0,''],
['Timecode format is:',['HH:MM:SS:FF','DD:MM:YY','Frames only','Bits per second'],0,''],
['A dissolve usually suggests:',['Passage of time or change of place','Instant action','An error','Breaking news'],0,''],
['A shot of the presenter from the waist up is a:',['Mid shot','Extreme close-up','Long shot','Extreme long shot'],0,''],
['Moving the camera less than 30° between similar shots causes a:',['Jump cut','Match cut','Cross-cut','Fade'],0,''],
['On a switcher the bus that shows what is on air is:',['Program','Preview','Aux','Key'],0,''],
['A CCU is used to control:',['Iris, black level, gain and colour of cameras remotely','Audio levels','Lights','Graphics'],0,''],
['Which is a container rather than a codec?',['MOV','H.264','ProRes','HEVC'],0,''],
['Alternating between two simultaneous actions is:',['Cross-cutting','Montage','Ellipsis','Jump cut'],0,''],
['A close shot of a detail (e.g. letter in hand) is an:',['Insert','Establishing shot','Master shot','Two-shot'],0,''],
['Chroma key works best when:',['The background is evenly lit and the subject has no matching colour','The subject wears green','The screen is wrinkled','There is strong spill'],0,''],
['A training sequence condensing weeks into a minute is a:',['Montage','Long take','Jump cut','Insert'],0,''],
['Which software is used for live streaming?',['OBS Studio','Pro Tools','Photoshop','Excel'],0,''],
['Long-GOP compression uses:',['I, P and B frames','Only I frames','Uncompressed frames','Film negatives'],0,'']
],
exam_q:[
{q:'Explain the five basic types of edit with examples.',m:15,a:`1. Action (movement/continuity) edit – cut during a movement so it continues in the next shot; viewer doesn't notice the cut. e.g. wide shot of a man sitting down → MCU as he lands in the chair.
2. Screen position (directional/placement) edit – the position and direction of subjects stay consistent across shots, following the 180° rule and eyelines. e.g. person A looks right at B; B looks left at A.
3. Form (match) edit – cut between two shots with a similar shape, colour, size or movement. e.g. spinning wheel → spinning fan; round clock → moon.
4. Concept (idea/dynamic) edit – two shots put together create an idea that neither shows alone. e.g. a rich man eating → starving child.
5. Combined edit – a cut that combines two or more of the above, e.g. a match on action that also carries a concept.`},
{q:'Compare linear and non-linear editing.',m:10,a:`Linear (tape): shots copied in order from source VTR to record VTR using an edit controller; assemble and insert editing; changes early in the programme require re-editing everything after; generation loss in analogue; expensive hardware; slow.
Non-linear (NLE): footage digitised as files on a computer; random access; any order; unlimited undo and multiple versions; effects/graphics/audio in one system; no generation loss; e.g. Premiere Pro, Avid, Final Cut, Resolve.
Conclusion: NLE is now the standard; linear ideas (timecode, insert/assemble, A/B roll) still explain how editing developed.`},
{q:'Explain the 180° rule and 30° rule with diagrams. What happens if they are broken?',m:10,a:`180° rule: draw an imaginary line (axis of action) between two characters. Keep all camera positions on one side of that line so A stays on the left facing right and B on the right facing left. Breaking it ("crossing the line") flips their screen positions and confuses the audience about where people are and who is looking at whom. Ways to cross correctly: move the camera across the line on screen, use a neutral (on-axis) shot, or a cutaway.
30° rule: between two consecutive shots of the same subject change the camera angle by at least 30° (or change shot size significantly). Otherwise the shots look almost the same and the cut "jumps" – a jump cut.
(Draw a bird's-eye diagram: two characters, line, camera positions in a 180° semi-circle.)`},
{q:'Describe the main transitions used in editing and when each is used.',m:10,a:`Cut – instant change; most common; keeps continuous time.
Dissolve/mix – gradual overlap; passage of time, change of location, dreamy/emotional link.
Fade in/out – from/to black; start/end of programme or major sections.
Wipe – one image replaces another along a moving edge/pattern; stylised scene changes, sports replays.
DVE – picture moves/squeezes/flips/PIP; news, promos.
Superimposition – two images at once; titles, dream sequences.
J-cut / L-cut – audio leads or lags the picture; smooth dialogue and interviews.`},
{q:'Explain the role of the editor in film/television production.',m:10,a:`• Storyteller / "third writer" – selects the best takes and builds the story, structure and subtext (Kuleshov effect).
• Technical role – ingest, organising media in bins, operating the NLE, effects, export to specs.
• Rhythm and emotion – controls pace (fast cutting for action, slow for drama), uses music, protects actors' performances.
• Collaborator – produces the editor's assembly, works with the director on the director's cut, takes producer feedback, delivers picture lock to sound and colour teams.
• Invisible art – continuity editing (180°, 30°, match on action) so the audience is not aware of the cuts.`},
{q:'What is keying? Differentiate upstream and downstream keys and explain chroma keying.',m:10,a:`Keying: electronically cutting a hole in a background picture and filling it with another picture/graphic.
Luminance key – based on brightness (e.g. white captions).
Chroma key – based on one colour (green/blue); used for weather maps, virtual sets. Requirements: evenly lit screen, subject well separated to avoid spill, no costume in key colour, good camera quality.
Upstream key (USK) – inside the M/E bank, before the main transition; becomes part of the picture and transitions with it (e.g. chroma-keyed presenter on background).
Downstream key (DSK) – after the M/E, on top of programme output; independent of transitions; used for logos, lower thirds, clocks, tickers.`},
{q:'Explain the function of a Camera Control Unit (CCU) and the vision mixer in a multi-camera studio.',m:10,a:`CCU: remotely controls studio/OB cameras from the control room; the vision engineer adjusts iris (exposure), black level (pedestal), gain, white/colour balance, shutter and detail. Benefits: all cameras matched in colour and brightness; operators free to concentrate on framing; single triax/fibre cable carries power, video, tally, intercom, return video.
Vision mixer: chooses which camera/source goes to air. Program bus (on air) and Preview/Preset bus (next), M/E bank, T-bar, Cut/Auto buttons, transitions (cut, mix, wipe, DVE), upstream & downstream keyers, FTB, aux outputs.`},
{q:'Name the standard shot sizes and explain the purpose of each.',m:8,a:`ELS/EWS – establish location; WS/LS – full body, action; MLS – knees up; MS – waist up, presenters/interviews; MCU – chest up, newsreaders/dialogue; CU – face, emotion; ECU – eyes/detail, intensity. Also two-shot, OTS, POV, cutaway, insert.`}
],
files:['04 Basics of Editing Technology/Lesson Note 01 Intro.pdf','04 Basics of Editing Technology/Lesson Notes 02-Editing.pdf','04 Basics of Editing Technology/Basic_Types_of_Editing_Lesson_Notes.docx','04 Basics of Editing Technology/Elements_of_Edit_Lesson_Notes.docx','04 Basics of Editing Technology/Role_of_the_Editor_Lesson_Notes.docx','04 Basics of Editing Technology/Shot_Frame_Composition_Lesson_Notes.docx','04 Basics of Editing Technology/Shot Sizes.docx','04 Basics of Editing Technology/Film and Video Editing Techniques.docx','04 Basics of Editing Technology/Videotape editing history.docx','04 Basics of Editing Technology/Video Switcher Mean.docx','04 Basics of Editing Technology/CCU.docx','04 Basics of Editing Technology/file format.docx','04 Basics of Editing Technology/Live Streaming Software.docx','04 Basics of Editing Technology/The Technique of Film and Video Editing, Fifth Edition_ History, Theory, and Practice ( PDFDrive ).pdf']
});
