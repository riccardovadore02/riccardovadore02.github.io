// Project data. To add a project, copy one block and edit it.
// pdf: relative path to a PDF in the site (shows a "Read" button).
// repo: path after GITHUB_BASE (e.g. "riccardovadore02.github.io/tree/main/labs/aicd/lab1"). Leave "" to hide the button.
const GITHUB_BASE = "https://github.com/riccardovadore02/";

const THESIS_PDF = "docs/Tesi_Triennale_Riccardo_Vadore.pdf";

const COURSES = {
  thesis: { en: "B.Sc. thesis", it: "Tesi triennale" },
  aicd: { en: "Analogue Integrated Circuit Design", it: "Analogue Integrated Circuit Design" },
  rfic: { en: "Radiofrequency Integrated Circuits Design", it: "Radiofrequency Integrated Circuits Design" },
  icsp: { en: "Integrated Circuits for Signal Processing", it: "Integrated Circuits for Signal Processing" },
  mw:   { en: "Microwave Devices", it: "Microwave Devices" },
  pe:   { en: "Power Electronics", it: "Power Electronics" },
  tci:  { en: "Integrated Circuit Technologies", it: "Tecnologie per i Circuiti Integrati" }
};

const PROJECTS = [
  // ---------- B.Sc. thesis ----------
  { id: "thesis", degree: "bsc", course: "thesis", year: "2024/25", repo: "", pdf: THESIS_PDF,
    tags: "tesi thesis canopen can stm32 nucleo f334 firmware embedded nmt pdo sdo buso",
    title: { en: "B.Sc. thesis: CANopen communication on STM32F334", it: "Tesi triennale: comunicazione CANopen su STM32F334" },
    desc: { en: "Master and slave firmware on two STM32 Nucleo-F334R8 boards with MCP2551 transceivers on a 500 kbit/s bus. CANopen CiA 301 services (NMT, PDO, SDO) with a 21-entry Object Dictionary, verified with an oscilloscope bus analyzer. Supervisor: Prof. Simone Buso. Grade 100/110.",
            it: "Firmware master e slave su due schede STM32 Nucleo-F334R8 con transceiver MCP2551 su bus a 500 kbit/s. Servizi CANopen CiA 301 (NMT, PDO, SDO) con un Object Dictionary di 21 voci, verificati con analizzatore di bus all’oscilloscopio. Relatore: Prof. Simone Buso. Voto 100/110." },
    imgs: [{ src: "img/thesis-canopen.svg", en: "System architecture", it: "Architettura del sistema" }] },

  // ---------- M.Sc. — AICD ----------
  { id: "aicd1", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab1-current-mirrors",
    tags: "cadence virtuoso spectre monte carlo corner current mirror cascode umc 130nm",
    title: { en: "Current mirrors: mismatch and wide-swing cascode", it: "Specchi di corrente: mismatch e cascode wide-swing" },
    desc: { en: "Basic and wide-swing cascode mirrors in UMC 130 nm. Output resistance from AC and DC analysis (25.6 kΩ), corner and Monte Carlo analysis of the current error (σ ≈ 5.6 µA, matching the hand formula), cascode Ro up to 127 kΩ.",
            it: "Specchio base e cascode wide-swing in UMC 130 nm. Resistenza d’uscita da analisi AC e DC (25,6 kΩ), analisi di corner e Monte Carlo dell’errore di corrente (σ ≈ 5,6 µA, in linea con la formula a mano), Ro del cascode fino a 127 kΩ." },
    imgs: [{ src: "img/aicd1.webp", en: "Monte Carlo distribution of the output current error", it: "Distribuzione Monte Carlo dell’errore di corrente" }] },

  { id: "aicd2", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab2-current-mirror-ota",
    tags: "ota cmfb fully differential offset gbw monte carlo",
    title: { en: "Fully differential current-mirror OTA", it: "OTA a specchi di corrente fully differential" },
    desc: { en: "Operating point, CMFB, differential gain and GBW (≈ 696 MHz). The first sizing missed the gain and offset specs; the redesign (wider input pair, L = 500 nm) met both, verified with Monte Carlo.",
            it: "Punto di lavoro, CMFB, guadagno differenziale e GBW (≈ 696 MHz). Il primo dimensionamento non rispettava gain e offset; il redesign (coppia d’ingresso più larga, L = 500 nm) li rispetta, verificato con Monte Carlo." },
    imgs: [{ src: "img/aicd2b.webp", en: "Open-loop frequency response", it: "Risposta in frequenza ad anello aperto" },
           { src: "img/aicd2.webp", en: "Monte Carlo offset distribution", it: "Distribuzione Monte Carlo dell’offset" }] },

  { id: "aicd3", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab3-miller-ota",
    tags: "miller ota two-stage compensation phase margin settling",
    title: { en: "Two-stage Miller OTA", it: "OTA Miller a due stadi" },
    desc: { en: "Miller compensation with zero-nulling resistor (Cc = 1 pF, Rz = 1.5 kΩ). Final design: A0 = 58 dB, GBW = 202 MHz, phase margin ≈ 60° in capacitive feedback; settling and offset verified with transient and Monte Carlo.",
            it: "Compensazione Miller con resistenza di annullamento dello zero (Cc = 1 pF, Rz = 1,5 kΩ). Design finale: A0 = 58 dB, GBW = 202 MHz, margine di fase ≈ 60° in retroazione capacitiva; settling e offset verificati con transitorio e Monte Carlo." },
    imgs: [{ src: "img/aicd3.webp", en: "Step response in capacitive feedback", it: "Risposta al gradino in retroazione capacitiva" }] },

  { id: "aicd4", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab4-voltage-reference",
    tags: "voltage reference bandgap ptat ctat temperature coefficient",
    title: { en: "CTAT/PTAT voltage reference", it: "Riferimento di tensione CTAT/PTAT" },
    desc: { en: "Reference generator sized by hand and tuned in simulation. Temperature coefficient of VREF reduced from −1.2·10⁻⁴ K⁻¹ to 2.1·10⁻⁷ K⁻¹; fractional coefficients of every branch compared with theory.",
            it: "Generatore di riferimento dimensionato a mano e ottimizzato in simulazione. Coefficiente di temperatura di VREF ridotto da −1,2·10⁻⁴ K⁻¹ a 2,1·10⁻⁷ K⁻¹; coefficienti frazionari di ogni ramo confrontati con la teoria." },
    imgs: [{ src: "img/aicd4.webp", en: "Schematic in Virtuoso", it: "Schematico in Virtuoso" },
           { src: "img/aicd4b.webp", en: "PTAT and CTAT components versus temperature", it: "Componenti PTAT e CTAT in funzione della temperatura" }] },

  // ---------- M.Sc. — RFIC ----------
  { id: "rf1", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab1-inductor-matching",
    tags: "inductor quality factor srf l-match matching network rf",
    title: { en: "On-chip inductor model and 6 GHz L-match", it: "Modello di induttore integrato e L-match a 6 GHz" },
    desc: { en: "RLC model of a 1 nH planar inductor (Rs, Ls, Cpar from the SRF), Q versus frequency against hand calculation, LC tank with MIM capacitor and a 100 Ω → 25 Ω L-match with 0.78 dB insertion loss.",
            it: "Modello RLC di un induttore planare da 1 nH (Rs, Ls, Cpar dalla SRF), Q in frequenza confrontato con il calcolo a mano, tank LC con condensatore MIM e L-match 100 Ω → 25 Ω con 0,78 dB di perdita d’inserzione." },
    imgs: [{ src: "img/rf1-a.webp", en: "Inductor impedance around the SRF", it: "Impedenza dell’induttore attorno alla SRF" },
           { src: "img/rf1-b.webp", en: "Test bench", it: "Banco di simulazione" }] },

  { id: "rf2", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab2-lna-5ghz",
    tags: "lna low noise amplifier cascode noise figure s-parameters 5 ghz rf",
    title: { en: "5 GHz cascode LNA", it: "LNA cascode a 5 GHz" },
    desc: { en: "Inductively degenerated cascode, optimized on fT and gm·RS for noise. With library passives: S21 = 15.5 dB, NF = 2.18 dB, S11 = −32.6 dB (specs: 14 dB, 3 dB, −10 dB).",
            it: "Cascode con degenerazione induttiva, ottimizzato su fT e gm·RS per il rumore. Con passivi di libreria: S21 = 15,5 dB, NF = 2,18 dB, S11 = −32,6 dB (specifiche: 14 dB, 3 dB, −10 dB)." },
    imgs: [{ src: "img/rf2-a.webp", en: "LNA schematic", it: "Schema dell’LNA" },
           { src: "img/rf2-b.webp", en: "S-parameters and noise figure", it: "Parametri S e cifra di rumore" }] },

  { id: "rf3", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab3-pa-2g4",
    tags: "power amplifier pa class a ab pae compression pss 2.4 ghz rf",
    title: { en: "2.4 GHz power amplifier, class A and AB", it: "Amplificatore di potenza a 2,4 GHz, classe A e AB" },
    desc: { en: "Sizing from the maximum swing, parallel output tank and mirror bias. PSS results: OP1dB = 7.6 dBm in class A; PAE at 1 dB compression 18.2% (A) versus 24.5% (AB).",
            it: "Dimensionamento dalla massima escursione, tank d’uscita parallelo e polarizzazione a specchio. Risultati PSS: OP1dB = 7,6 dBm in classe A; PAE a 1 dB di compressione 18,2% (A) contro 24,5% (AB)." },
    imgs: [{ src: "img/rf3-a.webp", en: "PA core schematic", it: "Schema del core del PA" },
           { src: "img/rf3-c.webp", en: "PAE, class A versus class AB", it: "PAE, classe A contro classe AB" }] },

  // ---------- M.Sc. — ICSP ----------
  { id: "icsp1", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab1-elliptic-filter",
    tags: "elliptic filter biquad active rc matlab noise fully differential",
    title: { en: "4th-order elliptic low-pass filter", it: "Filtro passa-basso ellittico del 4° ordine" },
    desc: { en: "MATLAB synthesis (1 MHz passband, 0.5 dB ripple, 50 dB stopband) split into biquads, then fully differential active-RC implementation in Cadence. Capacitors scaled to meet the 120 µV noise spec (119 µV).",
            it: "Sintesi in MATLAB (banda passante 1 MHz, ripple 0,5 dB, attenuazione 50 dB) divisa in biquad, poi implementazione active-RC fully differential in Cadence. Condensatori scalati per rispettare il rumore di 120 µV (119 µV)." },
    imgs: [{ src: "img/icsp1-a.webp", en: "MATLAB frequency response", it: "Risposta in frequenza in MATLAB" },
           { src: "img/icsp1-b.webp", en: "Fully differential biquad", it: "Biquad fully differential" }] },

  { id: "icsp3", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab3-ladder-filter",
    tags: "ladder filter active rc monte carlo sensitivity noise 10 mhz",
    title: { en: "10 MHz active-RC ladder filter", it: "Filtro ladder active-RC a 10 MHz" },
    desc: { en: "Ladder prototype with active integrators, gain and impedance scaling. Noise 192 µV with real components (limit 200 µV); Monte Carlo on the −0.5 dB edge (σ = 2.2%); peak flattened with a compensation zero.",
            it: "Prototipo ladder con integratori attivi, scaling di guadagno e impedenza. Rumore 192 µV con componenti reali (limite 200 µV); Monte Carlo sulla frequenza a −0,5 dB (σ = 2,2%); picco appiattito con uno zero di compensazione." },
    imgs: [{ src: "img/icsp3-a.webp", en: "Ladder schematic", it: "Schema del filtro ladder" },
           { src: "img/icsp3-b.webp", en: "Monte Carlo analysis", it: "Analisi Monte Carlo" }] },

  { id: "icsp5", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab5-sc-integrator",
    tags: "switched capacitor integrator charge injection bottom plate sampling ota settling",
    title: { en: "Two-input switched-capacitor integrator", it: "Integratore a capacità commutate a due ingressi" },
    desc: { en: "OTA specs derived from settling errors, transmission-gate sizing and bottom-plate sampling against charge injection. Full-circuit transient at 60 MHz: total error ≈ 5%, as estimated.",
            it: "Specifiche dell’OTA ricavate dagli errori di settling, dimensionamento dei transmission gate e bottom-plate sampling contro la charge injection. Transitorio del circuito completo a 60 MHz: errore totale ≈ 5%, come stimato." },
    imgs: [{ src: "img/icsp5-a.webp", en: "Integrator schematic", it: "Schema dell’integratore" },
           { src: "img/icsp5-b.webp", en: "Full-circuit transient", it: "Transitorio del circuito completo" }] },

  // ---------- M.Sc. — Microwave Devices ----------
  { id: "mw1", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw1-waveguide",
    tags: "waveguide cst modes cutoff te field matlab",
    title: { en: "Rectangular waveguide modes", it: "Modi di una guida d’onda rettangolare" },
    desc: { en: "Cut-off frequencies of the propagating modes of a dielectric-filled waveguide, field maps in MATLAB and full-wave simulation in CST Studio Suite.",
            it: "Frequenze di taglio dei modi propaganti di una guida riempita di dielettrico, mappe di campo in MATLAB e simulazione full-wave in CST Studio Suite." },
    imgs: [{ src: "img/mw1-a.webp", en: "CST simulation", it: "Simulazione in CST" },
           { src: "img/mw1-b.webp", en: "|Hx| field map (MATLAB)", it: "Mappa di |Hx| (MATLAB)" }] },

  { id: "mw2", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw2-stub-matching",
    tags: "stub matching smith chart abcd s-parameters matlab",
    title: { en: "Single-stub matching at 2.16 GHz", it: "Adattamento a singolo stub a 2,16 GHz" },
    desc: { en: "Stub design on the Smith chart for a 619 Ω load on a 50 Ω line, then ABCD-matrix model in MATLAB to check magnitude and phase of the reflection coefficient over frequency.",
            it: "Progetto dello stub sulla carta di Smith per un carico di 619 Ω su linea a 50 Ω, poi modello a matrici ABCD in MATLAB per verificare modulo e fase del coefficiente di riflessione in frequenza." },
    imgs: [{ src: "img/mw2-a.webp", en: "Input reflection coefficient", it: "Coefficiente di riflessione in ingresso" }] },

  { id: "mw3", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw3-branch-line",
    tags: "branch-line coupler cst s-parameters",
    title: { en: "Branch-line coupler", it: "Accoppiatore branch-line" },
    desc: { en: "Analytical derivation of the line impedances from the scattering matrix, then simulation of the coupler and of its frequency behaviour, including a CST model.",
            it: "Ricavo analitico delle impedenze delle linee dalla matrice di scattering, poi simulazione dell’accoppiatore e del suo comportamento in frequenza, con modello in CST." },
    imgs: [{ src: "img/mw3-a.webp", en: "CST model", it: "Modello in CST" },
           { src: "img/mw3-b.webp", en: "Scattering parameters", it: "Parametri di scattering" }] },

  { id: "mw4", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw4-lumped-matching",
    tags: "lumped matching network bandwidth comparison",
    title: { en: "Lumped-element matching network", it: "Rete di adattamento a elementi concentrati" },
    desc: { en: "L-network matching of the same 619 Ω load and bandwidth comparison with the single-stub solution.",
            it: "Adattamento con rete a L dello stesso carico da 619 Ω e confronto della banda con la soluzione a singolo stub." },
    imgs: [{ src: "img/mw4-a.webp", en: "Reflection coefficient of the two configurations", it: "Coefficiente di riflessione delle due configurazioni" }] },

  // ---------- M.Sc. — Power Electronics ----------
  { id: "pe1", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab1-buck",
    tags: "buck converter ltspice ccm ripple",
    title: { en: "Buck converter (80 V → 48 V)", it: "Convertitore buck (80 V → 48 V)" },
    desc: { en: "LTspice model at 20 kHz: CCM check (limit 2.4 A, load 9.6 A), inductor ripple 4.77 A against 4.8 A predicted, switch and diode waveforms.",
            it: "Modello LTspice a 20 kHz: verifica CCM (limite 2,4 A, carico 9,6 A), ripple dell’induttore 4,77 A contro 4,8 A previsti, forme d’onda di switch e diodo." },
    imgs: [{ src: "img/pe1-a.webp", en: "Inductor current ripple", it: "Ripple della corrente nell’induttore" }] },

  { id: "pe2", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab2-dcm-switching",
    tags: "buck dcm switching transients gate resistance ltspice",
    title: { en: "CCM/DCM boundary and switching transients", it: "Confine CCM/DCM e transitori di commutazione" },
    desc: { en: "Load sweep across the CCM/DCM boundary (Vo rises to 58.5 V in DCM) and MOSFET turn-on/turn-off times versus gate resistance (tr 126 ns → 39 ns from 20 Ω to 5 Ω).",
            it: "Variazione del carico attraverso il confine CCM/DCM (Vo sale a 58,5 V in DCM) e tempi di accensione/spegnimento del MOSFET in funzione della resistenza di gate (tr da 126 ns a 39 ns, da 20 Ω a 5 Ω)." },
    imgs: [{ src: "img/pe2-a.webp", en: "Turn-off transient", it: "Transitorio di spegnimento" }] },

  { id: "pe3", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab3-boost-control",
    tags: "boost converter simulink control loop transfer function matlab",
    title: { en: "Boost converter control in Simulink", it: "Controllo di un convertitore boost in Simulink" },
    desc: { en: "Averaged model and transfer functions Gvd(s) and GiLd(s), current and voltage control loops in Simulink, response to load steps.",
            it: "Modello medio e funzioni di trasferimento Gvd(s) e GiLd(s), anelli di controllo di corrente e tensione in Simulink, risposta a gradini di carico." },
    imgs: [{ src: "img/pe3-a.webp", en: "Control loops in Simulink", it: "Anelli di controllo in Simulink" },
           { src: "img/pe3-b.webp", en: "Response to load steps", it: "Risposta ai gradini di carico" }] },

  // ---------- B.Sc. — Integrated Circuit Technologies ----------
  { id: "tci1", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report1-inverter",
    tags: "cmos inverter propagation delay corners cadence",
    title: { en: "CMOS inverter dynamics", it: "Dinamica dell’inverter CMOS" },
    desc: { en: "Equivalent resistances and capacitances of nMOS and pMOS from transient simulations, balanced inverter chain with ≈ 20 ps delays, TT/FF/SS corners.",
            it: "Resistenze e capacità equivalenti di nMOS e pMOS da simulazioni in transitorio, catena di inverter bilanciata con ritardi ≈ 20 ps, corner TT/FF/SS." },
    imgs: [{ src: "img/tci1-a.webp", en: "Transient across corners", it: "Transitorio nei vari corner" },
           { src: "img/tci1-b.webp", en: "Inverter schematic", it: "Schematico dell’inverter" }] },

  { id: "tci2", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report2-nand-layout",
    tags: "nand layout drc lvs pex full custom cadence",
    title: { en: "3-input NAND full-custom layout", it: "Layout full-custom di una NAND a 3 ingressi" },
    desc: { en: "Stick diagram from the Euler path, sizing and layout verified with DRC and LVS. Delay: 11.7 ps by hand, 12 ps schematic, 14.6 ps post-layout.",
            it: "Stick diagram dal cammino di Eulero, dimensionamento e layout verificato con DRC e LVS. Ritardo: 11,7 ps a mano, 12 ps da schematico, 14,6 ps post-layout." },
    imgs: [{ src: "img/tci2-a.webp", en: "Layout", it: "Layout" }] },

  { id: "tci3", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report3-diff-amp",
    tags: "differential amplifier active load gm/id layout monte carlo offset",
    title: { en: "Active-load differential amplifier", it: "Amplificatore differenziale a carico attivo" },
    desc: { en: "gm/ID-based sizing, 24 dB differential gain (spec 20 dB), offset 3.2 mV by hand versus 3.7 mV Monte Carlo. Layout with interdigitated stacks, dummies and guard ring, DRC and LVS clean.",
            it: "Dimensionamento con metodologia gm/ID, guadagno differenziale 24 dB (specifica 20 dB), offset 3,2 mV a mano contro 3,7 mV Monte Carlo. Layout con stack interdigitati, dummy e guard ring, DRC e LVS superati." },
    imgs: [{ src: "img/tci3-a.webp", en: "Layout", it: "Layout" },
           { src: "img/tci3-b.webp", en: "Monte Carlo offset", it: "Offset Monte Carlo" }] }
];
