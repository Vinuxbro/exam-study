M({
id:'audio', code:'Audio Technology & Techniques in Post-Production', title:'Basic Application of Audio Technology', lecturer:'Mr. Ravindra Lal', basis:'class',
overview:`<b>New: sections 11–13 come from your handwritten class notes ("audio technology") – oscillation, sound-field configurations and the seven frequency bands.</b> <b>Covers:</b> what sound is, sound-wave properties, the human ear &amp; hearing, the audio spectrum, behaviour of sound (reflection, refraction, diffraction, interference), microphones &amp; polar patterns, cables &amp; connectors, the audio mixer and its signal flow, compressor vs limiter, power amplifiers, hearing safety.`,
notes:[
{h:'1. What is sound?', html:`<ul><li>Sound is a <b>vibration</b> that travels as an <b>acoustic (pressure) wave</b> through a medium – solid, liquid or gas. It cannot travel in a vacuum.</li>
<li>Sound is a form of <b>energy</b> and a <b>longitudinal wave</b> (particles vibrate in the same direction the wave travels) made of <b>compressions</b> (high pressure) and <b>rarefactions</b> (low pressure).</li>
<li>One compression + one rarefaction = <b>one cycle</b>.</li>
<li>Human hearing: <b>20 Hz – 20 kHz</b>. Below 20 Hz = <b>infrasound</b>; above 20 kHz = <b>ultrasound</b>.</li>
<li>Speed of sound in air ≈ <b>343 m/s</b> (1130 ft/s at 70°F). Faster in liquids, fastest in solids; depends on temperature.</li></ul>`},
{h:'2. Properties of a sound wave', html:`<table><tr><th>Property</th><th>Meaning</th><th>We hear it as</th></tr>
<tr><td>Frequency (Hz)</td><td>Number of cycles per second</td><td>Pitch (high/low)</td></tr>
<tr><td>Amplitude</td><td>Size of pressure change</td><td>Loudness (dB)</td></tr>
<tr><td>Wavelength (λ)</td><td>Distance of one cycle</td><td>–</td></tr>
<tr><td>Period (T)</td><td>Time for one cycle, T = 1/f</td><td>–</td></tr>
<tr><td>Phase</td><td>Position of the wave in its cycle / start time relative to another wave</td><td>Cancellation if "out of phase"</td></tr>
<tr><td>Timbre</td><td>Harmonic content / tone colour</td><td>Why a flute and clarinet sound different</td></tr></table>
<div class="tip"><b>Formula:</b> v = f × λ → λ = v / f. Example: 100 Hz → 1130/100 = 11.3 ft (≈3.43 m). Low frequency = long wavelength; high frequency = short wavelength.</div>
<p><b>Loudness levels:</b> 0 dB SPL = threshold of hearing; ~120 dB = loudest accurately perceived; <b>~130–135 dB = threshold of pain</b>; 150 dB → permanent deafness. Normal conversation 60–70 dBA. Long exposure ≥ <b>85 dBA</b> causes hearing loss.</p>`},
{h:'3. The human ear & how we hear', html:`<ul><li><b>Outer ear</b>: pinna (collects sound) → ear canal → <b>eardrum (tympanic membrane)</b>.</li>
<li><b>Middle ear</b>: air-filled; 3 ossicles <b>malleus (hammer), incus (anvil), stapes (stirrup)</b> amplify vibrations; Eustachian tube equalises pressure.</li>
<li><b>Inner ear</b>: <b>cochlea</b> (fluid-filled, snail-shaped) with the basilar membrane and <b>hair cells (stereocilia)</b> that turn vibration into electrical signals; semicircular canals &amp; vestibule = <b>balance</b>.</li>
<li>Auditory nerve → brain interprets sound. Hair cells near the base detect high pitch; near the apex low pitch.</li>
<li><b>NIHL</b> (noise-induced hearing loss): hair cells die and never grow back; also causes <b>tinnitus</b>. Prevent: lower volume, distance, limit time, ear protection.</li>
<li><b>Binaural hearing</b>: two ears let us locate sound by time difference and level difference between ears.</li></ul>`},
{h:'4. The audio spectrum (7 bands)', html:`<table><tr><th>Band</th><th>Range</th><th>Character</th></tr>
<tr><td>Sub-bass</td><td>20–60 Hz</td><td>Felt more than heard, power</td></tr>
<tr><td>Bass</td><td>60–250 Hz</td><td>Fat/thin; rhythm fundamentals; too much = boomy</td></tr>
<tr><td>Low midrange</td><td>250–500 Hz</td><td>Bass presence; excess = muddy</td></tr>
<tr><td>Midrange</td><td>500 Hz–2 kHz</td><td>Prominence; excess = tinny/horn-like, fatigue</td></tr>
<tr><td>Upper midrange</td><td>2–4 kHz</td><td>Attack, voice clarity; ear most sensitive</td></tr>
<tr><td>Presence</td><td>4–6 kHz</td><td>Clarity & definition; excess = harsh</td></tr>
<tr><td>Brilliance</td><td>6–20 kHz</td><td>Sparkle & air; excess = hiss</td></tr></table>
<p>Fletcher–Munson (equal-loudness) curves: we hear bass and treble less at low volume.</p>`},
{h:'5. Behaviour of sound', html:`<ul><li><b>Reflection</b> – sound bounces off surfaces; angle of incidence = angle of reflection; causes <b>echo</b> (distinct) and <b>reverberation</b> (many reflections).</li>
<li><b>Absorption</b> – soft materials absorb sound energy (acoustic treatment).</li>
<li><b>Refraction</b> – bending of sound when it passes into a medium/air layer of different speed (e.g. temperature layers).</li>
<li><b>Diffraction</b> – sound bending around objects/through openings; <b>low frequencies diffract easily</b> (long λ), high frequencies are blocked, creating a "sound shadow".</li>
<li><b>Interference</b> – waves combine: <b>constructive</b> (in phase → louder) and <b>destructive</b> (out of phase → quieter, dead spots); causes beats.</li>
<li><b>Resonance</b> – an object vibrates strongly at its natural frequency (basis of musical instruments).</li></ul>`},
{h:'6. Microphones', html:`<p><b>Microphone = transducer</b> that converts sound (acoustic energy) into an electrical signal.</p>
<table><tr><th>Type</th><th>How it works</th><th>Use</th></tr>
<tr><td>Dynamic (moving coil)</td><td>Diaphragm moves a coil in a magnetic field. No power needed. Rugged, handles high SPL.</td><td>Live vocals, ENG reporter mic, drums</td></tr>
<tr><td>Condenser (capacitor)</td><td>Diaphragm forms one plate of a capacitor; needs <b>phantom power (+48 V)</b> or battery. Sensitive, detailed, wide frequency response.</td><td>Studio voice-over, boom/shotgun, instruments</td></tr>
<tr><td>Ribbon</td><td>Thin metal ribbon in magnetic field; warm; fragile; figure-8.</td><td>Studio vocals, brass</td></tr></table>
<p><b>By use:</b> handheld, <b>lavalier (lapel)</b>, <b>shotgun</b> (highly directional, on a boom), boundary/PZM, wireless (radio) mics, headset.</p>
<p><b>Polar (pickup) patterns:</b></p>
<ul><li><b>Omnidirectional</b> – picks up equally from all directions.</li><li><b>Cardioid</b> – heart-shaped, front pickup, rejects rear.</li><li><b>Supercardioid / Hypercardioid</b> – narrower front, small rear lobe.</li><li><b>Bidirectional (figure-8)</b> – front and back, rejects sides.</li><li><b>Shotgun (lobar)</b> – very narrow front, for distance pickup.</li></ul>
<p><b>Proximity effect</b>: bass boost when a directional mic is very close to the source.</p>`},
{h:'7. Cables & connectors', html:`<ul><li>Source = device that outputs the signal; Load = device that receives it.</li>
<li>4 basic cable types: <b>coax, twisted pair, straight pair, fibre optic</b>.</li>
<li><b>Balanced</b> cable: 2 signal wires + shield; one signal is inverted (180°), at the input it is flipped back so <b>noise cancels</b> → long runs OK (XLR, TRS). <b>Unbalanced</b>: 1 signal + shield; picks up noise, keep short (TS, RCA).</li>
<li><b>XLR</b> – 3-pin, locking, balanced; professional mics. Pin 1 ground, 2 hot (+), 3 cold (−).</li>
<li><b>¼" (6.35 mm) TS</b> – mono unbalanced (instruments); <b>TRS</b> – stereo or balanced mono (headphones, line).</li>
<li><b>3.5 mm mini-jack</b> – consumer headphones/mics.</li>
<li><b>RCA (phono)</b> – unbalanced consumer line audio / composite video.</li>
<li><b>Combo jack</b> – accepts XLR and ¼".</li>
<li><b>Optical (TOSLINK)</b>, S/PDIF, AES/EBU – digital audio.</li>
<li>Male = <b>plug</b>, female = <b>jack</b>. Adapters convert connector types; impedance-matching transformers convert balanced low-Z to unbalanced high-Z.</li>
<li>Signal levels: <b>mic level</b> (very low) &lt; <b>line level</b> (+4 dBu pro / −10 dBV consumer) &lt; <b>speaker level</b> (very high – only into speakers).</li></ul>`},
{h:'8. The audio mixer', html:`<p>A mixer takes several audio inputs, processes each one and combines them into one or more outputs. "24×4×2" = 24 inputs, 4 subgroups, 2 outputs.</p>
<p><b>Main sections:</b> input channel strips; master section; outputs &amp; metering.</p>
<p><b>Channel signal flow:</b></p>
<ol><li>Input (XLR mic / jack line)</li><li>Preamp &amp; <b>gain (trim)</b> – set level; pad (−20 dB); phantom power</li><li>High-pass filter &amp; phase switch</li><li><b>Insert point</b> (send to compressor and back)</li><li><b>EQ</b> (low/mid/high, parametric)</li><li><b>Pre-fader aux</b> → foldback/monitor mix</li><li>Mute / <b>channel fader</b></li><li><b>Post-fader aux</b> → effects (reverb)</li><li><b>Pan</b> &amp; routing (groups / main mix)</li><li>Master section: subgroups, aux masters, FX returns, main fader, monitors, meters → outputs</li></ol>
<p><b>Main functions:</b> equalising, level control &amp; limiting, effects processing, switching, grouping, inserting, send &amp; return, metering &amp; monitoring (<b>Solo/PFL</b> lets you listen to one channel without affecting the output).</p>
<div class="tip">Gain staging: set the gain so that with the fader at 0 dB the meter peaks around 0 VU – best signal-to-noise ratio without clipping.</div>`},
{h:'9. Compressor vs limiter', html:`<ul><li><b>Compressor</b> reduces dynamic range: when the signal goes above the <b>threshold</b>, it is reduced by the <b>ratio</b> (e.g. 4:1 → 4 dB over threshold comes out as 1 dB). Other controls: <b>attack, release, knee, make-up gain</b>.</li>
<li>Example: threshold −14 dB, ratio 2:1, input −10 dB (4 dB over) → output is 2 dB over = −12 dB.</li>
<li><b>Limiter</b> = compressor with a very high ratio (10:1 to ∞:1) – a <b>"brick wall"</b>: signal never passes the threshold. Prevents clipping/overload, used on the master/mix bus and broadcast output.</li>
<li>Use compressors on individual tracks/buses; limiters on the master.</li></ul>`},
{h:'10. Power amplifiers & speakers', html:`<ul><li>A <b>power amplifier</b> increases line-level signal to <b>speaker level</b> to drive loudspeakers.</li>
<li>Key specs: output power (watts RMS), impedance (4/8 Ω – match amp and speaker), frequency response, THD (distortion), signal-to-noise ratio, damping factor.</li>
<li>Classes: A (best linearity, inefficient), B, AB (common compromise), D (switching, very efficient, light).</li>
<li><b>Active speakers</b> have built-in amps; <b>passive speakers</b> need an external amp.</li></ul>`},
{h:'11. Class notes – oscillation', html:`<p>In physics and audio technology, motion is important for understanding how sound is produced and transmitted; the most important is <b>oscillatory motion</b> (e.g. a vibrating membrane and air particles).</p>
<p><b>Oscillation</b> = a type of <b>periodic motion</b> in which a body moves <b>back and forth about a central (mean) position</b> in a regular rhythm. Examples: guitar string, a swing/pendulum, air particles.</p>
<p><b>Importance in audio:</b> sound is produced by an oscillating object · musical instruments vibrate · sound oscillation → electrical signal (<b>microphone</b>) · electrical oscillation → sound wave (<b>speakers</b>).</p>
<p><b>Basic terms:</b> <b>mean position</b> (at rest, no net force) · <b>amplitude</b> (maximum distance from the mean position – greater amplitude = louder, smaller = softer) · <b>time period (T)</b> (time for one full oscillation) · <b>frequency (f)</b> (number of oscillations per second; f = 1/T).</p>
<p><b>Three types of motion:</b></p><ol><li><b>Periodic</b> – repeats itself at regular intervals (hands of a clock); described by T and f. All oscillatory motions are periodic, but not all periodic motions are oscillatory.</li>
<li><b>Oscillatory</b> – repetitive back-and-forth around a mean position (vibrating tuning fork, speaker diaphragm).</li>
<li><b>Simple harmonic motion (SHM)</b> – restoring force is directly proportional to displacement and acts towards the mean position; <b>acceleration is maximum at the extreme position, velocity maximum at the mean position</b> (pendulum at a small angle). Types: linear SHM and angular SHM.</li></ol>
<p>Displacement = how far from the starting point in a specific direction · velocity = speed with direction · acceleration = change in velocity · equilibrium = forces balanced.</p>
<p><b>Oscillation and sound:</b> air particles oscillate back and forth, not forward; <b>frequency decides pitch; amplitude decides loudness</b>. The wave carries energy through a medium (air, water, string) while particles only vibrate around their mean positions. Applications: instruments, microphones &amp; speakers, audio signal processing.</p>`},
{h:'12. Class notes – sound-field configuration', html:`<p><b>Sound-field configuration</b> = how audio channels and speakers are arranged to create a listening experience.</p>
<table><tr><th>System</th><th>How it works</th><th>Key points</th><th>Examples</th></tr>
<tr><td><b>Mono</b></td><td>One channel; same sound from all speakers</td><td>No left/right separation; flat, centred</td><td>Old radios/TVs, telephone calls, some news broadcasts</td></tr>
<tr><td><b>Stereo</b></td><td>Two channels – Left (L) and Right (R)</td><td>Space and direction; more realistic than mono</td><td>YouTube, music on headphones, TV programmes</td></tr>
<tr><td><b>5.1 surround</b></td><td>Five speakers + one subwoofer: front L, front R, centre, rear L, rear R + sub</td><td>Depth and realism; surrounds the listener; sub handles bass</td><td>Home theatres, cinemas, games, OTT platforms</td></tr>
<tr><td><b>Quadraphonic</b></td><td>Four independent channels, four speakers around the listener</td><td>Early surround system; less common today</td><td>Early cinema sound, some live concerts</td></tr></table>`},
{h:'13. Class notes – the seven frequency bands (detail)', html:`<table><tr><th>Band</th><th>Range</th><th>Character</th><th>Examples</th></tr>
<tr><td>1 Sub-bass</td><td>20–60 Hz</td><td>Felt more than heard; power, depth, impact</td><td>Kick-drum thump, subwoofer</td></tr>
<tr><td>2 Bass</td><td>60–250 Hz</td><td>Warmth and fullness; rhythm and groove</td><td>Bass guitar, kick drum</td></tr>
<tr><td>3 Low midrange</td><td>250–500 Hz</td><td>Foundation of instruments/vocals; too much = <b>muddy</b></td><td>Piano, guitar, male vocals</td></tr>
<tr><td>4 Midrange</td><td>500 Hz–2 kHz</td><td>Most important for hearing, especially <b>speech</b></td><td>Human voice, film dialogue</td></tr>
<tr><td>5 Upper midrange</td><td>2–4 kHz</td><td>Presence and attack; too much = ear fatigue</td><td>Speech clarity, guitar attack</td></tr>
<tr><td>6 Presence</td><td>4–6 kHz</td><td>Definition, detail, intelligibility</td><td>Percussion detail, dialogue clarity</td></tr>
<tr><td>7 Brilliance</td><td>6–20 kHz</td><td>Brightness and "air"; too much = harsh</td><td>Cymbals, hi-hats, glass breaking</td></tr></table>`}
],
terms:[
['Sound','A vibration travelling as a longitudinal pressure wave through a medium.'],
['Frequency','Number of cycles per second, measured in hertz (Hz); heard as pitch.'],
['Amplitude','Size of the wave / pressure change; heard as loudness.'],
['Wavelength','Distance of one complete cycle; λ = v / f.'],
['Phase','The position in a wave\'s cycle; two waves out of phase cancel.'],
['Timbre','Tone colour from harmonics – why instruments sound different.'],
['Human hearing range','20 Hz to 20 kHz.'],
['Infrasound / Ultrasound','Below 20 Hz / above 20 kHz.'],
['Threshold of pain','About 130–135 dB SPL.'],
['Cochlea','Fluid-filled snail-shaped inner-ear organ with hair cells that convert vibration to nerve signals.'],
['Ossicles','Malleus, incus, stapes – middle-ear bones that amplify vibration.'],
['Tinnitus','Ringing/buzzing in the ears, often from loud noise.'],
['Diffraction','Sound bending around obstacles; strongest at low frequencies.'],
['Destructive interference','Out-of-phase waves cancel, creating quiet/dead spots.'],
['Reverberation','Persistence of sound from many reflections after the source stops.'],
['Transducer','Device converting one form of energy to another (mic, speaker).'],
['Dynamic mic','Moving-coil mic, rugged, no power needed.'],
['Condenser mic','Capacitor mic, sensitive, needs phantom power.'],
['Phantom power','+48 V DC sent down a balanced mic cable to power condenser mics.'],
['Cardioid','Heart-shaped pickup pattern; front sensitive, rejects rear.'],
['Omnidirectional','Picks up sound equally from all directions.'],
['Shotgun mic','Highly directional mic used on a boom for film/TV.'],
['Lavalier','Small clip-on (lapel) microphone.'],
['Proximity effect','Bass boost when a directional mic is very close to the source.'],
['Balanced cable','Two inverted signal wires + shield; noise cancels at the input.'],
['XLR','3-pin locking balanced connector for professional mics.'],
['TRS / TS','¼" jack: Tip-Ring-Sleeve (stereo/balanced) / Tip-Sleeve (mono unbalanced).'],
['Line level vs mic level','Line level is much stronger than mic level; mics need a preamp.'],
['Gain / trim','First level control on a channel – sets input level.'],
['Aux send','Copy of a channel signal sent to monitors (pre-fader) or effects (post-fader).'],
['Subgroup','Bus that sub-mixes several channels before the master.'],
['Insert point','Patch point to route a single channel through an external processor and back.'],
['PFL / Solo','Listen to one channel in headphones without changing the main output.'],
['Equaliser (EQ)','Boosts or cuts frequency bands to shape tone.'],
['Compressor','Reduces dynamic range above a threshold by a ratio.'],
['Limiter','Very high-ratio compressor; a brick wall that stops peaks passing the threshold.'],
['Threshold / Ratio','Level where compression starts / how strongly it reduces.'],
['Power amplifier','Raises line level to speaker level to drive loudspeakers.'],
['Oscillation','Periodic back-and-forth motion about a mean position.'],
['Mean position','Rest position where no net force acts.'],
['Time period (T)','Time for one complete oscillation; f = 1/T.'],
['Simple harmonic motion','Oscillation where restoring force ∝ displacement, towards the mean position.'],
['Mono','Single-channel audio; same sound from all speakers.'],
['Stereo','Two-channel (L/R) audio giving direction and space.'],
['5.1 surround','Five speakers + one subwoofer.'],
['Quadraphonic','Early four-channel surround system.']
],
mcq:[
['The audible frequency range for humans is:',['20 Hz – 20 kHz','2 Hz – 2 kHz','200 Hz – 200 kHz','20 kHz – 200 kHz'],0,''],
['Sound waves are:',['Longitudinal','Transverse','Electromagnetic','Static'],0,'Particles vibrate in the direction of travel.'],
['Pitch mainly depends on:',['Frequency','Amplitude','Phase','Wavelength only'],0,''],
['The wavelength of 113 Hz in air (v = 1130 ft/s) is:',['10 ft','1 ft','113 ft','11.3 ft'],0,'λ = v/f = 1130/113.'],
['Which bones are in the middle ear?',['Malleus, incus, stapes','Cochlea, vestibule, canal','Pinna, canal, drum','Femur, tibia, fibula'],0,''],
['Which part converts vibrations to electrical nerve signals?',['Hair cells in the cochlea','Eardrum','Pinna','Eustachian tube'],0,''],
['Long exposure above which level can cause hearing loss?',['85 dBA','40 dBA','60 dBA','20 dBA'],0,''],
['Which band (2–4 kHz) is the ear most sensitive to?',['Upper midrange','Sub-bass','Bass','Brilliance'],0,''],
['Too much energy around 250–500 Hz makes a mix sound:',['Muddy','Airy','Thin','Harsh'],0,''],
['Low frequencies bend around obstacles easily because of:',['Diffraction','Refraction','Absorption','Reflection'],0,''],
['When two waves are out of phase they:',['Cancel (destructive interference)','Double in frequency','Become ultrasound','Reflect'],0,''],
['Which microphone needs phantom power?',['Condenser','Dynamic','Ribbon (always)','Carbon'],0,''],
['Phantom power is usually:',['+48 V DC','230 V AC','5 V AC','12 V AC'],0,''],
['A heart-shaped pickup pattern is:',['Cardioid','Omnidirectional','Figure-8','Bidirectional'],0,''],
['The best mic for picking up dialogue from a boom out of frame:',['Shotgun','Omni lavalier on table','Ribbon','Boundary'],0,''],
['Balanced cables reduce noise by:',['Sending an inverted copy that cancels noise at the input','Using thicker plastic','Using fibre optics only','Being shorter'],0,''],
['The professional 3-pin locking mic connector is:',['XLR','RCA','TS','HDMI'],0,''],
['A TS jack is:',['Mono unbalanced','Stereo balanced','Digital optical','Video only'],0,''],
['On a mixer, a pre-fader aux is mainly used for:',['Foldback / monitor mixes','Reverb that follows the fader','Main output','Phantom power'],0,''],
['A mixer described as 24×4×2 has:',['24 inputs, 4 subgroups, 2 outputs','24 outputs, 4 inputs, 2 groups','24 subgroups','24 speakers'],0,''],
['Which control should be set FIRST on a channel?',['Gain/trim','Pan','Aux','Master fader'],0,''],
['A compressor with threshold −14 dB and ratio 2:1 receives −10 dB. Output?',['−12 dB','−10 dB','−14 dB','−8 dB'],0,'4 dB over → 2 dB over.'],
['A limiter is best described as:',['A compressor with a very high ratio ("brick wall")','An EQ','A noise gate','A reverb'],0,''],
['A device that raises line level to drive loudspeakers is a:',['Power amplifier','Preamplifier','Mixer','DI box'],0,''],
['Proximity effect is:',['Bass boost when close to a directional mic','Treble loss far away','Feedback','Phase cancellation'],0,''],
['Male connectors are also called:',['Plugs','Jacks','Sockets','Ports'],0,''],
['In SHM, velocity is maximum at the:',['Mean position','Extreme position','Halfway to the extreme','Starting point only'],0,''],
['Which is periodic but NOT oscillatory?',['Hands of a clock','A pendulum','A tuning fork','A guitar string'],0,''],
['Amplitude of oscillation decides:',['Loudness','Pitch','Timbre','Speed of sound'],0,''],
['A 5.1 system has:',['Five speakers + one subwoofer','Five subwoofers + one speaker','Six speakers, no sub','Two speakers'],0,''],
['Telephone calls usually use:',['Mono','Stereo','5.1','Quadraphonic'],0,''],
['Too much low-midrange (250–500 Hz) makes audio sound:',['Muddy','Bright','Thin','Airy'],0,''],
['Cymbals and hi-hats are mainly in the:',['Brilliance band (6–20 kHz)','Sub-bass band','Bass band','Low midrange'],0,'']
],
exam_q:[
{q:'What is sound? Explain frequency, amplitude, wavelength and phase with a diagram.',m:12,a:`Sound is a mechanical vibration that travels as a longitudinal pressure wave (compressions and rarefactions) through a medium (solid, liquid, gas). Humans hear 20 Hz – 20 kHz.

Frequency – number of cycles per second (Hz); heard as pitch. e.g. A = 440 Hz.
Amplitude – height of the wave / size of the pressure change; heard as loudness; measured in dB.
Wavelength – distance travelled in one cycle; λ = v/f; low frequency = long wavelength (100 Hz ≈ 3.4 m), high frequency = short.
Phase – the point in the cycle a wave is at, or its timing relative to another wave; two identical waves 180° out of phase cancel (important when two mics pick up the same source).
Diagram: draw a sine wave with axis "time", label one cycle (period), amplitude (peak height) and wavelength.`},
{q:'Describe the structure of the human ear and explain how we hear.',m:12,a:`Outer ear – pinna collects sound; ear canal leads to the eardrum.
Middle ear – eardrum vibrates; the ossicles (malleus, incus, stapes) amplify the vibrations and pass them to the oval window of the cochlea; Eustachian tube balances pressure.
Inner ear – the fluid-filled cochlea; vibration creates a travelling wave on the basilar membrane; hair cells (stereocilia) bend, opening channels that create electrical signals; semicircular canals give balance.
The auditory nerve carries the signals to the brain which interprets them as sound.
(Add: high frequencies are detected near the base, low near the apex; damaged hair cells do not regrow → NIHL.)`},
{q:'Explain the 7 frequency bands of the audio spectrum.',m:10,a:`Sub-bass 20–60 Hz – felt more than heard, power.
Bass 60–250 Hz – fullness/fatness; too much = boomy.
Low midrange 250–500 Hz – bass presence; too much = muddy.
Midrange 500 Hz–2 kHz – instrument prominence; too much = tinny, fatiguing.
Upper midrange 2–4 kHz – attack & voice intelligibility; ear very sensitive.
Presence 4–6 kHz – clarity & definition; too much = harsh.
Brilliance 6–20 kHz – sparkle & air; too much = hiss.`},
{q:'Compare dynamic and condenser microphones, and explain polar patterns.',m:12,a:`Dynamic: diaphragm attached to a coil moving in a magnetic field (electromagnetic induction); no power needed; rugged; handles high SPL; less detail. Uses: live vocals, ENG interviews, drums.
Condenser: diaphragm is one plate of a capacitor; needs phantom power (+48 V) or battery; very sensitive; wide, detailed frequency response; fragile. Uses: studio voice-over, shotgun boom mics, acoustic instruments.

Polar patterns (direction of sensitivity):
• Omnidirectional – all directions (lavaliers, ambience).
• Cardioid – front, rejects rear (vocals, stage).
• Super/hyper-cardioid – narrower front, small rear lobe.
• Figure-8 – front and back, rejects sides (two-person interview).
• Shotgun/lobar – very narrow front (film boom).
(Draw the shapes.)`},
{q:'With a diagram, explain the signal flow through an audio mixer channel.',m:15,a:`Input (XLR mic / ¼" line) → Preamp & gain/trim (+ pad, phantom power) → High-pass filter & phase reverse → Insert point (out to compressor and back) → EQ (low/mid/high) → Pre-fader aux sends (foldback) → Mute & channel fader → Post-fader aux sends (effects like reverb) → Pan & routing (subgroups / main L-R bus) → Master section (group faders, aux masters, FX returns, master fader) → Metering → Outputs to recorder, transmitter, PA or editing system.
Explain each block in one line. Note gain staging: fader at 0 dB, meter peaking around 0 VU for best S/N ratio without clipping.`},
{q:'Explain the main functions of an audio mixer.',m:10,a:`1. Equalising – shaping tone by boosting/cutting frequency bands.
2. Level control & limiting – gain, faders, limiter to stop overload.
3. Effects processing – reverb, delay via aux send/return.
4. Switching – mute, on/off, input select, mic/line.
5. Grouping – subgroups/VCAs to control many channels with one fader.
6. Inserting – routing one channel through an external processor.
7. Sending & returning – aux sends for monitor mixes and effects.
8. Metering & monitoring – VU/PPM meters, solo/PFL, headphones, talkback.`},
{q:'Differentiate a compressor from a limiter. Explain threshold and ratio with an example.',m:8,a:`Compressor: reduces the dynamic range – when the signal goes above the threshold, the excess is reduced according to a ratio (e.g. 2:1, 4:1). Used on individual tracks/buses to control dynamics naturally; make-up gain raises overall level.
Limiter: a compressor with a very high ratio (10:1 to ∞:1) – a "brick wall" that stops the signal ever passing the threshold. Used on the master bus/broadcast output to prevent clipping.
Threshold = level at which processing starts. Ratio = how much reduction.
Example: threshold −14 dB, ratio 2:1. Input −10 dB is 4 dB over → output only 2 dB over = −12 dB.`},
{q:'Explain balanced and unbalanced cables and identify common audio connectors.',m:10,a:`Balanced: three conductors – hot (+), cold (−, inverted copy), shield. At the receiving end the cold signal is flipped back and added, so any noise picked up on both wires cancels (common-mode rejection). Good for long runs. Connectors: XLR, TRS.
Unbalanced: signal + shield only; noise is picked up; keep cables short. Connectors: TS, RCA, 3.5 mm.
Connectors: XLR (pro mics, locking, 3-pin), ¼" TS (instruments), ¼" TRS (headphones/balanced line), 3.5 mm mini (consumer), RCA/phono (consumer line), Speakon (speakers), Optical/TOSLINK & AES/EBU (digital), combo jack (XLR + ¼").`},
{q:'Explain reflection, diffraction and interference of sound with examples.',m:9,a:`Reflection – sound bounces off hard surfaces; angle of incidence = angle of reflection. Causes echo and reverberation; controlled in studios with absorbers/diffusers.
Diffraction – sound bends around obstacles or through openings when wavelength is similar to/larger than the object. Low frequencies (long λ) diffract easily – you hear bass from the next room; high frequencies make a "sound shadow".
Interference – overlapping waves add: in phase = constructive (louder), out of phase = destructive (quieter/dead spots); causes comb filtering when two mics pick up the same voice at different distances.`},
{q:'Explain oscillation and its relationship to sound. Describe periodic, oscillatory and simple harmonic motion.',m:12,a:`Oscillation: periodic back-and-forth motion about a mean position (guitar string, pendulum, air particles). Terms: mean position, amplitude (loudness), time period T, frequency f = 1/T (pitch).
Periodic – repeats at regular intervals (clock hands); oscillatory – back-and-forth around a fixed mean position (tuning fork, speaker diaphragm); SHM – restoring force proportional to displacement towards the mean; acceleration max at extremes, velocity max at mean (small-angle pendulum); linear and angular SHM.
Sound: vibrating objects make air particles oscillate (not travel); energy moves as a wave; microphones convert oscillations to electrical signals, speakers convert back.`},
{q:'Compare mono, stereo, 5.1 surround and quadraphonic sound with examples.',m:10,a:`Mono – one channel; same sound all speakers; flat, centred; telephone, old radio/TV, some news.
Stereo – two channels L/R; space & direction; music on headphones, YouTube, TV.
5.1 – five speakers (FL, FR, C, RL, RR) + subwoofer; immersive; cinemas, home theatre, games, OTT.
Quadraphonic – four channels/speakers around listener; early surround; rare today.`}
],
files:['02 Audio Technology/Leson notes frm the Presentation.pdf','02 Audio Technology/Sound Intro.pdf','02 Audio Technology/Basics of Sound.pdf','02 Audio Technology/Characteristics of Sound Waves.pdf','02 Audio Technology/Audio Spectrum.pdf','02 Audio Technology/Human ear.pdf','02 Audio Technology/How Do We Hear.pdf','02 Audio Technology/Binaural Hearing.pdf','02 Audio Technology/Microphones.pdf','02 Audio Technology/Microphone Types.pdf','02 Audio Technology/What are polar patterns.pdf','02 Audio Technology/AV - Cables and Connectors .pdf','02 Audio Technology/BasicAudioMixerDocument.pdf','02 Audio Technology/Limiter Vs Compressor.pdf','02 Audio Technology/Power-amplifier-basics.pdf','02 Audio Technology/Behringer-Xenyx-X1832USB-User-Manual.pdf','02 Audio Technology/Audio Mixer Assignement 1.pdf','02 Audio Technology/Propagation of Sound.mp4','02 Audio Technology/Sound Properties (Amplitude, Period, Frequency, Wavelength) _ Physics _ Khan Academy.mp4']
});
