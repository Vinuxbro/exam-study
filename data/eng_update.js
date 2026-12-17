/* English: lecturer's materials (M.S. Dilhara Perera) and the two past papers, added in front of the general notes. */
(() => {
const m = MODULES.find(x => x.id === 'english'); if (!m) return;
const NEW = [
{h:'A. Exam pattern (from the two past papers)', html:`<p>3 hours · 6 questions · answer all · 100 marks. <b>Part A</b> on the paper, <b>Part B</b> on separate sheets. You lose marks for spelling and grammar.</p>
<table><tr><th>Paper</th><th>Questions</th></tr>
<tr><td>Jan 2026 (2024 batch)</td><td>Q1 passive voice fill-in (10) · Q2 interview dialogue (25) · Q3 make sentences + verb forms (20) · Q4 comprehension + word meanings (20) · Q5 formal email 80–100 words (15) · Q6 summary 50–60 words (10)</td></tr>
<tr><td>2024 (2022 batch)</td><td>Q1 fill blanks: email/CV/proposal words (20) · Q2 comprehension (20) · Q3 short answers on interviews and reports (20) · Q4 describe a bar chart, 100+ words (10) · Q5 formal letter 125–150 words (20) · Q6 opinion paragraph 100–150 words (10)</td></tr></table>
<p>Email marking: <b>C</b>ontent 4 · <b>L</b>anguage 4 · <b>O</b>rganisation 4 · <b>M</b>echanics 3.</p>`},
{h:'B. Passive voice – all tenses (lecturer\'s slides)', html:`<p>Active: <b>Subject + verb + object</b> → Passive: <b>Object + be + V3 (past participle) + by + subject</b>.</p>
<table><tr><th>Tense</th><th>Passive form</th><th>Example</th></tr>
<tr><td>Present simple</td><td>am/is/are + V3</td><td>The classroom <b>is cleaned</b> by the students every day.</td></tr>
<tr><td>Present continuous</td><td>am/is/are + being + V3</td><td>The classroom <b>is being cleaned</b> now.</td></tr>
<tr><td>Present perfect</td><td>has/have + been + V3</td><td>The classroom <b>has been cleaned</b>.</td></tr>
<tr><td>Past simple</td><td>was/were + V3</td><td>The classroom <b>was cleaned</b> yesterday.</td></tr>
<tr><td>Past continuous</td><td>was/were + being + V3</td><td>The classroom <b>was being cleaned</b>.</td></tr>
<tr><td>Past perfect</td><td>had + been + V3</td><td>The classroom <b>had been cleaned</b>.</td></tr>
<tr><td>Future simple</td><td>will be + V3</td><td>The classroom <b>will be cleaned</b> tomorrow.</td></tr>
<tr><td>Future perfect</td><td>will have been + V3</td><td>The classroom <b>will have been cleaned</b>.</td></tr></table>
<p><b>Negative:</b> put <i>not</i> after the first helper – is not cleaned · was not being cleaned · has not been cleaned · will not have been cleaned.<br>
<b>Question:</b> move the first helper to the front – <i>Is</i> the classroom cleaned…? · <i>Has</i> the classroom been cleaned…? · <i>Will</i> the classroom be cleaned…?<br>
<b>Pronouns change:</b> I→me, he→him, she→her, we→us, they→them (I will call you → You will be called by me).</p>
<p><b>When to use passive:</b> 1 the doer is unknown, unimportant or obvious (He has been arrested) · 2 to be more polite/formal (The car hasn't been cleaned) · 3 the action matters more – processes, reports, news, headlines, adverts (30 people were killed in the earthquake) · 4 to put emphasis on the agent (The library will be opened by the Queen).</p>
<p><b>Sentence rules:</b> subject + verb, capital letter at the start, full stop / ? / ! at the end.</p>`},
{h:'C. Tenses & making sentences (revision paper)', html:`<table><tr><th>Clue word</th><th>Tense</th><th>Example</th></tr>
<tr><td>usually, every day, every Sunday</td><td>Present simple</td><td>My father <b>cooks</b> dinner every Sunday.</td></tr>
<tr><td>now, right now, at the moment, Look!</td><td>Present continuous</td><td>The cat <b>is sleeping</b> on the couch at the moment.</td></tr>
<tr><td>already, yet, never…before, ever</td><td>Present perfect</td><td>We <b>have not finished</b> the report yet.</td></tr>
<tr><td>since, for (still going)</td><td>Present perfect (continuous)</td><td>She <b>has been learning</b> Spanish for two years.</td></tr>
<tr><td>yesterday, last week, ago</td><td>Past simple</td><td>He <b>bought</b> a phone last week.</td></tr>
<tr><td>when + past simple (interrupted)</td><td>Past continuous</td><td>They <b>were playing</b> cricket when it started to rain.</td></tr>
<tr><td>by the time / when + earlier action</td><td>Past perfect</td><td>The train <b>had already left</b> when I arrived.</td></tr>
<tr><td>next week, tomorrow</td><td>Future</td><td>They <b>will travel</b> to Kandy next week.</td></tr>
<tr><td>by next year</td><td>Future perfect</td><td>By next year I <b>will have completed</b> my course.</td></tr></table>
<p><b>Making meaningful sentences:</b> find the subject → verb → object → place → time. e.g. <i>hard/was/the/exam/although/she/passed</i> → <b>Although the exam was hard, she passed.</b> · <i>east/rises/the/in/sun/the</i> → <b>The sun rises in the east.</b> · <i>bring/forget/don't/your/ID/to</i> → <b>Don't forget to bring your ID.</b> · <i>hard/unless/success/you/work/achieve/cannot/you</i> → <b>You cannot achieve success unless you work hard.</b></p>`},
{h:'D. Emails (lecturer\'s slides)', html:`<p><b>Format:</b> recipient's address (To) → Subject → Greeting → Introduction → Body → Closing remarks → Sign-off.</p>
<p><b>Subject</b> short and clear: "Compulsory Meeting: 11th of May at 10.00 a.m."</p>
<p><b>Greeting:</b> name known → Dear Mr. Weerasinghe / Dear Professor Silva · only title → Dear Director · group → Dear Students / Dear Team · nothing known → Dear Sir/Madam, To whom it may concern.</p>
<p><b>Introduction:</b> Thank you for your prompt reply. · I am writing to inform you about… · This is to inform you that… · I am writing to you regarding… · I would like to request… · As per our conversation this morning…</p>
<p><b>Body:</b> details, a new paragraph for each point. <b>Closing remarks:</b> Thank you for your consideration. · If you have any questions, don't hesitate to contact me. · I look forward to hearing from you.</p>
<p><b>Sign-off:</b> Best regards, / Sincerely, / Warm regards, / Thanks and regards, + your name (and position).</p>
<p><b>Model (past paper type – change interview date):</b><br>To: hr@marketinglk.com · Subject: Request to Reschedule Internship Interview<br>Dear Sir/Madam,<br>Thank you for shortlisting me for the internship at MarketingLk. I am writing regarding my interview on [date] at [time]. Unfortunately, it clashes with an important university examination on the same day.<br>I would like to request a different time or date, preferably [suggest two options]. I am still very interested in this opportunity.<br>Thank you for your understanding. I look forward to hearing from you.<br>Best regards,<br>[Name] · [phone]</p>`},
{h:'E. Formal & informal letters (lecturer\'s slides)', html:`<table><tr><th>Informal</th><th>Formal</th></tr>
<tr><td>Contractions (don't), idioms ("over the moon"), phrasal verbs (find out, go up), imperatives, "!", TV, a lot, very/really</td><td>No contractions or idioms; discover, increase; "at your earliest convenience"; much/many; furthermore, moreover; no "!"; passive voice</td></tr></table>
<p><b>Informal phrases:</b> Thanks for your letter · How are things? · By the way… · Anyway, the reason I am writing… · I am so pleased to hear… · Write back soon · Give my kind regards to… · Best wishes.</p>
<p><b>Formal letter layout:</b> your address → date → receiver's address → Dear Sir/Madam, → <b>subject heading</b> → body (purpose → details → request) → closing line → Yours faithfully, → name and position.</p>
<table><tr><th>Type</th><th>Start with</th><th>End with</th></tr>
<tr><td>Complaint</td><td>I am writing to express my dissatisfaction with… / I would like to draw your attention to…</td><td>I hope you will take immediate action… / I look forward to hearing from you soon.</td></tr>
<tr><td>Request</td><td>I am writing to ask permission for… / I would like to know…</td><td>I would be grateful if you could… / Thanking you in advance.</td></tr>
<tr><td>Apology</td><td>I am sorry about… / Please accept our apologies for…</td><td>We apologise for the inconvenience caused.</td></tr>
<tr><td>Thanks</td><td>I would like to convey my hearty thanks…</td><td>Thank you once again for…</td></tr>
<tr><td>Congratulations</td><td>Let me take this opportunity to congratulate you…</td><td>I wish you all the best in your future career.</td></tr></table>
<p>Other types: thank-you, business, recommendation, job application, resignation, invitation.</p>
<p><b>Lecturer's model (request):</b> The Secretary, English Literary Association → 29th November 2026 → The Director, National Museum, Colombo → Dear Sir/Madam, → <i>Request for Permission to Visit the National Museum</i> → I am writing on behalf of… · date, time and number of people · We would be grateful if you could… (special collection, tour guide) · permission for photographs and lunch → We look forward to receiving your positive response. Thank you for your kind consideration. → Yours faithfully, The Secretary.</p>`},
{h:'F. Memorandums (lecturer\'s slides)', html:`<p><b>Memo</b> = a document for communication <b>within a company</b>; less formal than a letter; clear, concise, convenient, inexpensive, a written record; sent to co-workers and colleagues.</p>
<p><b>Purpose:</b> to inform readers of specific information · to persuade others to take action, give feedback or react to a situation.</p>
<p><b>General format:</b> Heading · Message · Tone · Length · Format guidelines.<br>
<b>Heading:</b> To: · From: · Date: · Subject:<br>
<b>Message:</b> opening (purpose) → body (details; lists can be bulleted or numbered) → conclusion (remind why). "As a result of yesterday's meeting…" · "This is a kind reminder of…" · add contact details at the bottom.<br>
<b>Tone:</b> clear, concise, professional, direct. <b>Length:</b> short. <b>Format:</b> 1-inch margins, all lines from the left, single spaced, signed with initials or name.</p>
<p><b>Types:</b> internal, external, policy, meeting, informational, action, confirmation, request, directive.</p>
<p><b>Memo or not?</b> Staff meeting notice, reminder to submit marks, new attendance policy = memo. Birthday greeting to a friend, a poem = not a memo.</p>
<p><b>Model:</b><br>To: All lecturers · From: Department Secretary · Date: 18 December 2026 · Subject: Departmental Meeting<br>This is to inform you that a departmental meeting will be held on 22 December at 10.00 a.m. in the board room. The agenda: 1. exam results 2. next semester timetable. Attendance is compulsory. Please contact me on 077 xxx xxxx if you cannot attend.<br>– K. Silva</p>`},
{h:'G. Report writing (lecturer\'s slides)', html:`<p><b>Report</b> = a structured document that presents information, findings and analysis on a specific topic to a specific audience. Usually from a lower authority to a senior authority.</p>
<p><b>Purposes / uses:</b> communication of information · documentation · analysis and interpretation · decision-making support · accountability · planning · monitoring progress · knowledge sharing.</p>
<p><b>Features:</b> informational · orderly presentation of facts · specific audience · specific purpose. <b>Requirements:</b> clarity, objectivity, conciseness, continuity.</p>
<p><b>Types:</b> written (formal, accurate, permanent record) vs oral (face-to-face, informal, quick) · formal vs informal · informational (facts only, no opinions) · interpretive (analyses and concludes) · routine (weekly/monthly updates).</p>
<p><b>Plan:</b> identify readers → purpose → questions → research → conclusions → recommendations → write.</p>
<p><b>Format:</b> title page → acknowledgement → contents → abstract/executive summary → introduction → methodology → findings → analysis & discussion → conclusion → recommendations → appendices.</p>
<p><b>Report vs essay:</b> a report has headings, facts and recommendations for a reader who will act; an essay argues ideas in continuous paragraphs.</p>`},
{h:'H. CV writing & interviews (lecturer\'s slides)', html:`<p><b>Curriculum Vitae</b> (Latin) = "the course of one's life". Purpose: get the reader interested enough to meet you → get the interview → show education, experience, skills, interests.</p>
<p><b>5 C's:</b> Clear · Concise · Complete · Consistent · Current. Use bullet points, <b>reverse chronological</b> order (latest first), quantifiable results, ATS-friendly keywords.</p>
<p><b>Steps:</b> choose a format → name & contact details → personal statement → keywords & skills → work experience → strengths → education & certificates → references.</p>
<p><b>CV types:</b> chronological, functional, academic, skill-based, creative, hybrid.</p>
<p><b>Interview</b> = an opportunity for the candidate to meet company representatives and present qualifications; a mutual exchange of information. <b>Interviewer</b> = the employer's representative who asks the questions. <b>Interviewee</b> = the candidate who answers.</p>
<p><b>Job description</b> = the tasks and responsibilities (title, location, summary, duties, conditions). <b>Job specification</b> = what the person must have (qualifications, experience, skills, training).</p>
<p><b>Interview types:</b> traditional (CV-based, direct questions) · case-based (hypothetical problem) · situational · behavioural (real past examples) · competency-based. A <b>structured interview</b> asks every candidate the same planned questions in the same order.</p>
<p><b>Prepare:</b> research the company · study the job description · practise common answers · prepare questions to ask · dress professionally · arrive early · bring CV and certificates.</p>
<p><b>Dialogue answers (past paper):</b> "Tell me about yourself" → name, HND in TV Programme Production at UCR, skills · "Why us?" → company's reputation + your interest · "Strengths" → teamwork, creativity, editing skills, with an example · "Five years" → grow into a senior role, more qualifications · "Stress" → plan, prioritise, break tasks into steps, stay calm · "Questions?" → What would a typical day look like? Training opportunities? · Closing → "Thank you for the opportunity. I look forward to hearing from you." · "Have a great day!" → "Thank you, you too!"</p>`},
{h:'I. Summarising (lecturer\'s slides)', html:`<p><b>Summary</b> = a concise restatement of the main ideas and key points of a text, <b>without personal opinion</b>. Keep · delete · paraphrase.</p>
<p><b>Techniques:</b> read actively and highlight main points · identify key ideas · paraphrase in your own words · keep only essential information (no examples).</p>
<p><b>Steps:</b> read thoroughly → note key points → organise logically → first draft → revise and cut repetition. Stay inside the word limit.</p>
<p><b>Mistakes:</b> adding opinions · too detailed or too vague · missing main points · ignoring the purpose.</p>
<p><b>Model (Jan 2026 Q6, ~55 words):</b> Natural disasters are sudden natural events, caused by weather or by changes inside the Earth, that harm people, property and the environment. Some have more than one cause. Climate change has increased their number, damaging homes, crops and food supply. Although deaths have fallen, poor areas suffer most, and early warnings and planning can reduce the impact.</p>`},
{h:'J. Describing a chart & opinion paragraph', html:`<p><b>Bar chart (2022-batch Q4):</b> Introduction (what the chart shows) → overview (main trend) → details with numbers → comparison → conclusion. Words: the highest, the lowest, twice as many as, slightly more than, whereas, while, in contrast, overall.</p>
<p><b>Model:</b> The bar chart shows the number of people who bought four ice cream flavours in Shop A and Shop B. Overall, chocolate was the most popular in Shop A, while mango was the favourite in Shop B. In Shop A, chocolate sales reached about 110, almost double mango and strawberry (60 each), and vanilla was the lowest at 50. In contrast, Shop B sold 100 mango ice creams, followed by strawberry (80) and chocolate (70). Vanilla was the least popular in both shops, with only 20 buyers in Shop B. In conclusion, customer preferences differed between the two shops, but vanilla sold poorly in both.</p>
<p><b>Opinion paragraph (100–150 words):</b> topic sentence with your opinion ("In my opinion, …") → reason 1 + example → reason 2 + example → admit the other side ("Although some argue…") → concluding sentence. Linkers: firstly, moreover, furthermore, however, therefore, in conclusion.</p>`},
];
const NEW_TERMS = [
['Passive voice', 'Object + be + V3 (+ by + doer). Used when the action matters more than the doer.'],
['Present perfect passive', 'has/have + been + V3 – The report has been written.'],
['Future perfect passive', 'will have been + V3 – The house will have been built by December.'],
['Memorandum (memo)', 'Short document for communication within an organisation, less formal than a letter.'],
['Memo heading', 'To, From, Date, Subject.'],
['Curriculum Vitae', 'Latin: "the course of one\'s life" – a summary of education, experience and skills.'],
['Reverse chronological order', 'The newest education or job is listed first in a CV.'],
['ATS-friendly CV', 'A CV with clear keywords that an Applicant Tracking System can read.'],
['Job description', 'The tasks and responsibilities that come with a job.'],
['Job specification', 'The qualifications, skills and experience a person needs to do the job.'],
['Structured interview', 'Every candidate is asked the same planned questions in the same order.'],
['Behavioural interview', 'Asks for real past examples of a skill.'],
['Executive summary', 'Short summary of a report\'s main points, conclusions and recommendations.'],
['Appendices', 'Extra materials at the end of a report: tables, questionnaires, transcripts.'],
['Informational report', 'Gives facts only, without opinions.'],
['Interpretive report', 'Analyses data and gives conclusions.'],
['Routine report', 'Regular update, e.g. weekly or monthly.'],
['Summary', 'Concise restatement of main ideas in your own words, without opinion.'],
['Call to action', 'A closing line telling the reader what to do next.'],
['Yours faithfully', 'Ending for a formal letter that starts "Dear Sir/Madam".'],
];
const NEW_MCQ = `
In passive voice, the main verb is always in the: | Past participle (V3) | -ing form | Base form | Past simple only
Passive of "The students are cleaning the classroom now." | The classroom is being cleaned by the students now. | The classroom is cleaned by the students now. | The classroom was being cleaned by the students now. | The classroom has cleaned by the students now.
Passive of "The students had cleaned the classroom." | The classroom had been cleaned by the students. | The classroom has been cleaned by the students. | The classroom was being cleaned by the students. | The classroom had cleaned by the students.
Passive of "They will have built the house by December." | The house will have been built by December. | The house will be built by December. | The house will have built by December. | The house would have been building by December.
Passive of "The chef does not cook rice." | Rice is not cooked by the chef. | Rice does not cooked by the chef. | Rice was not cooked by the chef. | Rice is not cooking by the chef.
Passive of "Does the nurse check the patients?" | Are the patients checked by the nurse? | Do the patients checked by the nurse? | Is the patients checked by the nurse? | Are the patients checking by the nurse?
Passive of "Did the police catch the thief?" | Was the thief caught by the police? | Did the thief caught by the police? | Was the thief catch by the police? | Has the thief been catching by the police?
Passive of "I will call you tomorrow." | You will be called by me tomorrow. | You will be called by I tomorrow. | You will call by me tomorrow. | You are called by me tomorrow.
Passive of "They were not watching TV at 8 p.m." | TV was not being watched by them at 8 p.m. | TV was not watched by them at 8 p.m. | TV is not being watched by them at 8 p.m. | TV were not being watched by them at 8 p.m.
"Over the last century, several innovations ___ (introduce) to the world." | have been introduced | has introduced | were introducing | introduce
"Today, news articles ___ (publish) online within minutes." | are published | publish | were publishing | have publish
"He has been arrested" uses passive because the doer is: | Obvious (the police) | Very important | The subject | Unknown to the police
"The car hasn't been cleaned" instead of "You haven't cleaned the car" is used to be: | More polite | More informal | Shorter | Angrier
"The baby ___ (sleep) at the moment." | is sleeping | sleeps | slept | has slept
"I ___ (never / see) a dolphin before." | have never seen | never saw | am never seeing | had never see
"When I arrived at the station, the train ___ (already / leave)." | had already left | has already left | already leaves | was already leave
"She ___ (read) a book when her mother called her." | was reading | read | has read | is reading
"By next year, I ___ (complete) my English course." | will have completed | will complete | have completed | am completing
Correct order of "hard/unless/success/you/work/achieve/cannot/you": | You cannot achieve success unless you work hard. | Unless you cannot work hard you achieve success. | You work hard unless you cannot achieve success. | Success you cannot achieve unless hard you work.
The correct email order is: | Subject, greeting, introduction, body, closing remarks, sign-off | Greeting, sign-off, subject, body | Body, subject, greeting, closing | Sign-off, introduction, body, subject
If you don't know the name or the title, the email greeting is: | Dear Sir/Madam, | Hi there! | Dear Friend, | Hello Boss,
To email a group of students, the greeting is: | Dear Students, | Dear Sir/Madam, | To whom it may concern, | Dear Mr. Students,
Which is a suitable email closing remark? | I look forward to hearing from you. | See ya! | Bye bye. | That's all, OK?
Which feature belongs to a FORMAL letter? | No contractions and no idioms | Phrasal verbs like "find out" | Exclamation marks | "Over the moon"
"I would like to draw your attention to…" starts a letter of: | Complaint | Congratulation | Thanks | Apology
"I would be grateful if you could give me…" ends a letter of: | Request | Complaint | Resignation | Condolence
"Please accept our apologies for…" belongs to a letter of: | Apology | Request | Complaint | Recommendation
A memo is mainly used for communication: | Within a company | With a pen friend | In a newspaper | In a poem
The four parts of a memo heading are: | To, From, Date, Subject | Dear, Body, Yours, Name | Title, Abstract, Method, Findings | Address, Date, Salutation, Signature
A lecturer announcing a change in the exam date is a memo to: | Inform | Request feedback | Persuade to buy | Apologise
A faculty asking staff for comments on a new timetable is a memo to: | Obtain feedback | Inform only | Complain | Congratulate
Which is NOT a memo? | A birthday greeting to a friend | A reminder to submit marks | A new attendance policy | A staff meeting notice
A memo's tone should be: | Clear, concise and professional | Emotional and decorative | Funny and informal | Long and detailed
A report is usually sent from: | A lower authority to a senior authority | A friend to a friend | A shop to its customers | An author to readers of a novel
The four requirements of a report are clarity, objectivity, conciseness and: | Continuity | Creativity | Contractions | Comedy
A report that gives facts only, with no opinions, is: | Informational | Interpretive | Persuasive | Creative
A weekly or monthly update report is a: | Routine report | Oral report | Interpretive report | Creative report
Suggestions for action based on the findings go in the: | Recommendations | Acknowledgement | Appendices | Title page
Questionnaires and data tables go in the: | Appendices | Introduction | Title page | Abstract
"Curriculum Vitae" means: | The course of one's life | A letter of request | A job description | A list of references only
In a CV, information is normally presented in: | Reverse chronological order | Alphabetical order | Random order | Order of salary
Which is one of the 5 C's of a CV? | Concise | Colourful | Casual | Complex
The interviewee is the: | Candidate who is interviewed | Employer who asks questions | Receptionist | Company owner
Tasks and responsibilities of a job are listed in the: | Job description | Job specification | CV | Cover letter
An interview asking for real examples of a past skill is: | Behavioural | Traditional | Case-based | Unstructured chat
A summary should NOT include: | Personal opinions | Main ideas | Key points | Paraphrased sentences
In a summary you should leave out: | Examples and minor details | The main idea | The key points | The purpose of the text
`;
const NEW_EXAMQ = [
{q:'Fill in the blanks using the passive voice: "In recent years, technology ___ (transform)… Scientific advancements ___ (drive)… several innovations ___ (introduce)… information ___ (share) through newspapers… news articles ___ (publish) online… individuals ___ (equip) with smart devices… These devices ___ (integrate)… tasks ___ (complete) in seconds… advancements ___ (predict)."', m:10, a:`1 has been transformed · 2 have been driven · 3 have been introduced · 4 was shared · 5 has been revolutionized <i>(the sentence reads more naturally in active: "it has revolutionized")</i> · 6 are published · 7 are equipped · 8 have been integrated · 9 are completed / can be completed · 10 are predicted.<br>Tip: look at the time clue – "in recent years / over the last century" → has/have been; "in the past" → was/were; "today / currently" → is/are; "in the future" → will be / are predicted.`},
{q:'Complete an interview dialogue: tell me about yourself; why this company; your experience; strengths; five-year goals; motivation; handling stress; your questions; closing.', m:25, a:`<b>About yourself:</b> "My name is … I am following the HND in TV Programme Production Technology at University College of Ratmalana. I have skills in camera work, editing and sound."<br><b>Why us:</b> "Your company is well known for quality productions, and this role matches my skills and interests."<br><b>Experience:</b> "I worked on college productions as an editor and camera assistant, which taught me teamwork and meeting deadlines."<br><b>Strengths:</b> "I am hard-working, creative and a good team player – for example, I edited a short film on time under pressure."<br><b>Five years:</b> "I see myself as a senior editor/producer with more qualifications and experience."<br><b>Motivation:</b> "Learning new skills and seeing a finished project succeed motivates me."<br><b>Stress:</b> "I plan my work, prioritise tasks, break them into steps and stay calm."<br><b>Questions:</b> "What does a typical day look like? Are there training opportunities?"<br><b>Closing:</b> "Thank you for the opportunity. I look forward to hearing from you." · "Thank you, you too!"`},
{q:'Write a formal email (80–100 words) to the HR Manager of MarketingLk asking to change your internship interview date because it clashes with a university exam.', m:15, a:`To: hr@marketinglk.com<br>Subject: Request to Reschedule Internship Interview<br><br>Dear Sir/Madam,<br>Thank you for shortlisting me for the internship at MarketingLk. I am writing regarding my interview scheduled on 20th January at 10.00 a.m. Unfortunately, it clashes with an important university examination on the same day.<br>I would therefore like to request a different time or date. I am available on 21st or 22nd January at any time. I remain very interested in this opportunity.<br>Thank you for your understanding. I look forward to hearing from you.<br><br>Best regards,<br>Nimal Perera<br>077 123 4567<br><i>Marks: Content 4 · Language 4 · Organisation 4 · Mechanics 3.</i>`},
{q:'Write a formal email to a Course Administrator requesting your course completion certificate for a Digital Marketing course.', m:15, a:`Subject: Request for Course Completion Certificate<br>Dear Sir/Madam,<br>I am writing to request my course completion certificate for the Digital Marketing course, which I completed in November 2026 (Student ID: DM1234). I have not yet received the certificate, and I need it urgently for job applications.<br>I would be grateful if you could issue it at your earliest convenience or let me know when I can collect it.<br>Thank you for your assistance. I look forward to your reply.<br>Best regards,<br>[Name] · [phone]`},
{q:'Write a summary (50–60 words) of the passage "Natural Disasters and Their Impact on Human Life".', m:10, a:`Natural disasters are sudden natural events, caused by weather or by changes inside the Earth, that harm people, property and the environment. Some have several causes. Climate change has increased their number, damaging homes, crops and food supply. Although deaths have fallen, poorer areas suffer most, and early warnings and planning can reduce the impact. <i>(≈55 words)</i>`},
{q:'Write a formal letter of invitation (125–150 words) to the CEO of your institute to be chief guest at a Social Services Club event.', m:20, a:`The Secretary, Social Services Club, University College of Ratmalana.<br>18th December 2026<br>The Chief Executive Officer, University College of Ratmalana.<br>Dear Sir/Madam,<br><b>Invitation to the "Helping Hands" Blood Donation Campaign</b><br>On behalf of the Social Services Club, I am pleased to invite you as the chief guest at our blood donation campaign, "Helping Hands", which will be held on 10th January 2027 from 9.00 a.m. to 3.00 p.m. in the main auditorium.<br>This event is organised with the National Blood Transfusion Service to help patients in need. It also encourages students to take part in community service.<br>Your presence would greatly motivate our members and the donors. We would be grateful if you could confirm your participation at your earliest convenience.<br>Thank you for your kind consideration.<br>Yours faithfully,<br>[Name]<br>Secretary, Social Services Club`},
{q:'You are a manager. Write a formal letter of apology (125–150 words) to Mr. Robert Smith about an incorrect promotional email with outdated prices.', m:20, a:`Dear Mr. Smith,<br><b>Apology for the Incorrect Promotional Email</b><br>Thank you for contacting us. I sincerely apologise for the promotional email you received on 12th December, which contained outdated prices and product details. This was a mistake made by our team, and I regret the confusion and inconvenience it caused.<br>The correct information is as follows: [correct prices / products]. The updated offer is also available on our website. To prevent this from happening again, we have introduced an extra checking step before any email is sent.<br>As a token of our apology, we would like to offer you a 10% discount on your next purchase.<br>Thank you for your patience and understanding. Please do not hesitate to contact me if you have any further questions.<br>Yours sincerely,<br>[Name]<br>Manager`},
{q:'Describe the bar chart of ice cream sales in Shop A and Shop B (at least 100 words).', m:10, a:`See Notes section J for the model answer. Structure: what the chart shows → overall trend → Shop A figures (chocolate 110, mango 60, strawberry 60, vanilla 50) → Shop B figures (mango 100, strawberry 80, chocolate 70, vanilla 20) → comparison → conclusion.`},
{q:'Write an opinion paragraph (100–150 words): "Making remote work a permanent option is beneficial for companies and employees."', m:10, a:`In my opinion, making remote work a permanent option is beneficial for both companies and employees. Firstly, employees save time and money because they do not have to travel every day, which improves their work-life balance. Moreover, companies can reduce costs such as office rent and electricity, and they can hire talented people from any area. Many workers are also more productive when they can work in a quiet, comfortable place. Although some people argue that remote work reduces teamwork, this problem can be solved with regular online meetings and occasional office days. Therefore, a flexible remote-work option helps employees stay motivated and helps companies save money and grow.`},
{q:'Answer briefly: Who is the interviewer and the interviewee? Name three types of interviews. What is a structured interview? Give three ways to prepare for an interview.', m:12, a:`Interviewer – the employer's representative who asks the questions. Interviewee – the candidate who answers. Types – traditional, behavioural, situational, case-based, competency-based. Structured interview – every candidate is asked the same planned questions in the same order. Preparation – research the company, study the job description, practise answers, prepare questions, dress well and arrive early.`},
{q:'Give two uses of report writing, two types of reports and two features of a well-written report.', m:8, a:`Uses – communicate information, support decision-making, keep a record (documentation), monitor progress. Types – informational, interpretive, routine, formal/informal, written/oral. Features – clear, objective (facts, no bias), concise, well organised with headings, written for a specific audience and purpose.`},
{q:'Write a memo from the department head informing students about a new classroom attendance policy.', m:10, a:`To: All students, Department of TV Production<br>From: Head of Department<br>Date: 18 December 2026<br>Subject: New Classroom Attendance Policy<br><br>This is to inform you that a new attendance policy will begin on 5 January 2027.<br>1. Students must attend at least 80% of lectures to sit the final examination.<br>2. Attendance will be marked within the first 10 minutes of each lecture.<br>3. Medical leave must be supported by a certificate.<br>Please follow these rules carefully. For questions, contact the department office on 011 xxx xxxx.<br>– Head of Department`},
];
const PAPER = {title:'Past papers – English (Jan 2026, 2024 batch · and 2024, 2022 batch)', rules:'3 hours · 6 questions · answer all · 100 marks · Part A on the paper, Part B on separate sheets · spelling and grammar are penalised.', minutes:180, questions:[
{q:'<b>2026 Q1.</b> Fill in the blanks using the passive voice – "Evolution of Technology" (10 verbs: transform, drive, introduce, share, revolutionize, publish, equip, integrate, complete, predict). <i>(10)</i>', a:'has been transformed · have been driven · have been introduced · was shared · has revolutionized / has been revolutionized · are published · are equipped · have been integrated · are completed · are predicted.'},
{q:'<b>2026 Q2.</b> Complete the interview dialogue (about yourself, why this company, experience, strengths, 5-year goals, motivation, stress, your questions, closing). <i>(25)</i>', a:'See the model answer in the Exam questions tab. Answer every line in full, polite sentences.'},
{q:'<b>2026 Q3.</b> (i) Make meaningful sentences: hard/was/the/exam/although/she/passed · east/rises/the/in/sun/the · bring/forget/don\'t/your/ID/to · problem/can/me/this/with/help/you · explained/the/teacher/that/homework/is/important/for/their/learning. (ii) Verb forms: She usually ___ (go) · The cat ___ (sleep) at the moment · We ___ (not/finish) yet · She ___ (learn) Spanish for two years now · My father ___ (cook) every Sunday. <i>(20)</i>', a:'(i) Although the exam was hard, she passed. · The sun rises in the east. · Don\'t forget to bring your ID. · Can you help me with this problem? · The teacher explained that homework is important for their learning.<br>(ii) goes · is sleeping · have not finished · has been learning (or has learned) · cooks.'},
{q:'<b>2026 Q4.</b> Comprehension on "progress" – technology and information, emotional impact of digital communication, why economic progress is contradictory, the solution, the author\'s view, your view, and word meanings. <i>(20)</i>', a:'1 Information is no longer limited to libraries; a vast amount is available at the touch of a screen. 2 It can distance people emotionally, lack depth and empathy, and cause anxiety and low self-worth. 3 National incomes rise but wealth is shared unevenly; some enjoy comfort while others face job insecurity and poor healthcare. 4 Balance innovation with compassion, efficiency with equity and growth with environmental responsibility – a holistic view of development. 5 Neither fully positive nor negative: progress is not harmful in itself, the problem is how it is pursued. 7 A alienation · B degradation · C marginalized · D sustainability.'},
{q:'<b>2026 Q5.</b> Formal email (80–100 words): (a) ask MarketingLk HR to change your interview date, or (b) ask a Course Administrator for your certificate. <i>(15: C4 L4 O4 M3)</i>', a:'Models in the Exam questions tab.'},
{q:'<b>2026 Q6.</b> Summary (50–60 words) of "Natural Disasters and Their Impact on Human Life". <i>(10)</i>', a:'Model in Notes section I.'},
{q:'<b>2024 Q1.</b> Fill the blanks about email, CV and proposal writing using: activities, greeting, concise, communication, chronological, subject, budget, call to action, quantifiable, executive summary. <i>(20)</i>', a:'1 subject · 2 greeting · 3 call to action · 4 chronological · 5 quantifiable · 6 concise · 7 activities · 8 budget · 9 executive summary · 10 communication.'},
{q:'<b>2024 Q2.</b> Comprehension on Sri Lankan literature and translation (VishvaSahitya). <i>(20)</i>', a:'1 Rabindranath Tagore, in 1907. 2 Ediriweera Sarachchandra, Martin Wickramasinghe, Sybil Wettasinghe. 3 Japanese, Swedish, Danish, Dutch, Korean (also Chinese). 4 Mahagama Sekara. 5 Simon Nawagattegama, Sugathapala de Silva (or Madawala S. Rathnayake). 6 They know very little; only a few diaspora books are available and many professors do not know even Sarachchandra or Wickramasinghe. 7 Japanese "Sacred Treasure, Silver and Gold Star" (1996), Kerala Kumaran Asan World Prize (1981), Ramon Magsaysay Award (1988).'},
{q:'<b>2024 Q3.</b> Short answers on interviews (interviewer, interviewee, types, structured interview, preparation) and reports (uses, types, features). <i>(20)</i>', a:'See the Exam questions tab and Notes sections G and H.'},
{q:'<b>2024 Q4.</b> Describe the bar chart of ice cream sales (Shop A and Shop B) in at least 100 words. <i>(10)</i>', a:'Model in Notes section J.'},
{q:'<b>2024 Q5.</b> (a) Formal invitation letter to the CEO as chief guest, or (b) apology letter to Mr. Robert Smith about a wrong promotional email (125–150 words). <i>(20)</i>', a:'Models in the Exam questions tab.'},
{q:'<b>2024 Q6.</b> Opinion paragraph (100–150 words): remote work as a permanent option, or banning lotteries for charity fundraising. <i>(10)</i>', a:'Model (remote work) in the Exam questions tab. Structure: opinion → reason 1 → reason 2 → other side → conclusion.'},
], note:'The answer guides are written for you; they are not the official marking scheme.'};

m.lecturer = 'M.S. Dilhara Perera';
m.overview = 'Updated with your lecturer\'s materials (passive voice, emails, letters, memos, reports, CVs and interviews, summarising) and two real past papers. Sections A–J come from these; the older general notes follow.';
m.notes = NEW.concat(m.notes);
m.terms = NEW_TERMS.concat(m.terms.filter(t => !NEW_TERMS.some(n => n[0] === t[0])));
m.exam_q = m.exam_q.concat(NEW_EXAMQ);
m.paper = PAPER;
const _f = ['English/5-II English (2022 - Question Paper).pdf','English/English 5.pdf','English/PASSIVE VOICE.pdf','English/Revision Paper.pdf','English/Emails.pptx','English/Letter writing (1).pptx','English/Memorandums_Presentation.pptx','English/Report Writing.pptx','English/CV Writing and Facing an Interview (1).pptx','English/Summarizing.pptx'];
window.SOURCES.english = 'c'.repeat(NEW.length) + 'ggggggg'.slice(0, m.notes.length - NEW.length);
const have = new Set(m.mcq.map(q => q[0] + '|' + q[1][0]));
for (const line of NEW_MCQ.split('\n')) {
  const p = line.split(' | ').map(x => x.trim());
  if (p.length < 5 || have.has(p[0] + '|' + p[1])) continue;
  m.mcq.push([p[0], p.slice(1, 5), 0, p[5] || '']);
}
if (typeof MUST !== 'undefined') MUST.english = [].concat([
  ['Passive formula', 'Object + be (in the right tense) + V3 + by + doer.'],
  ['Passive by tense', 'is/are V3 · is being V3 · has been V3 · was V3 · was being V3 · had been V3 · will be V3 · will have been V3.'],
  ['When passive', 'Doer unknown/obvious · more polite/formal · action matters (news, reports, processes) · emphasise the agent.'],
  ['Email order', 'To → Subject → Greeting → Introduction → Body → Closing remarks → Sign-off (Best regards, name).'],
  ['Formal letter', 'Addresses + date → Dear Sir/Madam → subject heading → body → closing line → Yours faithfully.'],
  ['Formal vs informal', 'Formal: no contractions, idioms, "!" or phrasal verbs; use discover, increase, furthermore.'],
  ['Memo', 'Inside a company. To / From / Date / Subject. Clear, concise, professional. Purpose: inform or get action/feedback.'],
  ['Report', 'Lower → senior authority. Title page → summary → intro → method → findings → discussion → conclusion → recommendations → appendices.'],
  ['Report requirements', 'Clarity, objectivity, conciseness, continuity. Types: informational, interpretive, routine.'],
  ['CV', '"Course of one\'s life". 5 C\'s: clear, concise, complete, consistent, current. Reverse chronological.'],
  ['Interviews', 'Traditional, behavioural, situational, case-based, competency-based. Structured = same questions for all.'],
  ['Summary', 'Main ideas only, own words, no opinion, no examples, keep the word limit.'],
], MUST.english || []);
})();
