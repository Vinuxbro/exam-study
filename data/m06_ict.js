M({
id:'ict', code:'ICT', title:'ICT', lecturer:'', basis:'class',
overview:`<b>Covers (from the 5-II ICT class):</b> MS Excel – cell references, formulas &amp; functions (SUM, AVERAGE, MAX/MIN, COUNT family, IF, nested IF, SUMIF/COUNTIF/AVERAGEIF, RANK, VLOOKUP), conditional formatting, sort &amp; filter, charts; plus computer networking technologies. The exam is likely practical + theory – practise the lab sheets in Excel.`,
notes:[
{h:'1. Excel basics', html:`<ul><li><b>Workbook</b> = file; <b>worksheet</b> = sheet; <b>cell</b> = intersection of column (letter) and row (number), e.g. <b>B3</b>; <b>range</b> = A1:D10.</li>
<li>Every formula starts with <b>=</b>. Operators: + − * / ^ and &amp; (join text). Order: brackets → ^ → * / → + −.</li>
<li>Comparison: = &lt;&gt; &gt; &lt; &gt;= &lt;=.</li>
<li>Fill handle (drag the small square) copies formulas and series.</li>
<li>Common errors: <b>#DIV/0!</b> (divide by zero), <b>#VALUE!</b> (wrong data type), <b>#REF!</b> (deleted reference), <b>#NAME?</b> (misspelt function), <b>#N/A</b> (lookup not found), <b>####</b> (column too narrow).</li></ul>`},
{h:'2. Cell references', html:`<table><tr><th>Type</th><th>Example</th><th>When copied</th></tr>
<tr><td>Relative</td><td>A1</td><td>Changes row and column</td></tr>
<tr><td>Absolute</td><td><b>$A$1</b></td><td>Never changes – fixed cell (e.g. tax rate)</td></tr>
<tr><td>Mixed</td><td>$A1 / A$1</td><td>Column fixed / row fixed</td></tr></table>
<p>Press <b>F4</b> to toggle. Example: commission =B2*$E$1 copied down keeps E1 fixed.</p>
<p>Other sheet: =Sheet2!A1.</p>`},
{h:'3. Essential functions', html:`<table><tr><th>Function</th><th>Example</th><th>Does</th></tr>
<tr><td>SUM</td><td>=SUM(B2:B10)</td><td>Total</td></tr>
<tr><td>AVERAGE</td><td>=AVERAGE(B2:B10)</td><td>Mean</td></tr>
<tr><td>MAX / MIN</td><td>=MAX(B2:B10)</td><td>Highest / lowest</td></tr>
<tr><td>COUNT</td><td>=COUNT(B2:B10)</td><td>Counts numbers</td></tr>
<tr><td>COUNTA</td><td>=COUNTA(A2:A10)</td><td>Counts non-empty cells</td></tr>
<tr><td>COUNTBLANK</td><td>=COUNTBLANK(C2:C10)</td><td>Counts empty cells</td></tr>
<tr><td>ROUND</td><td>=ROUND(C2,2)</td><td>Round to 2 decimals</td></tr>
<tr><td>IF</td><td>=IF(C2>=50,"Pass","Fail")</td><td>Test a condition</td></tr>
<tr><td>Nested IF</td><td>=IF(C2>=75,"A",IF(C2>=65,"B",IF(C2>=50,"C","F")))</td><td>Grades</td></tr>
<tr><td>AND / OR</td><td>=IF(AND(B2>=40,C2>=40),"Pass","Fail")</td><td>Multiple conditions</td></tr>
<tr><td>COUNTIF</td><td>=COUNTIF(D2:D20,"Pass")</td><td>Count matching</td></tr>
<tr><td>SUMIF</td><td>=SUMIF(A2:A20,"Kandy",C2:C20)</td><td>Sum where condition true</td></tr>
<tr><td>AVERAGEIF</td><td>=AVERAGEIF(B2:B20,"Male",C2:C20)</td><td>Average where true</td></tr>
<tr><td>SUMIFS / COUNTIFS</td><td>=SUMIFS(C:C,A:A,"Kandy",B:B,"Jan")</td><td>Multiple criteria</td></tr>
<tr><td>RANK</td><td>=RANK(E2,$E$2:$E$20,0)</td><td>Position (0 = descending, 1 = ascending)</td></tr>
<tr><td>VLOOKUP</td><td>=VLOOKUP(A2,$G$2:$H$10,2,FALSE)</td><td>Look up a value in the first column of a table</td></tr>
<tr><td>TODAY / NOW</td><td>=TODAY()</td><td>Current date / date-time</td></tr>
<tr><td>Text</td><td>=UPPER(A2), =LEN(A2), =CONCAT(A2," ",B2), =LEFT(A2,3)</td><td>Text handling</td></tr></table>
<div class="tip">SUMIF syntax: <b>=SUMIF(range, criteria, [sum_range])</b>. RANK needs an <b>absolute</b> range so it doesn't shift when copied.</div>`},
{h:'4. Conditional formatting', html:`<ul><li>Automatically formats cells based on their values (Home → Conditional Formatting).</li>
<li><b>Highlight cells rules</b>: greater than, less than, between, equal to, text that contains, duplicate values.</li>
<li><b>Top/Bottom rules</b>: top 10, bottom 10%, above/below average.</li>
<li><b>Data bars, colour scales, icon sets</b> – visual comparison.</li>
<li><b>New rule with formula</b>: e.g. =$D2="Fail" to colour the whole row.</li>
<li>Manage rules / clear rules.</li></ul>`},
{h:'5. Sort, filter & charts', html:`<ul><li><b>Sort</b>: A→Z / Z→A, or custom sort by several columns (e.g. by Department then by Salary largest to smallest). Select the whole table first so rows stay together.</li>
<li><b>Filter</b> (Data → Filter): drop-down arrows to show only rows meeting criteria (text, number, date filters, top 10). Hidden rows are not deleted.</li>
<li><b>Advanced filter</b>: criteria range, copy results elsewhere.</li>
<li><b>Charts</b>: column/bar (compare), line (trend over time), pie (parts of a whole), scatter. Add chart title, axis titles, legend, data labels.</li>
<li>Freeze panes (keep headings visible), format as table, number formats (currency, %, date).</li></ul>`},
{h:'6. Computer networks', html:`<ul><li><b>Network</b> = two or more computers connected to share resources (files, printers, internet) and communicate.</li>
<li><b>PAN</b> (personal, Bluetooth) &lt; <b>LAN</b> (building/campus) &lt; <b>MAN</b> (city, e.g. linking divisional secretariats) &lt; <b>WAN</b> (country/world, e.g. Internet).</li>
<li><b>Server</b> = provides services/resources (higher configuration); <b>client</b> = requests and uses services. Also <b>peer-to-peer</b> networks (all equal).</li>
<li><b>Topologies</b>: bus, star (most common – central switch), ring, mesh, tree/hybrid.</li>
<li><b>Devices</b>: NIC (network card, MAC address), <b>hub</b> (sends to all ports), <b>switch</b> (sends to the correct device using MAC), <b>router</b> (connects different networks, uses IP addresses), modem (digital↔analogue), access point (Wi-Fi), repeater, bridge, gateway, firewall.</li>
<li><b>Media</b>: twisted pair (UTP Cat5e/Cat6, RJ-45), coaxial, fibre optic (fastest, long distance, immune to interference), wireless (Wi-Fi, Bluetooth, microwave, satellite).</li>
<li><b>IP address</b> (IPv4 e.g. 192.168.1.10, IPv6), <b>MAC address</b> (hardware), DNS (names → IPs), DHCP (auto IP).</li>
<li>Protocols: TCP/IP, HTTP/HTTPS, FTP, SMTP/POP3/IMAP (email).</li>
<li>Advantages: resource sharing, communication, centralised data &amp; backup, cost saving. Disadvantages: security risks, viruses, setup cost, dependence on server.</li></ul>`}
],
terms:[
['Cell reference','Address of a cell, e.g. B3.'],
['Relative reference','A1 – changes when copied.'],
['Absolute reference','$A$1 – stays fixed when copied.'],
['Mixed reference','$A1 or A$1 – column or row fixed.'],
['F4','Shortcut to toggle reference types.'],
['=SUMIF(range,criteria,sum_range)','Adds values meeting one condition.'],
['=COUNTIF(range,criteria)','Counts cells meeting a condition.'],
['=RANK(number,ref,order)','Position of a number in a list; 0 = descending.'],
['=IF(test,true,false)','Returns one value if the test is true and another if false.'],
['COUNTA','Counts non-blank cells (text or numbers).'],
['VLOOKUP','Finds a value in the first column of a table and returns a value from another column.'],
['#DIV/0!','Error: dividing by zero or empty cell.'],
['#REF!','Error: formula refers to a deleted/invalid cell.'],
['Conditional formatting','Automatic formatting based on cell values.'],
['Filter','Shows only rows that meet criteria.'],
['LAN','Local Area Network – small area like a building.'],
['MAN','Metropolitan Area Network – city-wide.'],
['WAN','Wide Area Network – large area, e.g. Internet.'],
['Server','Computer that provides services to clients.'],
['Client','Computer that uses services from a server.'],
['Switch','Sends data only to the destination device (MAC).'],
['Router','Connects different networks and routes by IP address.'],
['Star topology','All devices connect to a central switch/hub.'],
['IP address','Logical address of a device on a network.'],
['MAC address','Unique hardware address of a network card.'],
['DNS','Converts domain names into IP addresses.'],
['Fibre optic','Cable carrying data as light; fast, long-distance, no interference.']
],
mcq:[
['Which reference stays fixed when copied?',['$B$2','B2','B$2 only column','B'],0,''],
['=SUMIF(A2:A10,"Kandy",C2:C10) adds:',['C values where A is Kandy','All of A','Count of Kandy','C values where C is Kandy'],0,''],
['Which counts non-empty cells?',['COUNTA','COUNT','COUNTBLANK','SUM'],0,''],
['=IF(B2>=50,"Pass","Fail") with B2 = 49 returns:',['Fail','Pass','49','#VALUE!'],0,''],
['RANK with order 0 ranks:',['Highest value as 1','Lowest as 1','Alphabetically','Randomly'],0,''],
['Error when dividing by zero:',['#DIV/0!','#REF!','#N/A','#NAME?'],0,''],
['Misspelling a function name gives:',['#NAME?','#DIV/0!','####','#NULL!'],0,''],
['Key to toggle absolute references:',['F4','F2','F5','Ctrl+Z'],0,''],
['To show only rows where City = Colombo you use:',['Filter','Sort','Freeze panes','Merge'],0,''],
['Which chart best shows parts of a whole?',['Pie','Line','Scatter','Area'],0,''],
['A network in one building is a:',['LAN','WAN','MAN','Internet'],0,''],
['The Internet is an example of a:',['WAN','LAN','PAN','MAN'],0,''],
['Device that connects different networks using IP addresses:',['Router','Hub','Repeater','NIC'],0,''],
['Device that sends data only to the correct port using MAC:',['Switch','Hub','Modem','Repeater'],0,''],
['Most common topology in modern LANs:',['Star','Bus','Ring','Mesh'],0,''],
['Fastest and interference-free cable:',['Fibre optic','UTP','Coaxial','Telephone wire'],0,''],
['Computer that provides services to others:',['Server','Client','Terminal','Node only'],0,''],
['=AVERAGEIF(B2:B9,"Male",C2:C9) gives:',['Average of C for males','Count of males','Sum of C','Average of B'],0,'']
],
exam_q:[
{q:'Explain relative, absolute and mixed cell references with examples.',m:8,a:`Relative (A1): adjusts when copied. =B2*C2 copied down becomes =B3*C3.
Absolute ($A$1): never changes. Commission =B2*$F$1 copied down keeps F1 (rate) fixed: =B3*$F$1.
Mixed ($A1 or A$1): either the column or the row is fixed – useful in multiplication tables: =$A2*B$1.
Use F4 to switch between types.`},
{q:'Write formulas for a student mark sheet: total, average, result (Pass if average ≥ 50), grade (A ≥ 75, B ≥ 65, C ≥ 50, else F), rank, and count of passes. Marks are in B2:D2.',m:12,a:`Total (E2): =SUM(B2:D2)
Average (F2): =AVERAGE(B2:D2)
Result (G2): =IF(F2>=50,"Pass","Fail")
Grade (H2): =IF(F2>=75,"A",IF(F2>=65,"B",IF(F2>=50,"C","F")))
Rank (I2): =RANK(E2,$E$2:$E$31,0)
Passes: =COUNTIF(G2:G31,"Pass")
Highest total: =MAX(E2:E31); class average: =AVERAGE(F2:F31)`},
{q:'Explain SUMIF, COUNTIF and AVERAGEIF with syntax and examples.',m:9,a:`SUMIF(range, criteria, [sum_range]) – adds values that meet a condition. =SUMIF(B2:B20,"Colombo",D2:D20) → total sales in Colombo.
COUNTIF(range, criteria) – counts cells meeting a condition. =COUNTIF(E2:E20,">=50000") → number of salaries ≥ 50,000.
AVERAGEIF(range, criteria, [average_range]) – averages values meeting a condition. =AVERAGEIF(C2:C20,"Female",F2:F20) → average marks of females.
Multiple conditions use SUMIFS/COUNTIFS/AVERAGEIFS.`},
{q:'What is conditional formatting? Explain four types with examples.',m:8,a:`Conditional formatting automatically changes a cell's format (colour, font, icon) when its value meets a rule; it helps spot patterns and problems quickly.
1. Highlight cell rules – e.g. marks less than 50 in red.
2. Top/Bottom rules – top 10 sales in green; below average in yellow.
3. Data bars / colour scales – bar length or colour gradient shows size of values.
4. Icon sets – arrows/traffic lights for performance.
5. Formula-based rule – =$G2="Fail" colours the whole row.`},
{q:'Define a computer network and compare LAN, MAN and WAN.',m:10,a:`A computer network is two or more computers and devices connected by communication media to share resources and information.
LAN – small area (room, building, campus); high speed; privately owned; e.g. college computer lab.
MAN – city/metropolitan area; connects several LANs; e.g. network linking divisional secretariats or a city's bank branches.
WAN – very large geographical area (country/world); slower, uses public/leased lines, satellite; e.g. the Internet.
Advantages of networks: resource sharing, communication, central data/backup, cost saving.`},
{q:'Explain the functions of hub, switch, router, modem and network interface card.',m:10,a:`NIC – hardware in each computer that connects it to the network; has a unique MAC address.
Hub – simple device that sends incoming data to all ports; causes collisions, slow.
Switch – learns MAC addresses and sends data only to the destination port; efficient.
Router – connects different networks (e.g. LAN to Internet), chooses the best path using IP addresses; often includes NAT, DHCP, firewall.
Modem – modulates/demodulates digital data to signals for telephone/cable/fibre lines to connect to the ISP.
(Also: access point – wireless connection; repeater – regenerates signals.)`},
{q:'Describe network topologies with diagrams.',m:8,a:`Bus – all devices on one backbone cable; cheap, but one break stops the network.
Star – all devices connect to a central switch; easy to add/fix; central device failure stops all – most common.
Ring – devices in a closed loop; data travels in one direction; one failure can break it.
Mesh – every device connected to many others; very reliable, expensive (used in WAN/Internet backbone).
Tree/hybrid – combination of star networks connected to a bus.`}
],
files:['06 ICT/Excel Note.pdf','06 ICT/cell reference Note_Published.docx','06 ICT/Lesson3_functions _Part1_Published.docx','06 ICT/Lesson 3_Functions _PartIII_Published .docx','06 ICT/Conditional formattings_Part1_Published.docx','06 ICT/Sort & filter.docx','06 ICT/Rank function.docx','06 ICT/networking technologies.pdf','06 ICT/Lab sheet 1.pdf','06 ICT/Lab sheet 2.pdf','06 ICT/Lab sheet 3.JPG','06 ICT/Lab sheet 4.pdf','06 ICT/Lab sheet 5.JPG','06 ICT/Lab sheet 7.pdf','06 ICT/Take home activity 2.pdf','06 ICT/Mark_Sheet.xlsx','06 ICT/Sum_if_lab_sheet_6 (1).xlsx','06 ICT/lab 7.xlsx']
});
