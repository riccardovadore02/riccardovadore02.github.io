// Project data. To add a project, copy one block and edit it.
// pdf: relative path to a PDF in the site (shows a "Read" button).
// repo: path after GITHUB_BASE (e.g. "riccardovadore02.github.io/tree/main/labs/aicd/lab1"). Leave "" to hide the button.
const GITHUB_BASE = "https://github.com/riccardovadore02/";

const THESIS_PDF = "docs/Tesi_Triennale_Riccardo_Vadore.pdf";

const COURSES = {
  rfic: { en: "Radiofrequency Integrated Circuits Design", it: "Radiofrequency Integrated Circuits Design" },
  aicd: { en: "Analogue Integrated Circuit Design", it: "Analogue Integrated Circuit Design" },
  icsp: { en: "Integrated Circuits for Signal Processing", it: "Integrated Circuits for Signal Processing" },
  mw:   { en: "Microwave Devices", it: "Microwave Devices" },
  pe:   { en: "Power Electronics", it: "Power Electronics" },
  tci:  { en: "Integrated Circuit Technologies", it: "Tecnologie per i Circuiti Integrati" },
  thesis: { en: "B.Sc. thesis", it: "Tesi triennale" }
};

const PROJECTS = [
  // ---------- M.Sc. — RFIC ----------
  { id: "rf1", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab1-inductor-matching",
    tags: "inductor quality factor srf l-match matching network rf",
    title: { en: "On-chip inductor model and 6 GHz L-match", it: "Modello di induttore integrato e L-match a 6 GHz" },
    desc: { en: "RLC model of a 1 nH planar inductor, extracted around its self-resonance. The 6 GHz L-match is built on that model and stays below 1 dB of insertion loss.",
            it: "Modello RLC di un induttore planare da 1 nH, estratto attorno alla risonanza. L’L-match a 6 GHz parte da quel modello e resta sotto 1 dB di perdita d’inserzione." },
    imgs: [{ src: "img/rf1-a.webp", en: "Inductor impedance around the SRF", it: "Impedenza dell’induttore attorno alla SRF" },
           { src: "img/rf1-b.webp", en: "Test bench", it: "Banco di simulazione" }] },

  { id: "rf2", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab2-lna-5ghz",
    tags: "lna low noise amplifier cascode noise figure s-parameters 5 ghz rf",
    title: { en: "5 GHz cascode LNA", it: "LNA cascode a 5 GHz" },
    desc: { en: "Inductively degenerated cascode, sized as a trade-off between fT and noise. With library passives in place of ideal ones, Lg had to be retuned to bring the match back to 5 GHz. Gain, NF and S11 are within spec.",
            it: "Cascode con degenerazione induttiva, dimensionato sul compromesso tra fT e rumore. Con i passivi di libreria al posto di quelli ideali ho dovuto ritoccare Lg per riportare l’adattamento a 5 GHz. Guadagno, NF e S11 sono in specifica." },
    imgs: [{ src: "img/rf2-a.webp", en: "LNA schematic", it: "Schema dell’LNA" },
           { src: "img/rf2-b.webp", en: "S-parameters and noise figure", it: "Parametri S e cifra di rumore" }] },

  { id: "rf3", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab3-pa-2g4",
    tags: "power amplifier pa class a ab pae compression pss 2.4 ghz rf",
    title: { en: "2.4 GHz power amplifier, class A and AB", it: "Amplificatore di potenza a 2,4 GHz, classe A e AB" },
    desc: { en: "Same output stage biased in class A, then in class AB with a quarter of the current. At the 1 dB compression point AB gains about six points of PAE, while the peak is almost the same.",
            it: "Stesso stadio polarizzato in classe A e poi in AB, con un quarto della corrente. Al punto di compressione la AB guadagna circa sei punti di PAE, mentre il picco è quasi lo stesso." },
    imgs: [{ src: "img/rf3-a.webp", en: "PA core schematic", it: "Schema del core del PA" },
           { src: "img/rf3-c.webp", en: "PAE, class A versus class AB", it: "PAE, classe A contro classe AB" }] },

  { id: "rf4", degree: "msc", course: "rfic", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/rfic/lab4-lc-oscillator",
    tags: "lc oscillator vco oscillatore cross-coupled pair phase noise rumore di fase leeson pss pnoise flicker tank 7 ghz rf",
    title: { en: "7 GHz differential LC oscillator", it: "Oscillatore LC differenziale a 7 GHz" },
    desc: { en: "PMOS cross-coupled pair in UMC 130 nm. The sizing starts from phase noise: Leeson sets the maximum tank inductance, and current and transistors follow. The spec at 20 MHz is met; close to the carrier the flicker noise of the pair takes over.",
            it: "Coppia incrociata PMOS in UMC 130 nm. Il dimensionamento parte dal rumore di fase: Leeson fissa l’induttanza massima del tank, corrente e transistor vengono dopo. La specifica a 20 MHz è rispettata; vicino alla portante comanda il flicker della coppia." },
    imgs: [{ src: "img/rf4-a.webp", en: "Oscillator schematic", it: "Schema dell’oscillatore" },
           { src: "img/rf4-b.webp", en: "Phase noise against the specification", it: "Rumore di fase rispetto alla specifica" }] },

  // ---------- M.Sc. — AICD ----------
  { id: "aicd1", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab1-current-mirrors",
    tags: "cadence virtuoso spectre monte carlo corner current mirror cascode umc 130nm",
    title: { en: "Current mirrors: mismatch and wide-swing cascode", it: "Specchi di corrente: mismatch e cascode wide-swing" },
    desc: { en: "Basic mirror against wide-swing cascode, over corners and Monte Carlo. The spread of the output current matches the hand calculation, and the cascode raises Ro about five times.",
            it: "Specchio base contro cascode wide-swing, su corner e Monte Carlo. La dispersione della corrente torna con il conto a mano e il cascode alza Ro di circa cinque volte." },
    imgs: [{ src: "img/aicd1.webp", en: "Monte Carlo distribution of the output current error", it: "Distribuzione Monte Carlo dell’errore di corrente" }] },

  { id: "aicd2", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab2-current-mirror-ota",
    tags: "ota cmfb fully differential offset gbw monte carlo",
    title: { en: "Fully differential current-mirror OTA", it: "OTA a specchi di corrente fully differential" },
    desc: { en: "Fully differential OTA with CMFB. Gain and offset were out of spec at first; a wider input pair and L = 500 nm brought both back in.",
            it: "OTA fully differential con CMFB. All’inizio guadagno e offset erano fuori specifica; con la coppia d’ingresso più larga e L = 500 nm sono rientrati entrambi." },
    imgs: [{ src: "img/aicd2b.webp", en: "Open-loop frequency response", it: "Risposta in frequenza ad anello aperto" },
           { src: "img/aicd2.webp", en: "Monte Carlo offset distribution", it: "Distribuzione Monte Carlo dell’offset" }] },

  { id: "aicd3", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab3-miller-ota",
    tags: "miller ota two-stage compensation phase margin settling",
    title: { en: "Two-stage Miller OTA", it: "OTA Miller a due stadi" },
    desc: { en: "The first sizing had too little phase margin and a lot of ringing in feedback. In the redesign, L = 1 µm on the input pair raises the gain, and more current in both stages recovers GBW. The feedback phase margin is now about 60° and the resonance is gone.",
            it: "Il primo dimensionamento aveva poco margine di fase e in retroazione si vedeva parecchio ringing. Nella revisione L = 1 µm sulla coppia d’ingresso alza il guadagno e più corrente nei due stadi recupera il GBW. In retroazione il margine di fase ora è circa 60° e la risonanza è sparita." },
    imgs: [{ src: "img/aicd3b.webp", en: "Open-loop gain and phase, final design", it: "Guadagno e fase ad anello aperto, design finale" },
           { src: "img/aicd3.webp", en: "Step response in capacitive feedback", it: "Risposta al gradino in retroazione capacitiva" }] },

  { id: "aicd4", degree: "msc", course: "aicd", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/aicd/lab4-voltage-reference",
    tags: "voltage reference bandgap ptat ctat temperature coefficient",
    title: { en: "CTAT/PTAT voltage reference", it: "Riferimento di tensione CTAT/PTAT" },
    desc: { en: "PTAT plus CTAT reference, sized by hand and then rebalanced in simulation. The temperature coefficient of VREF dropped by more than two orders of magnitude.",
            it: "Riferimento PTAT più CTAT, dimensionato a mano e poi ribilanciato in simulazione. Il coefficiente di temperatura di VREF è sceso di oltre due ordini di grandezza." },
    imgs: [{ src: "img/aicd4.webp", en: "Schematic in Virtuoso", it: "Schematico in Virtuoso" },
           { src: "img/aicd4b.webp", en: "PTAT and CTAT components versus temperature", it: "Componenti PTAT e CTAT in funzione della temperatura" }] },

  // ---------- M.Sc. — ICSP ----------
  { id: "icsp1", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab1-elliptic-filter",
    tags: "elliptic filter biquad active rc matlab noise fully differential",
    title: { en: "4th-order elliptic low-pass filter", it: "Filtro passa-basso ellittico del 4° ordine" },
    desc: { en: "From the MATLAB synthesis to two fully differential active-RC biquads in Cadence. Capacitors are scaled to sit just below the noise limit.",
            it: "Dalla sintesi in MATLAB a due biquad active-RC fully differential in Cadence. I condensatori sono scalati per stare appena sotto il limite di rumore." },
    imgs: [{ src: "img/icsp1-a.webp", en: "MATLAB frequency response", it: "Risposta in frequenza in MATLAB" },
           { src: "img/icsp1-b.webp", en: "Fully differential biquad", it: "Biquad fully differential" }] },

  { id: "icsp3", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab3-ladder-filter",
    tags: "ladder filter active rc monte carlo sensitivity noise 10 mhz",
    title: { en: "10 MHz active-RC ladder filter", it: "Filtro ladder active-RC a 10 MHz" },
    desc: { en: "Ladder prototype turned into active-RC integrators, with gain and impedance scaling. The non-dominant poles of the real opamps caused in-band peaking, removed with a zero in the third integrator.",
            it: "Prototipo ladder tradotto in integratori active-RC, con scaling di guadagno e impedenza. I poli non dominanti degli opamp reali creavano un picco in banda, tolto con uno zero nel terzo integratore." },
    imgs: [{ src: "img/icsp3-a.webp", en: "Ladder schematic", it: "Schema del filtro ladder" },
           { src: "img/icsp3-b.webp", en: "Monte Carlo analysis", it: "Analisi Monte Carlo" }] },

  { id: "icsp5", degree: "msc", course: "icsp", year: "2026/27", repo: "riccardovadore02.github.io/tree/main/labs/icsp/lab5-sc-integrator",
    tags: "switched capacitor integrator charge injection bottom plate sampling ota settling",
    title: { en: "Two-input switched-capacitor integrator", it: "Integratore a capacità commutate a due ingressi" },
    desc: { en: "OTA specs come from the static and dynamic settling errors. Transmission gates sized on Ron, bottom-plate sampling against charge injection. In the full transient at 60 MHz the total error matches the budget.",
            it: "Le specifiche dell’OTA vengono dagli errori di settling statico e dinamico. Transmission gate dimensionati sulla Ron, bottom-plate sampling contro la charge injection. Nel transitorio completo a 60 MHz l’errore totale è quello previsto." },
    imgs: [{ src: "img/icsp5-a.webp", en: "Integrator schematic", it: "Schema dell’integratore" },
           { src: "img/icsp5-b.webp", en: "Full-circuit transient", it: "Transitorio del circuito completo" }] },

  // ---------- M.Sc. — Microwave Devices ----------
  { id: "mw1", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw1-waveguide",
    tags: "waveguide cst modes cutoff te field matlab",
    title: { en: "Rectangular waveguide modes", it: "Modi di una guida d’onda rettangolare" },
    desc: { en: "Propagating modes and cut-off frequencies of a dielectric-filled guide: calculations, field maps in MATLAB, check in CST.",
            it: "Modi propaganti e frequenze di taglio di una guida riempita di dielettrico: conti, mappe di campo in MATLAB, verifica in CST." },
    imgs: [{ src: "img/mw1-a.webp", en: "CST simulation", it: "Simulazione in CST" },
           { src: "img/mw1-b.webp", en: "|Hx| field map (MATLAB)", it: "Mappa di |Hx| (MATLAB)" }] },

  { id: "mw2", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw2-stub-matching",
    tags: "stub matching smith chart abcd s-parameters matlab",
    title: { en: "Single-stub matching at 2.16 GHz", it: "Adattamento a singolo stub a 2,16 GHz" },
    desc: { en: "619 Ω load on a 50 Ω line. Stub placed with the Smith chart, then checked over frequency with ABCD matrices in MATLAB. It matches well, but over a narrow band.",
            it: "Carico da 619 Ω su linea a 50 Ω. Stub ricavato dalla carta di Smith e ricontrollato in frequenza con le matrici ABCD in MATLAB. Adatta bene, ma su una banda stretta." },
    imgs: [{ src: "img/mw2-a.webp", en: "Input reflection coefficient", it: "Coefficiente di riflessione in ingresso" }] },

  { id: "mw3", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw3-branch-line",
    tags: "branch-line coupler cst s-parameters",
    title: { en: "Branch-line coupler", it: "Accoppiatore branch-line" },
    desc: { en: "Branch impedances derived from the target scattering matrix, then S-parameters over frequency and a CST model.",
            it: "Impedenze dei rami ricavate dalla matrice di scattering voluta, poi parametri S in frequenza e modello in CST." },
    imgs: [{ src: "img/mw3-a.webp", en: "CST model", it: "Modello in CST" },
           { src: "img/mw3-b.webp", en: "Scattering parameters", it: "Parametri di scattering" }] },

  { id: "mw4", degree: "msc", course: "mw", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/microwave-devices/hw4-lumped-matching",
    tags: "lumped matching network bandwidth comparison",
    title: { en: "Lumped-element matching network", it: "Rete di adattamento a elementi concentrati" },
    desc: { en: "Same 619 Ω load as the stub exercise, matched with an L network. For the same reflection limit the bandwidth is wider.",
            it: "Stesso carico da 619 Ω dell’esercizio con lo stub, adattato con una rete a L. A parità di riflessione ammessa la banda è più larga." },
    imgs: [{ src: "img/mw4-a.webp", en: "Reflection coefficient of the two configurations", it: "Coefficiente di riflessione delle due configurazioni" }] },

  // ---------- M.Sc. — Power Electronics ----------
  { id: "pe1", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab1-buck",
    tags: "buck converter ltspice ccm ripple",
    title: { en: "Buck converter (80 V → 48 V)", it: "Convertitore buck (80 V → 48 V)" },
    desc: { en: "LTspice model at 20 kHz. The inductor ripple agrees with the hand calculation and the nominal load sits well inside CCM.",
            it: "Modello LTspice a 20 kHz. Il ripple dell’induttore torna con il conto a mano e il carico nominale sta ben dentro la CCM." },
    imgs: [{ src: "img/pe1-a.webp", en: "Inductor current ripple", it: "Ripple della corrente nell’induttore" }] },

  { id: "pe2", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab2-dcm-switching",
    tags: "buck dcm switching transients gate resistance ltspice",
    title: { en: "CCM/DCM boundary and switching transients", it: "Confine CCM/DCM e transitori di commutazione" },
    desc: { en: "The same buck pushed into DCM by lowering the load, to see the output voltage rise. Second part on MOSFET switching times against gate resistance.",
            it: "Lo stesso buck portato in DCM riducendo il carico, per vedere la tensione d’uscita salire. La seconda parte è sui tempi di commutazione del MOSFET al variare della resistenza di gate." },
    imgs: [{ src: "img/pe2-a.webp", en: "Turn-off transient", it: "Transitorio di spegnimento" }] },

  { id: "pe3", degree: "msc", course: "pe", year: "2025/26", repo: "riccardovadore02.github.io/tree/main/labs/power-electronics/lab3-boost-control",
    tags: "boost converter simulink control loop transfer function matlab",
    title: { en: "Boost converter control in Simulink", it: "Controllo di un convertitore boost in Simulink" },
    desc: { en: "Averaged model, Gvd(s) and GiLd(s), then current and voltage loops in Simulink, tested with load steps.",
            it: "Modello medio, Gvd(s) e GiLd(s), poi anelli di corrente e tensione in Simulink, provati con gradini di carico." },
    imgs: [{ src: "img/pe3-a.webp", en: "Control loops in Simulink", it: "Anelli di controllo in Simulink" },
           { src: "img/pe3-b.webp", en: "Response to load steps", it: "Risposta ai gradini di carico" }] },

  // ---------- B.Sc. — Integrated Circuit Technologies ----------
  { id: "tci1", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report1-inverter",
    tags: "cmos inverter propagation delay corners cadence",
    title: { en: "CMOS inverter dynamics", it: "Dinamica dell’inverter CMOS" },
    desc: { en: "Equivalent R and C of nMOS and pMOS extracted from transients and used to balance an inverter chain. Checked in the TT, FF and SS corners.",
            it: "R e C equivalenti di nMOS e pMOS estratte dai transitori e usate per bilanciare una catena di inverter. Verifica nei corner TT, FF e SS." },
    imgs: [{ src: "img/tci1-a.webp", en: "Transient across corners", it: "Transitorio nei vari corner" },
           { src: "img/tci1-b.webp", en: "Inverter schematic", it: "Schematico dell’inverter" }] },

  { id: "tci2", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report2-nand-layout",
    tags: "nand layout drc lvs pex full custom cadence",
    title: { en: "3-input NAND full-custom layout", it: "Layout full-custom di una NAND a 3 ingressi" },
    desc: { en: "Stick diagram, then full-custom layout, DRC and LVS clean. With extracted parasitics the delay grows by a little over 20%.",
            it: "Stick diagram, poi layout full-custom con DRC e LVS puliti. Con i parassiti estratti il ritardo cresce di poco più del 20%." },
    imgs: [{ src: "img/tci2-a.webp", en: "Layout", it: "Layout" }] },

  { id: "tci3", degree: "bsc", course: "tci", year: "2023/24", repo: "riccardovadore02.github.io/tree/main/labs/ic-technologies-bsc/report3-diff-amp",
    tags: "differential amplifier active load gm/id layout monte carlo offset",
    title: { en: "Active-load differential amplifier", it: "Amplificatore differenziale a carico attivo" },
    desc: { en: "gm/ID sizing and a layout with interdigitated stacks, dummies and guard ring. DRC and LVS clean, Monte Carlo offset close to the calculated one.",
            it: "Dimensionamento gm/ID e layout con stack interdigitati, dummy e guard ring. DRC e LVS puliti, offset Monte Carlo vicino a quello calcolato." },
    imgs: [{ src: "img/tci3-a.webp", en: "Layout", it: "Layout" },
           { src: "img/tci3-b.webp", en: "Monte Carlo offset", it: "Offset Monte Carlo" }] },

  // ---------- B.Sc. thesis ----------
  { id: "thesis", degree: "bsc", course: "thesis", year: "2024/25", repo: "", pdf: THESIS_PDF,
    tags: "tesi thesis canopen can stm32 nucleo f334 firmware embedded nmt pdo sdo buso",
    title: { en: "B.Sc. thesis: CANopen communication on STM32F334", it: "Tesi triennale: comunicazione CANopen su STM32F334" },
    desc: { en: "Master and slave firmware on two Nucleo-F334R8 boards: NMT, PDO and SDO as in CiA 301, at 500 kbit/s. Frames checked with an oscilloscope with bus analyzer. Supervisor: Prof. Simone Buso.",
            it: "Firmware master e slave su due Nucleo-F334R8: NMT, PDO e SDO secondo CiA 301, a 500 kbit/s. Frame verificati con un oscilloscopio con analizzatore di bus. Relatore: Prof. Simone Buso." },
    imgs: [{ src: "img/thesis-canopen.svg", en: "System architecture", it: "Architettura del sistema" }] }
];

// "In evidenza" section: project ids. The first one is shown large. Charts are set in charts.js; a project without a chart shows its first picture.
const FEATURED = [
  { id: "rf4" },
  { id: "rf2" },
  { id: "rf3" },
  { id: "aicd3", pic: { en: "Original plot", it: "Grafico originale" } }
];
