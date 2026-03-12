import { useState, useMemo } from "react";

const CATEGORIES = [
  "Screws & Fixings",
  "Timber & Sheet Materials",
  "Hand Tools",
  "Power Tools",
  "Plumbing & Heating",
  "Electrical",
  "Paints & Decorating",
  "PPE & Safety"
];

const UNITS = ["Each", "Box", "Pack", "Roll", "Sheet", "Length", "Bag", "Pair"];

function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

function generateCatalogue() {
  const rand = seededRand(42);
  const items = [];
  let id = 1;

  const templates = {
    "Screws & Fixings": [
      ["Wood Screw", ["M3","M4","M5","M6","M8"], ["25mm","30mm","40mm","50mm","60mm","70mm","80mm","100mm"], ["Zinc","Stainless Steel","Galvanised","Black Oxide"], ["Box of 100","Box of 200","Box of 500"]],
      ["Bolt", ["M6","M8","M10","M12","M16"], ["30mm","40mm","50mm","60mm","75mm","100mm"], ["Zinc Plated","Stainless Steel","Hot Dipped"], ["Pack of 10","Pack of 25","Pack of 50"]],
      ["Masonry Anchor", ["6mm","8mm","10mm","12mm"], ["50mm","60mm","75mm","100mm"], ["Zinc","Stainless"], ["Box of 50","Box of 100"]],
      ["Nail", ["Round Wire","Oval","Clout","Ring Shank"], ["25mm","40mm","50mm","65mm","75mm","90mm"], ["Galvanised","Bright Steel","Stainless"], ["500g","1kg","2.5kg"]],
      ["Washer", ["M4","M6","M8","M10","M12"], ["Form A","Form B","Repair"], ["Zinc","Stainless","Brass"], ["Pack of 50","Pack of 100"]],
      ["Nut", ["M4","M6","M8","M10","M12","M16"], ["Hex","Nyloc","Wing","Dome"], ["Zinc","Stainless","Brass"], ["Pack of 25","Pack of 50"]],
      ["Rawl Plug", ["Red","Brown","Yellow","Blue"], ["Standard","Frame","Hammer-In"], ["Nylon","Metal"], ["Pack of 100","Pack of 200"]],
      ["Coach Screw", ["M8","M10","M12"], ["50mm","60mm","75mm","100mm","150mm"], ["Zinc","Hot Dipped Galv"], ["Pack of 10","Pack of 25"]],
    ],
    "Timber & Sheet Materials": [
      ["Treated Softwood Timber", ["47x100mm","47x125mm","47x150mm","47x200mm","75x150mm"], ["1.8m","2.4m","3.0m","3.6m","4.2m","4.8m"], ["C16","C24"], ["Length"]],
      ["Plywood Sheet", ["6mm","9mm","12mm","18mm","25mm"], ["2440x1220mm"], ["Structural","Marine","Hardwood Face","OSB"], ["Sheet"]],
      ["MDF Board", ["6mm","9mm","12mm","18mm","25mm"], ["2440x1220mm","1220x610mm"], ["Standard","Moisture Resistant","Fire Retardant"], ["Sheet"]],
      ["OSB Board", ["9mm","11mm","18mm","22mm"], ["2440x1220mm"], ["OSB2","OSB3"], ["Sheet"]],
      ["Chipboard Sheet", ["12mm","18mm","22mm"], ["2440x1220mm"], ["Standard","Flooring Grade","Moisture Resistant"], ["Sheet"]],
      ["Hardboard", ["3.2mm","6mm"], ["2440x1220mm","1220x610mm"], ["Standard","Oil-Tempered","Perforated"], ["Sheet"]],
      ["Decking Board", ["28x120mm","32x150mm"], ["2.4m","3.6m","4.8m"], ["Treated Pine","Hardwood","Composite"], ["Length"]],
      ["Skirting Board", ["70mm","94mm","119mm","144mm"], ["2.4m","3.0m","4.2m"], ["Pine","MDF","Oak"], ["Length"]],
    ],
    "Hand Tools": [
      ["Hammer", ["450g","560g","680g"], ["Claw","Club","Joiner's","Rubber Mallet"], ["Fibreglass","Wooden","Steel"], ["Each"]],
      ["Screwdriver", ["PH1","PH2","PH3","SL4","SL6","TX20","TX25"], ["Short","Standard","Long","Stubby"], ["Chrome Vanadium","Hardened Steel"], ["Each"]],
      ["Tape Measure", ["3m","5m","8m","10m","25m"], ["Standard","Heavy Duty","Auto-Lock"], ["19mm","25mm","32mm blade"], ["Each"]],
      ["Spirit Level", ["300mm","600mm","900mm","1200mm","1800mm"], ["Box Section","I-Beam","Magnetic"], ["Aluminium","Professional"], ["Each"]],
      ["Chisel Set", ["3 piece","4 piece","5 piece","8 piece"], ["Bevel Edge","Mortice","Cold"], ["Chrome Vanadium","HSS"], ["Set"]],
      ["Saw", ["550mm","600mm","650mm"], ["Panel","Tenon","Hacksaw","Junior Hacksaw"], ["7TPI","8TPI","10TPI","14TPI"], ["Each"]],
      ["Pliers", ["150mm","175mm","200mm"], ["Combination","Long Nose","Side Cutting","Groove Joint"], ["Chrome Vanadium"], ["Each"]],
      ["Utility Knife", ["Standard","Heavy Duty","Folding","Snap-Off"], ["18mm","25mm blade"], ["Rubber Grip","Metal Body"], ["Each"]],
    ],
    "Power Tools": [
      ["Cordless Drill Driver", ["10.8V","14.4V","18V","54V"], ["1 speed","2 speed","3 speed"], ["Combi","Driver","Hammer"], ["Each"]],
      ["Circular Saw", ["150mm","165mm","190mm","210mm"], ["18V","36V","Corded 1200W","Corded 1800W"], ["TCT Blade","Fine Tooth"], ["Each"]],
      ["Jigsaw", ["18V","Corded 500W","Corded 700W"], ["Pendulum Action","Variable Speed"], ["Standard","Brushless"], ["Each"]],
      ["Angle Grinder", ["115mm","125mm","180mm","230mm"], ["18V","Corded 750W","Corded 1400W","Corded 2400W"], ["Single Speed","Variable Speed"], ["Each"]],
      ["Random Orbital Sander", ["125mm","150mm"], ["18V","Corded 300W","Corded 400W"], ["Standard","Brushless"], ["Each"]],
      ["Reciprocating Saw", ["18V","36V","Corded 900W","Corded 1100W"], ["Standard","Brushless","Compact"], ["Variable Speed"], ["Each"]],
      ["Heat Gun", ["1600W","2000W"], ["Single Temp","Variable Temp","LCD Display"], ["Standard","Professional"], ["Each"]],
      ["Rotary Hammer", ["SDS Plus","SDS Max"], ["18V","26V","Corded 750W","Corded 1100W"], ["2 Mode","3 Mode"], ["Each"]],
    ],
    "Plumbing & Heating": [
      ["Copper Pipe", ["15mm","22mm","28mm","35mm","42mm","54mm"], ["Half Hard","Hard Drawn"], ["0.5m","1m","2m","3m"], ["Length"]],
      ["Push-Fit Fitting", ["15mm","22mm","28mm"], ["Elbow","Tee","Straight Coupler","End Stop","Reducer"], ["Chrome","White","Grey"], ["Each"]],
      ["Compression Fitting", ["15mm","22mm","28mm","35mm"], ["Elbow","Tee","Straight","Stop End","Reducer"], ["Brass","Chrome"], ["Each"]],
      ["Radiator Valve", ["15mm","22mm"], ["Straight","Angled","TRV","Lockshield"], ["Chrome","White","Brushed Nickel"], ["Pair"]],
      ["PTFE Tape", ["12mm","19mm","25mm"], ["Standard","Extra Dense","Gas Rated"], ["12m","25m"], ["Roll"]],
      ["Pipe Lagging", ["15mm","22mm","28mm","35mm"], ["19mm wall","25mm wall"], ["Class O","Standard"], ["2m length"]],
      ["Ball Valve", ["15mm","22mm","28mm","35mm","42mm"], ["Full Bore","Standard"], ["Brass","Chrome Plated"], ["Each"]],
      ["Flexible Tap Connector", ["300mm","450mm","600mm"], ["15mm","22mm"], ["Braided Stainless","PVC"], ["Each"]],
    ],
    "Electrical": [
      ["Twin & Earth Cable", ["1.0mm²","1.5mm²","2.5mm²","4.0mm²","6.0mm²","10.0mm²"], ["Grey","White"], ["5m","10m","25m","50m","100m"], ["Roll"]],
      ["Single Socket", ["Standard","USB","Double USB","5A"], ["White","Brushed Steel","Chrome","Black"], ["Surface","Flush"], ["Each"]],
      ["Double Socket", ["Standard","USB","Double USB","Switched"], ["White","Brushed Steel","Chrome","Black Nickel"], ["Surface","Flush"], ["Each"]],
      ["Consumer Unit", ["4 way","6 way","8 way","10 way","12 way","16 way"], ["Main Switch","RCD","RCBO"], ["Metal","Plastic enclosure"], ["Each"]],
      ["MCB Breaker", ["6A","10A","16A","20A","25A","32A","40A","50A","63A"], ["Type B","Type C","Type D"], ["6kA","10kA"], ["Each"]],
      ["LED Downlight", ["5W","7W","10W"], ["Cool White","Warm White","Daylight","Tri-Colour"], ["Fixed","Adjustable","Fire Rated"], ["Each"]],
      ["Conduit", ["16mm","20mm","25mm","32mm","50mm"], ["White","Grey","Black"], ["1m","2m","3m"], ["Length"]],
      ["Junction Box", ["20A","30A","60A"], ["3 way","4 way","5 way","6 way"], ["Round","Square","Maintenance Free"], ["Each"]],
    ],
    "Paints & Decorating": [
      ["Emulsion Paint", ["Pure Brilliant White","Magnolia","Soft Grey","Slate Blue","Sage Green","Cream","Charcoal"], ["Matt","Silk","Satin","Eggshell"], ["1L","2.5L","5L","10L"], ["Tin"]],
      ["Gloss Paint", ["Brilliant White","Black","Grey","Cream","Racing Green"], ["Quick Dry","Oil-Based","Water-Based"], ["750ml","1L","2.5L"], ["Tin"]],
      ["Masonry Paint", ["White","Stone","Magnolia","Pebble","Slate"], ["Smooth","Textured","Weatherproof"], ["5L","10L","15L"], ["Tin"]],
      ["Wood Stain", ["Light Oak","Medium Oak","Dark Oak","Walnut","Mahogany","Teak","Pine","Ebony"], ["Water Based","Solvent Based"], ["750ml","2.5L","5L"], ["Tin"]],
      ["Primer", ["White","Grey","Red Oxide","Aluminium"], ["Multi-Surface","Wood","Metal","Plaster"], ["750ml","1L","2.5L","5L"], ["Tin"]],
      ["Filler", ["White"], ["Fine Surface","Flexible","Exterior","Rapid Dry","Deep Gap"], ["200g","500g","1kg","2.5kg"], ["Tub"]],
      ["Paintbrush", ["12mm","25mm","38mm","50mm","63mm","75mm"], ["Synthetic","Natural Bristle","Mixed"], ["Wall","Cutting In","Sash"], ["Each"]],
      ["Paint Roller Kit", ["100mm","175mm","225mm","230mm"], ["Short Pile","Medium Pile","Long Pile","Foam"], ["Polyester","Mohair"], ["Each"]],
    ],
    "PPE & Safety": [
      ["Hard Hat", ["One Size"], ["Vented","Non-Vented","Bump Cap"], ["White","Yellow","Orange","Blue","Red"], ["Each"]],
      ["Safety Boot", ["Size 6","Size 7","Size 8","Size 9","Size 10","Size 11","Size 12"], ["S1P","S2","S3","S5"], ["Steel Toe","Composite Toe"], ["Pair"]],
      ["Hi-Vis Vest", ["S/M","L/XL","XXL","XXXL"], ["Class 2","Class 3"], ["Yellow","Orange"], ["Each"]],
      ["Safety Gloves", ["S","M","L","XL","XXL"], ["Cut Resistant","Chemical","General Purpose","Anti-Vibration","Thermal"], ["Level 1","Level 2","Level 3","Level 5"], ["Pair"]],
      ["Safety Glasses", ["One Size"], ["Clear","Tinted","Anti-Scratch","Anti-Fog"], ["Wrap Around","Standard","Over-Spec"], ["Each"]],
      ["Dust Mask / Respirator", ["One Size"], ["FFP1","FFP2","FFP3"], ["Disposable","Reusable","Half Face","Full Face"], ["Each"]],
      ["Ear Protection", ["One Size"], ["27dB","29dB","31dB","33dB","35dB"], ["Earplugs","Ear Defenders","Banded"], ["Each"]],
      ["Knee Pads", ["One Size","S/M","L/XL"], ["Foam","Gel","Hard Cap","Strap-On"], ["Standard","Heavy Duty","Professional"], ["Pair"]],
    ]
  };

  const basePrices = {
    "Screws & Fixings": [0.8, 15],
    "Timber & Sheet Materials": [8, 120],
    "Hand Tools": [5, 85],
    "Power Tools": [45, 380],
    "Plumbing & Heating": [1.5, 95],
    "Electrical": [2, 180],
    "Paints & Decorating": [3, 55],
    "PPE & Safety": [2, 95]
  };

  CATEGORIES.forEach(cat => {
    const tpls = templates[cat];
    const [minP, maxP] = basePrices[cat];
    let catCount = 0;
    while (catCount < 125) {
      tpls.forEach(([base, v1, v2, v3, unitArr]) => {
        if (catCount >= 125) return;
        const a = v1[Math.floor(rand() * v1.length)];
        const b = v2[Math.floor(rand() * v2.length)];
        const c = v3[Math.floor(rand() * v3.length)];
        const unit = Array.isArray(unitArr) ? unitArr[Math.floor(rand() * unitArr.length)] : unitArr;
        const price = +(minP + rand() * (maxP - minP)).toFixed(2);
        const sku = `MJR-${cat.substring(0,3).toUpperCase().replace(/ /g,'')}-${String(id).padStart(4,'0')}`;
        items.push({ id, sku, name: `${a} ${base} ${b} ${c}`.trim(), category: cat, unit, price });
        id++; catCount++;
      });
    }
  });

  return items.slice(0, 1000);
}

const CATALOGUE = generateCatalogue();

const TABS = [
  { id: "overview", label: "📦 Catalogue Overview" },
  { id: "browse", label: "🔍 Browse Products" },
  { id: "fakestore", label: "🛒 Fake Store API" },
  { id: "mockoon", label: "⚙️ Mockoon" },
  { id: "zenbridge", label: "🔗 Zenbridge EDI" },
  { id: "edinotepad", label: "📝 EDI Notepad" },
];

const pill = (txt, col) => {
  const styles = {
    purple: { background:'#ede5ff', color:'#5b2d8e', border:'1px solid #c9b2f0' },
    pink:   { background:'#fce8f3', color:'#9b1c6e', border:'1px solid #f0bdd9' },
    green:  { background:'#e6f4ea', color:'#1e7e34', border:'1px solid #a8d5b0' },
    blue:   { background:'#e8f0fe', color:'#1a56a0', border:'1px solid #a4c2f7' },
    orange: { background:'#fff3e0', color:'#b45309', border:'1px solid #f5c07a' },
    grey:   { background:'#f0f0f0', color:'#555',    border:'1px solid #ddd' },
  };
  return <span style={{ ...styles[col], display:'inline-block', padding:'2px 9px', borderRadius:10, fontSize:10, fontWeight:600, whiteSpace:'nowrap' }}>{txt}</span>;
};

const code = (txt) => (
  <pre style={{ background:'#1e1e2e', color:'#cdd6f4', padding:'14px 16px', borderRadius:8, fontSize:11, overflowX:'auto', lineHeight:1.7, margin:'10px 0' }}>
    <code>{txt}</code>
  </pre>
);

const sectionTitle = (txt) => (
  <div style={{ fontSize:12, fontWeight:700, color:'#3a1a60', textTransform:'uppercase', letterSpacing:'0.4px', paddingBottom:7, borderBottom:'2px solid #ede5ff', margin:'22px 0 12px' }}>{txt}</div>
);

export default function App() {
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [page, setPage] = useState(1);
  const PER_PAGE = 50;

  const filtered = useMemo(() => {
    return CATALOGUE.filter(i =>
      (catFilter === "All" || i.category === catFilter) &&
      (search === "" || i.name.toLowerCase().includes(search.toLowerCase()) || i.sku.toLowerCase().includes(search.toLowerCase()))
    );
  }, [search, catFilter]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const catCounts = CATEGORIES.map(c => ({ cat: c, count: CATALOGUE.filter(i => i.category === c).length }));
  const sample3 = (cat) => CATALOGUE.filter(i => i.category === cat).slice(0, 3);

  const s = {
    wrap: { maxWidth:1100, margin:'0 auto', fontFamily:"'Segoe UI',Arial,sans-serif", fontSize:13, color:'#2d2d2d', background:'#f8f7fc', padding:20 },
    card: { background:'#fff', borderRadius:10, border:'1px solid #e4dff5', boxShadow:'0 2px 16px rgba(100,80,180,0.07)', overflow:'hidden' },
    header: { background:'#5b2d8e', padding:'24px 28px 18px', color:'#fff' },
    h1: { fontSize:19, fontWeight:700, marginBottom:5 },
    subp: { fontSize:11.5, opacity:0.8, lineHeight:1.6, maxWidth:700 },
    tabNav: { display:'flex', borderBottom:'2px solid #e4dff5', background:'#faf8ff', overflowX:'auto' },
    tabBtn: (active) => ({ padding:'11px 16px', fontSize:12, fontWeight:600, color: active ? '#5b2d8e' : '#888', cursor:'pointer', border:'none', background: active ? '#fff' : 'none', borderBottom: active ? '3px solid #5b2d8e' : '3px solid transparent', marginBottom:-2, whiteSpace:'nowrap', transition:'all 0.15s' }),
    body: { padding:'22px 28px' },
    infoBox: { background:'#f3eeff', borderLeft:'3px solid #7c3fbf', borderRadius:'0 6px 6px 0', padding:'10px 14px', fontSize:11.5, color:'#4a3070', lineHeight:1.65, marginBottom:18 },
    table: { width:'100%', borderCollapse:'collapse', fontSize:11.5 },
    th: { background:'#f3eeff', color:'#5b2d8e', fontWeight:600, fontSize:11, textTransform:'uppercase', letterSpacing:'0.4px', padding:'7px 10px', borderBottom:'2px solid #d8cbf7', textAlign:'left' },
    td: { padding:'7px 10px', borderBottom:'1px solid #f0ecf9', verticalAlign:'top' },
    strip: { display:'flex', borderBottom:'1px solid #e4dff5', flexWrap:'wrap' },
    statBox: { flex:1, minWidth:130, padding:'13px 16px', borderRight:'1px solid #e4dff5', textAlign:'center' },
    statVal: { fontSize:22, fontWeight:700, color:'#5b2d8e' },
    statLbl: { fontSize:10, color:'#999', textTransform:'uppercase', letterSpacing:'0.4px', marginTop:2 },
  };

  const metaBadge = (txt) => (
    <span style={{ background:'rgba(255,255,255,0.15)', border:'1px solid rgba(255,255,255,0.25)', borderRadius:20, padding:'3px 11px', fontSize:11, color:'#fff', marginRight:6, display:'inline-block', marginTop:4 }}>{txt}</span>
  );

  return (
    <div style={s.wrap}>
      <div style={s.card}>
        {/* HEADER */}
        <div style={s.header}>
          <div style={s.h1}>MJR Portal — Product Catalogue & Sandbox Integrations</div>
          <div style={s.subp}>AI-generated construction product catalogue (~1,000 items) implemented across 4 sandbox platforms for testing MJR Portal merchant integrations.</div>
          <div style={{ marginTop:10 }}>
            {metaBadge("⚡ AI-Generated")}
            {metaBadge("~1,000 Products")}
            {metaBadge("8 Categories")}
            {metaBadge("4 Sandbox Platforms")}
            {metaBadge("March 2026")}
          </div>
        </div>

        {/* STAT STRIP */}
        <div style={s.strip}>
          <div style={s.statBox}><div style={s.statVal}>{CATALOGUE.length}</div><div style={s.statLbl}>Total Products</div></div>
          <div style={s.statBox}><div style={s.statVal}>8</div><div style={s.statLbl}>Categories</div></div>
          <div style={s.statBox}><div style={s.statVal}>4</div><div style={s.statLbl}>Sandbox Platforms</div></div>
          <div style={s.statBox}><div style={s.statVal}>£{Math.min(...CATALOGUE.map(i=>i.price)).toFixed(2)}</div><div style={s.statLbl}>Lowest Price</div></div>
          <div style={s.statBox}><div style={s.statVal}>£{Math.max(...CATALOGUE.map(i=>i.price)).toFixed(2)}</div><div style={s.statLbl}>Highest Price</div></div>
          <div style={{ ...s.statBox, borderRight:'none' }}><div style={s.statVal}>£{(CATALOGUE.reduce((a,i)=>a+i.price,0)/CATALOGUE.length).toFixed(2)}</div><div style={s.statLbl}>Avg Price</div></div>
        </div>

        {/* TABS */}
        <div style={s.tabNav}>
          {TABS.map(t => (
            <button key={t.id} style={s.tabBtn(tab === t.id)} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>

        <div style={s.body}>

          {/* ===== OVERVIEW ===== */}
          {tab === "overview" && (
            <div>
              <div style={s.infoBox}>
                This catalogue was generated by AI to simulate a realistic UK construction merchant's product range. It covers 8 core categories with ~125 products each, totalling 1,000 items. Each product has a SKU, name, category, unit, and price — ready to be imported into any of the 4 sandbox platforms.
              </div>
              {sectionTitle("Category Breakdown")}
              <table style={s.table}>
                <thead><tr>
                  <th style={s.th}>Category</th>
                  <th style={{...s.th,textAlign:'center'}}>Products</th>
                  <th style={{...s.th,textAlign:'center'}}>Avg Price</th>
                  <th style={s.th}>Sample Products</th>
                </tr></thead>
                <tbody>
                  {catCounts.map(({cat, count}, i) => (
                    <tr key={cat} style={{ background: i%2===0?'#fff':'#faf8ff' }}>
                      <td style={s.td}><strong>{cat}</strong></td>
                      <td style={{...s.td,textAlign:'center'}}>{pill(count,'purple')}</td>
                      <td style={{...s.td,textAlign:'center'}}>£{(CATALOGUE.filter(x=>x.category===cat).reduce((a,x)=>a+x.price,0)/count).toFixed(2)}</td>
                      <td style={{...s.td,fontSize:11,color:'#555'}}>{sample3(cat).map(p=>p.name).join(' · ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("How This Catalogue Is Used")}
              <table style={s.table}>
                <thead><tr>
                  <th style={s.th}>Platform</th>
                  <th style={s.th}>Format</th>
                  <th style={s.th}>Purpose</th>
                  <th style={{...s.th,textAlign:'center'}}>Cost</th>
                </tr></thead>
                <tbody>
                  {[
                    ["Fake Store API","REST JSON","Simulates a live product API — MJR Portal fetches products as if from a real merchant system",pill("Free","green")],
                    ["Mockoon","Custom REST Mock","Hosts the full catalogue locally as a mock API — allows full CRUD simulation without internet",pill("Free","green")],
                    ["Zenbridge EDI","X12 EDI (850/810)","Sends catalogue items as EDI Purchase Orders and Invoices to simulate B2B retailer trading",pill("Free Sandbox","green")],
                    ["EDI Notepad","Raw X12 EDI","Validates and inspects raw EDI documents generated from catalogue data — checks structure before transmission",pill("Free","green")],
                  ].map(([p,f,pu,c],i)=>(
                    <tr key={p} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={s.td}><strong>{p}</strong></td>
                      <td style={s.td}>{pill(f,'blue')}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{pu}</td>
                      <td style={{...s.td,textAlign:'center'}}>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===== BROWSE ===== */}
          {tab === "browse" && (
            <div>
              <div style={s.infoBox}>Browse and search the full AI-generated catalogue of {CATALOGUE.length} construction products. Filter by category or search by name/SKU.</div>
              <div style={{ display:'flex', gap:10, marginBottom:14, flexWrap:'wrap' }}>
                <input
                  placeholder="🔍 Search by name or SKU..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  style={{ flex:2, minWidth:200, padding:'7px 12px', border:'1px solid #d8cbf7', borderRadius:6, fontSize:12, outline:'none' }}
                />
                <select
                  value={catFilter}
                  onChange={e => { setCatFilter(e.target.value); setPage(1); }}
                  style={{ flex:1, minWidth:160, padding:'7px 10px', border:'1px solid #d8cbf7', borderRadius:6, fontSize:12, color:'#3a1a60', outline:'none' }}
                >
                  <option>All</option>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ fontSize:11.5, color:'#888', marginBottom:10 }}>Showing {paged.length} of {filtered.length} products (page {page} of {totalPages})</div>
              <table style={s.table}>
                <thead><tr>
                  <th style={s.th}>SKU</th>
                  <th style={s.th}>Product Name</th>
                  <th style={s.th}>Category</th>
                  <th style={{...s.th,textAlign:'center'}}>Unit</th>
                  <th style={{...s.th,textAlign:'right'}}>Price (£)</th>
                </tr></thead>
                <tbody>
                  {paged.map((item, i) => (
                    <tr key={item.id} style={{ background: i%2===0?'#fff':'#faf8ff' }}>
                      <td style={{...s.td,fontFamily:'monospace',fontSize:11,color:'#7c3fbf'}}>{item.sku}</td>
                      <td style={s.td}><strong>{item.name}</strong></td>
                      <td style={s.td}>{pill(item.category,'purple')}</td>
                      <td style={{...s.td,textAlign:'center',color:'#666'}}>{item.unit}</td>
                      <td style={{...s.td,textAlign:'right',fontWeight:600,color:'#3a1a60'}}>£{item.price.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ display:'flex', gap:8, marginTop:14, justifyContent:'center', flexWrap:'wrap' }}>
                <button onClick={()=>setPage(1)} disabled={page===1} style={{ padding:'5px 12px', border:'1px solid #d8cbf7', borderRadius:6, background: page===1?'#f5f5f5':'#fff', color: page===1?'#bbb':'#5b2d8e', cursor: page===1?'default':'pointer', fontSize:12 }}>« First</button>
                <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} style={{ padding:'5px 12px', border:'1px solid #d8cbf7', borderRadius:6, background: page===1?'#f5f5f5':'#fff', color: page===1?'#bbb':'#5b2d8e', cursor: page===1?'default':'pointer', fontSize:12 }}>‹ Prev</button>
                {Array.from({length:Math.min(5,totalPages)},(_,i)=>{
                  const p = Math.max(1,Math.min(totalPages-4,page-2))+i;
                  return <button key={p} onClick={()=>setPage(p)} style={{ padding:'5px 12px', border:'1px solid #d8cbf7', borderRadius:6, background: page===p?'#5b2d8e':'#fff', color: page===p?'#fff':'#5b2d8e', cursor:'pointer', fontSize:12, fontWeight: page===p?700:400 }}>{p}</button>;
                })}
                <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} style={{ padding:'5px 12px', border:'1px solid #d8cbf7', borderRadius:6, background: page===totalPages?'#f5f5f5':'#fff', color: page===totalPages?'#bbb':'#5b2d8e', cursor: page===totalPages?'default':'pointer', fontSize:12 }}>Next ›</button>
                <button onClick={()=>setPage(totalPages)} disabled={page===totalPages} style={{ padding:'5px 12px', border:'1px solid #d8cbf7', borderRadius:6, background: page===totalPages?'#f5f5f5':'#fff', color: page===totalPages?'#bbb':'#5b2d8e', cursor: page===totalPages?'default':'pointer', fontSize:12 }}>Last »</button>
              </div>
            </div>
          )}

          {/* ===== FAKE STORE API ===== */}
          {tab === "fakestore" && (
            <div>
              <div style={s.infoBox}>
                <strong>Fake Store API (fakestoreapi.com)</strong> — A free public REST API that returns realistic eCommerce product data. We map our construction catalogue into its JSON format so MJR Portal can fetch and display products exactly as it would from a real merchant system.
              </div>
              {sectionTitle("What is Fake Store API?")}
              <table style={s.table}>
                <thead><tr><th style={s.th}>Property</th><th style={s.th}>Detail</th></tr></thead>
                <tbody>
                  {[["Base URL","https://fakestoreapi.com"],["Get All Products","GET /products"],["Get Single Product","GET /products/{id}"],["Get by Category","GET /products/category/{name}"],["Authentication","None required"],["Response Format","JSON"],["Cost","Free — no account needed"]].map(([k,v],i)=>(
                    <tr key={k} style={{background:i%2===0?'#fff':'#faf8ff'}}><td style={{...s.td,fontWeight:600,width:200}}>{k}</td><td style={{...s.td,fontFamily:'monospace',fontSize:12,color:'#5b2d8e'}}>{v}</td></tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Our Catalogue Mapped to Fake Store API Format")}
              <p style={{fontSize:12,color:'#555',marginBottom:8}}>Each product in our construction catalogue is formatted to match the Fake Store API JSON schema. Here are 3 live examples:</p>
              {code(JSON.stringify(CATALOGUE.slice(0,3).map(p=>({
                id: p.id,
                title: p.name,
                price: p.price,
                category: p.category,
                description: `${p.name} — ${p.unit}. SKU: ${p.sku}. Construction grade product for professional use.`,
                image: `https://fakestoreapi.com/img/placeholder.jpg`,
                rating: { rate: +(3.5 + Math.random()).toFixed(1), count: Math.floor(10 + Math.random()*200) }
              })), null, 2))}
              {sectionTitle("How to Test with Fake Store API")}
              <table style={s.table}>
                <thead><tr><th style={{...s.th,width:40}}>#</th><th style={s.th}>Step</th><th style={s.th}>Action</th></tr></thead>
                <tbody>
                  {[
                    ["1","Open API","Visit https://fakestoreapi.com/products in a browser — you'll see the live JSON response"],
                    ["2","Map Products","Format our catalogue items to match the Fake Store schema (as shown above)"],
                    ["3","Connect MJR Portal","Point MJR Portal's product fetch endpoint to https://fakestoreapi.com/products"],
                    ["4","Test Filtering","Call GET /products/category/[category] to test category-based filtering"],
                    ["5","Verify Display","Confirm MJR Portal correctly renders product name, price, SKU, and category from the API response"],
                  ].map(([n,s2,a],i)=>(
                    <tr key={n} style={{background:i%2===0?'#fff':'#faf8ff'}}><td style={{...s.td,textAlign:'center',fontWeight:700,color:'#5b2d8e'}}>{n}</td><td style={{...s.td,fontWeight:600,width:180}}>{s2}</td><td style={{...s.td,color:'#555',fontSize:12}}>{a}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===== MOCKOON ===== */}
          {tab === "mockoon" && (
            <div>
              <div style={s.infoBox}>
                <strong>Mockoon (mockoon.com)</strong> — A free open-source desktop tool that lets you create and run custom mock REST APIs locally. We import our full 1,000-item catalogue into Mockoon to simulate a live merchant product API — no internet required.
              </div>
              {sectionTitle("Why Mockoon for MJR Portal?")}
              <table style={s.table}>
                <thead><tr><th style={s.th}>Feature</th><th style={s.th}>Benefit</th></tr></thead>
                <tbody>
                  {[
                    ["Runs Locally","No internet needed — perfect for offline development and demo environments"],
                    ["Custom Endpoints","Define any API route (e.g. /products, /orders, /merchants) with our exact data"],
                    ["Full CRUD Simulation","Simulate GET, POST, PUT, DELETE — test how MJR Portal creates and updates products"],
                    ["Response Templating","Use dynamic templates to return different data per request"],
                    ["Free Forever","No subscription, no limits — completely free desktop application"],
                    ["Export/Import","Share the mock environment file with the whole MJR dev team"],
                  ].map(([f,b],i)=>(
                    <tr key={f} style={{background:i%2===0?'#fff':'#faf8ff'}}><td style={{...s.td,fontWeight:600,width:220}}>{f}</td><td style={{...s.td,color:'#555',fontSize:12}}>{b}</td></tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Mockoon Environment — Our API Endpoints")}
              <table style={s.table}>
                <thead><tr><th style={s.th}>Method</th><th style={s.th}>Endpoint</th><th style={s.th}>Returns</th></tr></thead>
                <tbody>
                  {[
                    ["GET","/products","All 1,000 products as JSON array"],
                    ["GET","/products/:id","Single product by ID"],
                    ["GET","/products/category/:name","Products filtered by category (e.g. /products/category/Hand%20Tools)"],
                    ["GET","/products/search?q=","Products matching search query"],
                    ["POST","/products","Create a new product (returns created object)"],
                    ["PUT","/products/:id","Update an existing product"],
                    ["DELETE","/products/:id","Delete a product (returns success message)"],
                    ["GET","/categories","List of all 8 categories"],
                  ].map(([m,e,r],i)=>(
                    <tr key={e} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={s.td}>{pill(m, m==='GET'?'green':m==='POST'?'blue':m==='PUT'?'orange':'pink')}</td>
                      <td style={{...s.td,fontFamily:'monospace',fontSize:12,color:'#5b2d8e'}}>{e}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Sample Mockoon Response — GET /products/1")}
              {code(JSON.stringify({
                id: CATALOGUE[0].id,
                sku: CATALOGUE[0].sku,
                name: CATALOGUE[0].name,
                category: CATALOGUE[0].category,
                price: CATALOGUE[0].price,
                unit: CATALOGUE[0].unit,
                stock: 142,
                description: `${CATALOGUE[0].name} — professional grade construction product. ${CATALOGUE[0].unit}.`,
                supplier: "MJR Portal Test Merchant",
                created_at: "2026-03-01T09:00:00Z"
              }, null, 2))}
              {sectionTitle("Setup Steps")}
              <table style={s.table}>
                <thead><tr><th style={{...s.th,width:40}}>#</th><th style={s.th}>Step</th><th style={s.th}>Detail</th></tr></thead>
                <tbody>
                  {[
                    ["1","Download Mockoon","Go to mockoon.com and download the free desktop app (Windows/Mac/Linux)"],
                    ["2","Create Environment","Click 'New Environment' — set port to 3001, name it 'MJR Portal Test'"],
                    ["3","Add Routes","Create GET /products route — paste the catalogue JSON as the response body"],
                    ["4","Start Server","Click the green play button — your mock API runs at http://localhost:3001"],
                    ["5","Connect MJR Portal","Point MJR Portal's API calls to http://localhost:3001/products"],
                    ["6","Test & Iterate","Make requests, check responses, adjust mock data as needed"],
                  ].map(([n,s2,d],i)=>(
                    <tr key={n} style={{background:i%2===0?'#fff':'#faf8ff'}}><td style={{...s.td,textAlign:'center',fontWeight:700,color:'#5b2d8e'}}>{n}</td><td style={{...s.td,fontWeight:600,width:200}}>{s2}</td><td style={{...s.td,color:'#555',fontSize:12}}>{d}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===== ZENBRIDGE EDI ===== */}
          {tab === "zenbridge" && (
            <div>
              <div style={s.infoBox}>
                <strong>Zenbridge (zenbridge.io)</strong> — A developer-first EDI platform that wraps complex X12 and EDIFACT EDI behind a clean REST API. The free sandbox lets MJR test sending and receiving EDI documents (Purchase Orders, Invoices, ASNs) using our construction catalogue — without any live EDI connections.
              </div>
              {sectionTitle("What EDI Documents Does This Cover?")}
              <table style={s.table}>
                <thead><tr><th style={s.th}>EDI Document</th><th style={s.th}>X12 Code</th><th style={s.th}>Description</th><th style={s.th}>Catalogue Use</th></tr></thead>
                <tbody>
                  {[
                    ["Purchase Order","850","Buyer orders products from a supplier","MJR Portal sends a PO listing construction products ordered by a merchant"],
                    ["Invoice","810","Supplier invoices buyer for goods","MJR Portal receives an invoice for catalogue items fulfilled"],
                    ["Advance Ship Notice","856","Notification of shipment before delivery","Confirms catalogue items have been dispatched"],
                    ["Purchase Order Acknowledgement","855","Supplier confirms receipt of PO","Confirms the merchant's order has been accepted"],
                    ["Inventory Inquiry","846","Request current stock levels","Check availability of catalogue items"],
                  ].map(([d,c,desc,use],i)=>(
                    <tr key={c} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={{...s.td,fontWeight:600}}>{d}</td>
                      <td style={s.td}>{pill(c,'purple')}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{desc}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Sample EDI 850 Purchase Order — From Our Catalogue")}
              {code(`ISA*00*          *00*          *ZZ*MJRPORTAL      *ZZ*TESTMERCHANT   *260301*0900*U*00401*000000001*0*T*>
GS*PO*MJRPORTAL*TESTMERCHANT*20260301*0900*1*X*004010
ST*850*0001
BEG*00*SA*PO-MJR-001**20260301
REF*VR*MJR-VENDOR-001
DTM*002*20260315
N1*BY*MJR Test Merchant*92*MJRMERCHANT001
N1*ST*MJR Portal*92*MJRPORTAL001
PO1*1*50*EA*${CATALOGUE[0].price}*PE*SK*${CATALOGUE[0].sku}
PID*F****${CATALOGUE[0].name}
PO1*2*25*EA*${CATALOGUE[10].price}*PE*SK*${CATALOGUE[10].sku}
PID*F****${CATALOGUE[10].name}
PO1*3*100*EA*${CATALOGUE[20].price}*PE*SK*${CATALOGUE[20].sku}
PID*F****${CATALOGUE[20].name}
CTT*3
AMT*1*${(50*CATALOGUE[0].price + 25*CATALOGUE[10].price + 100*CATALOGUE[20].price).toFixed(2)}
SE*16*0001
GE*1*1
IEA*1*000000001`)}
              {sectionTitle("How to Test with Zenbridge Sandbox")}
              <table style={s.table}>
                <thead><tr><th style={{...s.th,width:40}}>#</th><th style={s.th}>Step</th><th style={s.th}>Action</th></tr></thead>
                <tbody>
                  {[
                    ["1","Sign Up","Go to zenbridge.io and create a free sandbox account"],
                    ["2","Get API Key","From the dashboard, generate a sandbox API key"],
                    ["3","Create Trading Partner","Set up 'MJR Test Merchant' as a trading partner in the sandbox"],
                    ["4","Send 850 PO","Use the EDI 850 template above — replace product lines with any catalogue items"],
                    ["5","Check Response","Zenbridge returns an 855 acknowledgement — confirm items were received correctly"],
                    ["6","Send 810 Invoice","Generate an 810 invoice response using the same catalogue SKUs"],
                    ["7","Compare with EDI Notepad","Copy the raw EDI output and paste into EDI Notepad to validate structure"],
                  ].map(([n,s2,a],i)=>(
                    <tr key={n} style={{background:i%2===0?'#fff':'#faf8ff'}}><td style={{...s.td,textAlign:'center',fontWeight:700,color:'#5b2d8e'}}>{n}</td><td style={{...s.td,fontWeight:600,width:220}}>{s2}</td><td style={{...s.td,color:'#555',fontSize:12}}>{a}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===== EDI NOTEPAD ===== */}
          {tab === "edinotepad" && (
            <div>
              <div style={s.infoBox}>
                <strong>EDI Notepad</strong> — A free online tool for writing, reading, and validating raw X12 EDI documents. Use this alongside Zenbridge to manually inspect and validate EDI messages generated from our construction catalogue — checking structure, segments, and data accuracy before any live transmission.
              </div>
              {sectionTitle("Zenbridge vs EDI Notepad — Comparison")}
              <table style={s.table}>
                <thead><tr>
                  <th style={s.th}>Feature</th>
                  <th style={{...s.th,textAlign:'center'}}>Zenbridge Sandbox</th>
                  <th style={{...s.th,textAlign:'center'}}>EDI Notepad</th>
                </tr></thead>
                <tbody>
                  {[
                    ["Type","Full EDI platform (API-based)","Online EDI viewer/validator"],
                    ["Purpose","Send & receive real EDI documents via API","Read, write & validate raw EDI manually"],
                    ["EDI Knowledge Required","Low — uses REST API","Medium — reads raw EDI format"],
                    ["Best For","Testing end-to-end EDI flows","Inspecting & debugging individual EDI files"],
                    ["Sends to Trading Partners","Yes (sandbox)","No — view only"],
                    ["Free","Yes (sandbox tier)","Yes (fully free)"],
                    ["Use Together?","✅ Yes — send via Zenbridge, validate in EDI Notepad","✅ Yes — paste Zenbridge output into EDI Notepad"],
                  ].map(([f,z,e],i)=>(
                    <tr key={f} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={{...s.td,fontWeight:600,width:220}}>{f}</td>
                      <td style={{...s.td,textAlign:'center',fontSize:12,color:'#555'}}>{z}</td>
                      <td style={{...s.td,textAlign:'center',fontSize:12,color:'#555'}}>{e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Sample EDI 810 Invoice to Validate in EDI Notepad")}
              <p style={{fontSize:12,color:'#555',marginBottom:8}}>Copy the EDI below and paste it into EDI Notepad (edi-notepad.com) to see it parsed and validated:</p>
              {code(`ISA*00*          *00*          *ZZ*TESTMERCHANT   *ZZ*MJRPORTAL      *260301*0930*U*00401*000000002*0*T*>
GS*IN*TESTMERCHANT*MJRPORTAL*20260301*0930*2*X*004010
ST*810*0001
BIG*20260301*INV-MJR-001**PO-MJR-001
REF*VR*MJR-VENDOR-001
N1*BY*MJR Portal*92*MJRPORTAL001
N1*SE*Test Merchant Ltd*92*TESTMERCHANT001
ITD*01*3*2**10
IT1*1*50*EA*${CATALOGUE[0].price}*PE*SK*${CATALOGUE[0].sku}
PID*F****${CATALOGUE[0].name}
IT1*2*25*EA*${CATALOGUE[10].price}*PE*SK*${CATALOGUE[10].sku}
PID*F****${CATALOGUE[10].name}
IT1*3*100*EA*${CATALOGUE[20].price}*PE*SK*${CATALOGUE[20].sku}
PID*F****${CATALOGUE[20].name}
TDS*${Math.round((50*CATALOGUE[0].price + 25*CATALOGUE[10].price + 100*CATALOGUE[20].price)*100)}
CAD*M****ROYAL MAIL
CTT*3
SE*18*0001
GE*1*2
IEA*1*000000002`)}
              {sectionTitle("What EDI Notepad Checks")}
              <table style={s.table}>
                <thead><tr><th style={s.th}>Check</th><th style={s.th}>What It Validates</th><th style={{...s.th,textAlign:'center'}}>Why It Matters</th></tr></thead>
                <tbody>
                  {[
                    ["ISA/IEA Envelope","Opening and closing interchange segments match","Ensures document is well-formed and won't be rejected"],
                    ["Segment Counts","SE segment count matches actual segment total","Required by X12 standard — miscount causes rejection"],
                    ["Mandatory Segments","All required segments (BIG, N1, IT1) are present","Missing segments = invalid EDI document"],
                    ["Data Element Lengths","Field values don't exceed maximum allowed lengths","Prevents truncation errors in receiving systems"],
                    ["SKU / Reference Numbers","Product identifiers map correctly to our catalogue SKUs","Ensures correct products are ordered/invoiced"],
                    ["Amount Totals","TDS total matches sum of IT1 line items","Prevents financial discrepancies in live trading"],
                  ].map(([c,w,y],i)=>(
                    <tr key={c} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={{...s.td,fontWeight:600,width:200}}>{c}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{w}</td>
                      <td style={{...s.td,textAlign:'center',fontSize:12,color:'#555'}}>{y}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {sectionTitle("Recommended Testing Workflow")}
              <table style={s.table}>
                <thead><tr><th style={{...s.th,width:40}}>#</th><th style={s.th}>Step</th><th style={s.th}>Tool</th><th style={s.th}>Action</th></tr></thead>
                <tbody>
                  {[
                    ["1","Generate EDI","Zenbridge Sandbox","Create an 850 PO using 5–10 items from our catalogue"],
                    ["2","Send Document","Zenbridge Sandbox","Transmit to the mock trading partner in the sandbox"],
                    ["3","Copy Raw Output","Zenbridge Sandbox","Copy the raw X12 EDI text from Zenbridge's output"],
                    ["4","Paste & Validate","EDI Notepad","Paste into EDI Notepad — check for errors and segment breakdown"],
                    ["5","Fix & Retry","Both","If errors found, correct the EDI structure and resend via Zenbridge"],
                    ["6","Document Results","Report","Record which catalogue items transmitted correctly and any issues found"],
                  ].map(([n,s2,tool,a],i)=>(
                    <tr key={n} style={{background:i%2===0?'#fff':'#faf8ff'}}>
                      <td style={{...s.td,textAlign:'center',fontWeight:700,color:'#5b2d8e'}}>{n}</td>
                      <td style={{...s.td,fontWeight:600,width:160}}>{s2}</td>
                      <td style={s.td}>{pill(tool, tool.includes('Zenbridge')?'purple':'blue')}</td>
                      <td style={{...s.td,color:'#555',fontSize:12}}>{a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* FOOTER */}
        <div style={{ padding:'10px 28px', background:'#faf8ff', borderTop:'1px solid #e4dff5', fontSize:10.5, color:'#999', textAlign:'center' }}>
          MJR Portal — AI-Generated Product Catalogue & Sandbox Integration Guide &nbsp;·&nbsp; March 2026 &nbsp;·&nbsp; 1,000 products across 8 categories &nbsp;·&nbsp; For testing purposes only
        </div>
      </div>
    </div>
  );
}
