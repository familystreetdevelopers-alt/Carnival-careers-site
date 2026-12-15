// Content-only first-phase update. No stylesheet, form, media, routes or component rewrite.
// Source: Dec 12 2026 revised 24-door financing model. Previous models remain historical.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const dist=path.resolve("dist");
const version="CC-24-DOOR-2026-12-12";
const model={version,asOf:"2026-12-12",currency:"CAD",status:"proposed; no acquisition or finance commitment",portfolio:[{market:"Toronto",address:"59 Alicewood Court",purchase:1349000,plannedHomes:6,existingRentalDoorsForModel:0,constructionAllowance:846000},{market:"Calgary",address:"423 3 Avenue NE",purchase:2390000,plannedHomes:10,existingRentalDoorsForModel:10,advertisedNOI:144898},{market:"Edmonton",address:"10747 104 Street NW",purchase:1152000,plannedHomes:8,existingRentalDoorsForModel:8,advertisedNOI:61580}],purchase:4891000,plannedHomes:24,existingIncomeDoors:18,tenantOwnerHomes:6,construction:846000,contingency:84600,closingAllowance:120000,reserve:100000,capitalization:6041600,annualStressedRentalNOI:185830.20,annualRentalDebtService:139008.27,annualReplacementReserve:35420,annualRentalCash:11401.93,annualConsolidatedHousingCash:-103198.07,householdMonthlyPI:900,householdIncomeTarget:105000,screenTarget:500,illustrativePaidPlacements:185,illustrativeMonthlyRate:150,illustrativeNetScreenCash:122377.50,illustrativeConditionalGroupCash:19179.43,screenBreakEvenPlacements:157,paidScreenContractsAssumed:0,vendorTarget:80,singleArenaSponsorshipPlanning:150000,expansionMarkets:["Montréal","Port Coquitlam","Jamaica","Trinidad","Ghana"],notes:["Alicewood has three described existing units; additional homes require legal approvals and mortgageable tenure.","Property group is not independently cash-flow positive under current modeled financing.","All rental mortgages, housing facilities, private equity and household takeouts are conditional. No sales or projected commercial receipts counted as committed capital."]};
assert.equal(model.portfolio.reduce((a,x)=>a+x.purchase,0),model.purchase);
assert.equal(model.portfolio.reduce((a,x)=>a+x.plannedHomes,0),model.plannedHomes);
assert.equal(model.purchase+model.construction+model.contingency+model.closingAllowance+model.reserve,model.capitalization);
const cad=n=>"C$"+n.toLocaleString("en-CA");
const records=[];
const read=n=>fs.readFileSync(path.join(dist,n),"utf8");
const guard=(a,b,n)=>{
  const same=(re,label)=>assert.deepEqual([...b.matchAll(re)].map(x=>x[0]),[...a.matchAll(re)].map(x=>x[0]),n+": "+label+" must remain identical");
  same(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"styles");
  same(/<(?:audio|video|source|form)\b[^>]*>/gi,"media and form tags");
};
const update=(name,fn,required=true)=>{
  const p=path.join(dist,name);
  if(!fs.existsSync(p)){if(required)throw Error("Missing built page "+name);return;}
  const a=read(name), b=fn(a);
  guard(a,b,name);
  if(a!==b){fs.writeFileSync(p,b);records.push(name);}
};
const pair=(s,a,b)=>s.replaceAll(a,b);
const pairs=(s,items)=>items.reduce((h,[a,b])=>pair(h,a,b),s);
const sec=(s,id,fn,required=true)=>{
  const re=new RegExp('<section\\b[^>]*\\bid="'+id+'"[^>]*>[\\s\\S]*?<\\/section>','i');
  if(!re.test(s)){if(required)throw Error("Missing section "+id);return s;}
  return s.replace(re,m=>fn(m));
};
const tbody=(s,rows)=>s.replace(/<tbody>[\s\S]*?<\/tbody>/i,"<tbody>"+rows+"</tbody>");
const row=(cells,cls="")=>"<tr"+(cls?' class="'+cls+'"':"")+">"+cells.map(x=>"<td>"+x+"</td>").join("")+"</tr>";
const num=x=>'<td class="num">'+x+'</td>';
const amountRows=arr=>arr.map(([a,b])=>'<tr><td>'+a+'</td>'+num(b)+'</tr>').join("");
const summary="First acquisition phase: 24 planned homes across Toronto, Calgary and Edmonton — 18 existing income-producing rentals plus six intended tenant-owner homes at Alicewood. C$4,891,000 purchase basis; C$6,041,600 identified capitalization. All transactions are proposed.";
const housing="Six Toronto tenant-owner households remain central. Target C$900 monthly principal and interest and C$105,000 qualifying annual household income, subject to lawful homes, lender approval and separate taxes, insurance and maintenance.";
const expansion="Montréal, Port Coquitlam, Jamaica, Trinidad and Ghana remain future independently underwritten markets. They are not included in the first acquisition capitalization.";
const cash="The 18 existing rental doors have C$185,830.20 combined stressed annual NOI and C$11,401.93 modeled cash after debt and replacement reserves. Consolidated housing cash is negative C$103,198.07 annually before separate commercial support.";
const screens="The 500-screen program is separate. 185 fully paid placements at C$150/month for 12 months, after 50% servicing and an illustrative 26.5% tax allowance, could supply C$122,377.50 and leave C$19,179.43 group surplus. No paying placements are assumed contracted.";
const tableOld='<tr><td>109 Pembroke · 22 apartments</td><td>C$4,900,000</td><td>C$0</td><td>Acquisition candidate; verify NOI / rent roll</td></tr><tr><td>35 Tournament · Iron Man (5 proposed homes)</td><td>C$2,500,000</td><td>C$650,000</td><td>Fourplex + garden suite requires approvals</td></tr><tr><td>98 Euclid · CaveMansion (14 proposed homes)</td><td>C$749,900</td><td>C$6,986,250</td><td>Zoning, TRCA, geotechnical and servicing unverified</td></tr><tr><td>PATH · 12 York</td><td>C$560,000</td><td>C$0</td><td>Already tenanted</td></tr><tr><td>East Bayfront · 138 Downes</td><td>C$548,000</td><td>C$0</td><td>Already tenanted</td></tr><tr><td>Six VicTowns · proposed resale</td><td>C$4,788,600</td><td>C$0</td><td>End sales not contracted</td></tr>';
const mainRows=[
["59 Alicewood Court · Toronto",cad(1349000),cad(846000),"Six intended tenant-owner homes; three existing described units; additional legal approvals required"],
["423 3 Avenue NE · Calgary",cad(2390000),"C$0","10 existing rental suites; seller NOI and mortgage terms require underwriting"],
["10747 104 Street NW · Edmonton",cad(1152000),"C$0","8 existing rental suites; seller NOI and mortgage terms require underwriting"],
["Construction contingency","—",cad(84600),"10% construction allowance"],
["Closing / financing allowance","—","—",cad(120000)+" separately allowed"],
["Liquidity reserve","—","—",cad(100000)+" retained, not expenditure or income"]
].map(x=>row(x)).join("");
const shared=[
["CURRENT GLOBAL PROPERTY PILOT · 17 NOV 2026","CURRENT PROPERTY PILOT · 12 DEC 2026"],
["Working property model: <strong>C$11,330,872 / 42 modeled homes plus 3 commercial spaces.</strong> Conditional Sammon-for-Pape replacement: <strong>C$10,121,984 / 44 homes plus 3 commercial spaces</strong> only if lawful family occupancy, a 4-bedroom solution, financing and actual NOI are verified. <strong>Sammon NOI is unknown.</strong>","Working property model: <strong>C$4,891,000 / 24 planned homes.</strong> Eighteen existing income-producing rentals and six intended Toronto tenant-owner homes. <strong>C$6,041,600 identified capitalization.</strong>"],
["Tokyo and London property purchases deferred, but production continues by local partnerships. Ghana two-unit expansion held. Keep six Toronto tenant-owner households and target C$800/month affordability, subject to funded underwriting. No double-count of owner-occupied rent.",housing+" No owner-occupied market rent is counted."],
["This is a distinct global real-estate pilot—not the separate 109 Pembroke/Tournament/Euclid/VicTowns Toronto CC-CAPITAL65 development program or the full 65-city concert/media budget. Do not add overlapping York/Downes condos twice.",expansion+" No 65-city event budget is added to the first-phase property model."],
["CURRENT MODEL · 16 OCTOBER 2026","CURRENT MODEL · 12 DECEMBER 2026"],
["Toronto property stack — acquisition and construction","24-door property stack — acquisition and construction"],
[tableOld,mainRows],
["C$14,046,500</th><th>C$7,636,250</th><th>C$21,682,750 combined","C$4,891,000</th><th>C$930,600</th><th>C$6,041,600 capitalization"],
["98 Euclid's 14 units and 35 Tournament's 5 units are proposed, not legally confirmed. VicTowns resale values are not guaranteed. The condo units are currently market-rent tenanted.",cash+" All acquisitions and future takeouts remain conditional."],
["Buy the asset. Let the rent carry it. Build the businesses around it.","Buy the assets. Underwrite the rents. Build the businesses around them."],
["Toronto starts with <strong>109 Pembroke Street</strong>: a proposed 22-unit Toronto income-property purchase at C$4.90M. The listing reports gross rental income; NOI, full rent roll, expenses and financing remain subject to verification.","The first phase starts with <strong>24 planned homes across three properties</strong>: Alicewood in Toronto, 10 existing rentals in Calgary and eight in Edmonton. Purchase basis C$4.891M; capitalization C$6.042M. All require acquisition and lender approvals."],
["the property pays for the property. The show builds the audience.","underwrite rental debt from real rents. Independently funded commercial activity can support the housing group only when collected. The show builds the audience."],
["109 Pembroke is the proposed rental-income and collateral anchor, pending signed acquisition terms and lender underwriting. 12 York #5101 and 138 Downes #3215 stay as separate platform assets.","Calgary and Edmonton are the proposed rental-income anchors; Alicewood is the six-family ownership pathway. Hold the assets; no property-flip proceeds are assumed."],
["Carnival Careers: Toronto starts with the proposed 22-unit acquisition at 109 Pembroke Street, C$4.90M. Actual NOI and financing are subject to verified seller documents; operating businesses remain separately funded.","Carnival Careers: proposed 24-home first phase, C$4.891M purchase basis, 18 existing rental doors and six intended Toronto tenant-owner homes. Acquisition and financing are conditional."],
["03 / THE TORONTO PROPERTY PLAN","03 / THE 24-DOOR PROPERTY PLAN"],
["Start with the rental anchor. Build where financing and permits support it.","Start with the rental anchors. Build where financing and permits support it."],
["<span>RENTAL INCOME ANCHOR</span><h4>109 Pembroke Street</h4><b>C$4,900,000 proposed purchase · 22 marketed apartments</b><p>Published annual <em>gross</em> rent ranges approximately C$298,469–C$311,398. Actual seller rent roll, expenses, NOI, debt-service coverage and lender approval are unverified. This replaces the earlier Queen Street acquisition candidate.</p>","<span>RENTAL INCOME ANCHORS</span><h4>Calgary + Edmonton</h4><b>C$3,542,000 combined proposed purchase · 18 existing rental apartments</b><p>"+cash+"</p>"],
["<span>RENOVATION</span><h4>35 Tournament Drive</h4><p>C$2.5M proposed purchase. Planned fourplex conversion and backyard garden suite. C$650K works allowance is not a contractor quote. Seller financing remains subject to signed terms.</p>","<span>RENOVATION</span><h4>59 Alicewood Court · Toronto</h4><p>C$1.349M proposed purchase and C$846K construction allowance. Six intended households; three additional homes require a lawful, financed design.</p>"],
["<span>LONG-HORIZON DEVELOPMENT</span><h4>98 Euclid · CaveMansion</h4><p>C$749,900 proposed site acquisition. Detailed construction cost, zoning, geotechnical and floodplain feasibility must be confirmed before a building loan.</p>","<span>INCOME PROPERTY</span><h4>423 3 Avenue NE · Calgary</h4><p>C$2.390M asking-price basis, 10 existing rental apartments. Advertised seller NOI C$144,898; independently underwrite leases, expenses and financing.</p>"],
["<span>TENANT-OWNER CONDOMINIUMS</span><h4>PATH · East Bayfront</h4><p>Two separate homes in the Toronto ownership plan: 12 York Street #5101 (working purchase ask C$592,888) and 138 Downes Street #3215 (C$548,000). Each purchase and tenant-owner mortgage is arranged and approved on its own terms.</p>","<span>INCOME PROPERTY</span><h4>10747 104 Street NW · Edmonton</h4><p>C$1.152M asking-price basis, eight existing rental apartments. Advertised seller NOI C$61,580; independently underwrite leases, expenses and financing.</p>"],
["<span>ACQUIRE · SELL · PAY DOWN</span><h4>6 current Toronto property stack · Victoria Park</h4>","<span>ACQUIRE · HOLD · REPEAT</span><h4>One retained 24-door portfolio</h4>"],
["1650–1680 Victoria Park Avenue, Toronto. Six selected townhome-style condominium units form the portfolio’s acquisition-and-resale arm—not an optional housing “choice pool.” The plan is to purchase the units, use designated resales to repay property financing and investor capital, and retain any homes assigned to tenant-owner families. C$4,456,000 is the working six-unit purchase allocation, subject to the actual selected units and signed seller terms.",housing+" "+expansion],
["The current own-festival scenario carries C$26.781M of uses across property/CaveMansion, live event, production, workforce/family support, cruise and operating infrastructure. Component gaps stay visible until sourced.","The current first-phase property capitalization is C$6.0416M. Arena, production, workforce, cruise and commerce have independent operating budgets and approval gates."],
["109 Pembroke, 35 Tournament, PATH, East Bayfront and the 98 Euclid/CaveMansion lane are tracked as distinct transactions. Control, financing and buildability are not implied before the required paper exists.",summary],
["Underwrite 109 Pembroke from verified operations and collateral.","Underwrite the 24-door first phase from actual operations and collateral."],
["109 Pembroke Street · 22 units · public ask C$4.90M · marketed gross rent C$298,469 to C$311,397.96/year (conflicting listing versions) · actual NOI not disclosed.",summary+" Calgary and Edmonton mortgage proceeds are sized independently."],
["The sponsor-cash target is C$0; any required gap must come from seller financing or another lender-approved capital source.","Housing-specific lending, private equity, separate rental mortgages and eventual qualifying household takeout are assessed independently. No projected sponsor receipts are lender repayment cash."],
["Working global property acquisition reserve illustration: 10% of C$10,231,872 = C$1,023,187 excluding closing costs.","First acquisition purchase basis C$4,891,000, identified capitalization C$6,041,600. The pilot arena sponsorship planning allowance is C$150,000, uncontracted."],
["Global property strategy (8 Nov 2026) · working C$10.232M / 38 units; conditional Sammon alternative C$9.023M / 40 units","Property strategy (12 Dec 2026) · C$4.891M / 24 planned homes; C$6.0416M capitalization"],
["CC Universe global property update · Nov 17, 2026:","CC Universe first acquisition update · Dec 12, 2026:"],
["C$11.331M / 42 modeled homes + 3 commercial spaces; C$10.122M / 44 homes + 3 commercial spaces only if the tenanted Sammon alternative passes legal occupancy and finance diligence (Sammon NOI unknown). Tokyo/London film with partners; Ghana addition paused.",summary],
["Separate from Toronto CC-CAPITAL65 and the 65-city concert/media budget.","Separate from the 65-city concert/media budget."],
["The current 38-home global acquisition working budget is C$10,231,872; the conditional 40-home Sammon substitution has unknown NOI. Different measures are not comparable.",summary],
["250-vendor marketplace","80-vendor marketplace"],
["250 vendors","80 vendors"],
["C$800/month affordability","C$900/month principal-and-interest target"],
["C$800/month target","C$900/month principal-and-interest target"]
];
update("index.html",a=>{
  // Keep original signed/archived decks byte-identical; their historical content is not an active scenario.
  const saved=[];
  let h=a.replace(/<pre\b[^>]*data-verbatim-page[^>]*>[\s\S]*?<\/pre>/gi,m=>{saved.push(m);return "___CC_ARCHIVE_"+(saved.length-1)+"___";});
  h=pairs(h,shared);
  h=pairs(h,[["The Toronto protected model buys only the Vic Towns units needed to cover the full audited obligation stack while retaining PATH, East Bayfront and Istanbul Fine Foods. No uncommitted operating revenue is used to reduce the protected unit count.",summary],["19 Vic Towns are the sale engine.","18 existing rentals support the retained asset base."],["Vic Towns purchase</small><strong>C$14.110M","Acquisition basis</small><strong>C$4.891M"],["Protected obligations</small><strong>C$29.844M","Identified capitalization</small><strong>C$6.042M"],["Modeled Vic net resale</small><strong>C$30.128M","Existing income doors</small><strong>18"],["Modeled cushion</small><strong>C$284K","Intended family homes</small><strong>6"],["The cushion is a working buffer, not promised profit. Seller acceptance of the reduced 19-unit block, actual resale values, lender/investor terms and final tax treatment remain evidence gates.",cash],["C$6,040,888","C$4,891,000"],["Illustrative asking-price property basis: 109 Pembroke Street plus retained 12 York #5101 and 138 Downes #3215. Final costs and financing not approved.",summary],["109 Pembroke is proposed as one 22-unit building, not 22 separately mortgageable titles. The site does not represent four internal suites as four separately mortgageable titles.",housing],["The lender file is now the centre of the current Toronto proof.","The lender file is now the centre of the 24-door first phase."]]);
  h=pairs(h,[["ACQUIRE · SELL · PAY DOWN","ACQUIRE · HOLD · REPEAT"],["6 Vic Towns · Victoria Park","One retained 24-door portfolio"],["6 current Toronto property stack · Victoria Park","One retained 24-door portfolio"],["November 5: one proposed opening performance, not a self-funded arena festival.","One independently funded Toronto flagship in 2027."],["The near-term opportunity is to arrange an opening appearance at a third-party Scotiabank Arena show, subject to promoter, venue, talent and filming approvals. It can demonstrate the sponsor marketplace and start the television story without Carnival Careers assuming the full cost of independently producing that concert.","The current first-phase scenario includes one proposed standalone Toronto arena concert, separate from property underwriting. Opening-act opportunities remain a separate artist-development lane. Venue, talent, financing and filming approvals are conditional."],["<small>Proposed stage access</small><b>C$30,000</b><span>Includes proposed C$5,000 deposit</span>","<small>Modeled ticket receipts</small><b>C$1,306,800</b><span>11,880 paid seats at C$110 net</span>"],["<small>Two proposed sponsors</small><b>C$90,000</b><span>2 × C$45,000; unsigned and unpaid</span>","<small>Proposed sponsorship</small><b>C$150,000</b><span>Planning assumption; unsigned and unpaid</span>"],["<small>Sponsor fulfillment allowance</small><b>C$10,000</b><span>Budget assumption</span>","<small>Vendor receipts</small><b>C$80,000</b><span>80 vendors at C$1,000; not contracted</span>"],["<small>Original modeled margin</small><b>C$50,000</b><span>Before pilot filming, agency fees, tax and other costs</span>","<small>Modeled event balance</small><b>−C$431,720</b><span>Against C$1,968,520 event cost</span>"],["The C$50K is conditional arithmetic, not verified profit. A separate C$30K pilot-filming allowance has also been proposed. Full festival production is a different scenario requiring up-to-date supplier quotes; past festival and vendor-revenue totals are not current signed budgets or collected payments.","The single-event model requires additional committed receipts, cost reductions or independently sourced capital before proceeding. It does not fund the property acquisition. Film, music, merchandise and screen revenue are separate commercial activities."],[">November 5</a>",">2027 pilot</a>"],["The original SiriusXM presentation and long-form partner details are retained below for reference. They are not the main explanation of the project.","The original SiriusXM presentation and partner details are retained as historical reference. Superseded assumptions are not part of the current 24-door acquisition model."],["Open original 23-page SiriusXM deck, detailed partner lanes and historical first-money ledger","Open historical 23-page SiriusXM deck, partner lanes and first-money ledger (superseded assumptions)"],["19,800 seats. C$3.1284M gross model.","19,800 seats. Illustrative full-capacity ticket grid."],["C$1.5M working target; detailed ticket table currently models C$1.5642M retained after the refund assumption.","Current pilot: 11,880 paid seats at C$110 net = C$1,306,800. Full-capacity pricing remains illustrative."],["C$3.0M working target, including corporate anchor and premium hospitality inventory.","C$150,000 first-phase planning assumption; premium hospitality remains potential inventory, not contracted receipts."],["C$1.0M working target tied to the filmed city episode and media rights opportunities.","Separate film and media rights opportunities; no uncontracted receipts counted in the current arena model."],["C$300K working target from the wider event, vendor and commerce ecosystem.","C$80,000 vendor planning assumption: 80 vendors at C$1,000 each. Other commerce is separate."]]);
  h=h.replace(/___CC_ARCHIVE_(\d+)___/g,(_,i)=>saved[Number(i)]);
  assert(h.includes("C$4,891,000 / 24 planned homes"),"global card missing");
  assert(h.includes("423 3 Avenue NE · Calgary"),"property table missing");
  assert(!h.includes(tableOld),"old current acquisition table remains");
  return h;
});
update("capital-execution.html",a=>{
  let h=a.replace(/(<aside id="cc-global-lane-note"[^>]*>)[\s\S]*?(<\/aside>)/, "$1<strong>Current first acquisition — Dec 12, 2026:</strong> "+summary+' <a href="/global-property-stack.html">Review the property model and diligence gates</a>.$2');
  h=pairs(h,[["<small>Investor ask</small><strong>C$2,350,000</strong><span>Initial acquisition capital</span>","<small>Private first equity target</small><strong>C$800,000</strong><span>Proposed; no commitment</span>"],["<small>Investor profit target</small><strong>C$1,200,000</strong><span>Targeted investment profit</span>","<small>Acquisition basis</small><strong>C$4,891,000</strong><span>Three proposed acquisitions</span>"],["<small>Total investor repayment target</small><strong>C$3,550,000</strong><span>Including original capital</span>","<small>Total capitalization</small><strong>C$6,041,600</strong><span>Includes allowances and reserve</span>"],["Carnival Careers is acquiring income-producing real estate, developing affordable family ownership opportunities, and buying selected properties for profitable resale.","Carnival Careers plans to acquire and retain income-producing properties and develop affordable family ownership opportunities."],["investors provide the minimum money needed for acquisitions and closings. Banks finance the properties and construction. Rental income services the long-term mortgages. Property resales and refinancings provide additional opportunities to repay investor capital.","separate private equity, housing-specific facilities and rental mortgages finance eligible property uses. Future qualifying household mortgage takeout retires construction liquidity once. No speculative resale proceeds are assumed."],['href="#vittowns">VicTowns','href="#vittowns">Capital timing'],["Acquisition and sale timeline","Acquisition and completion timeline"]]);
  h=sec(h,"properties",s=>{s=tbody(s,model.portfolio.map(x=>'<tr><td>'+x.address+' · '+x.market+' ('+x.plannedHomes+' homes)</td>'+num(cad(x.purchase))+num(cad(x.constructionAllowance||0))+'</tr>').join("")+'<tr class="total"><td>Purchase and construction</td>'+num(cad(model.purchase))+num(cad(model.construction))+'</tr>');return s.replace(/<p><strong>Total property purchases and construction:[\s\S]*?<\/p>/,"<p><strong>Total capitalization: C$6,041,600</strong>, including C$84,600 construction contingency, C$120,000 closing and financing allowance and C$100,000 liquidity reserve.</p>").replace("The properties are financed separately and in stages, allowing rental income and approved construction financing to carry the developments without requiring investors to advance the entire project budget upfront.",cash);});
  h=sec(h,"financing",s=>s.replace(/<p>Our target[\s\S]*?<\/section>/,'<p>Proposed private equity, separately underwritten multifamily lending and an eligible independently governed housing borrower are coordinated, not double counted.</p><p><strong>Proposed sources — none approved.</strong></p><ul><li>Housing-specific facility target C$1,200,000, if eligible</li><li>Private first equity target C$800,000</li><li>Calgary and Edmonton modeled rental mortgages C$2,245,965.43</li><li>Future six-household takeout C$951,057.52</li><li>Further permanent equity C$844,577.05</li></ul><p>Separate accepted-services receivables financing and vendor/equipment funding may support eligible business costs. Neither is assumed as acquisition equity.</p><p>Owning and holding, rather than flipping, remains the governing asset strategy.</p></section>'));
  h=sec(h,"timeline",s=>tbody(s,[["Formation and screening","Eligible entity formation, private first equity and independent housing and rental-lender screening."],["Conditional acquisitions","Obtain signed purchase agreements, rent rolls, appraisals, legal and financing approvals."],["Property closings and construction","Close only financed assets; develop the lawful six-home Alicewood configuration."],["Household qualification","Secure independent mortgageable tenure and lender-approved household qualification."],["After eligible takeout","Retire the construction bridge once; hold the assets and release only distributable profits."]].map(x=>'<tr><td>'+x[0]+'</td>'+num(x[1])+'</tr>').join("")).replace("Closings, relocation and sales depend on lender approvals, legal possession, construction and purchaser financing.","Closings and completion depend on lender approvals, legal possession, construction and household qualification. No dates are committed."));
  h=sec(h,"families",s=>s.replace(/<p><strong>Six families[\s\S]*?<\/section>/,"<p><strong>Six families must receive suitable housing, with a real path to ownership.</strong></p><p>59 Alicewood Court is the intended six-family site: three described existing units and three proposed added dwellings.</p><p>Lawful unit count, four-bedroom family accommodation, independently mortgageable interests and financing must be resolved.</p><p>"+housing+"</p><p>No family is displaced before suitable lawful accommodation is secured.</p><p>Family-occupied homes are excluded from market-rent NOI.</p></section>"));
  h=sec(h,"rental-income",s=>{s=s.replace(/<p>Pembroke[\s\S]*?<div class="table-wrap"/,"<p>Calgary and Edmonton provide the 18 existing income doors. Alicewood is reserved for the six-family pathway.</p><p>Seller-advertised NOI is conditional; current leases and actual expenses are needed.</p><div class=\"table-wrap\"").replace("Annual gross rent","Annual seller NOI").replace("<th class=\"num\">Annual NOI</th>","<th class=\"num\">Stressed NOI</th>");return tbody(s,'<tr><td>Calgary · 10 rentals</td>'+num("C$144,898")+num("C$130,408.20")+'</tr><tr><td>Edmonton · 8 rentals</td>'+num("C$61,580")+num("C$55,422")+'</tr><tr class="total"><td>Total</td>'+num("C$206,478")+num("C$185,830.20")+'</tr>');});
  h=sec(h,"cashflow",s=>tbody(s,amountRows([["Stressed rental NOI","C$185,830.20"],["Rental debt service","−C$139,008.27"],["Replacement reserve","−C$35,420"],["Cash after debt and reserves","C$11,401.93"],["Consolidated housing cash after housing/central costs","−C$103,198.07"]])).replace(/<p>The tenants pay rent[\s\S]*?<\/p>/,"<p>"+screens+"</p>"));
  h=sec(h,"vittowns",s=>s.replace(/<h2>[\s\S]*?<\/h2>/,'<h2><span class="section-index">07</span>Capital timing — acquire and retain</h2>').replace(/<p>VicTowns[\s\S]*?<div class="table-wrap"/,'<p>Before household takeout, the required cash availability is higher than permanent capitalization sources alone.</p><p>Future household mortgage proceeds are not available on day one.</p><p>No asset resale proceeds are assumed.</p><div class="table-wrap"').replaceAll("VicTowns resale","Capital timing").replace(/<p>After resale[\s\S]*?<\/p>/,"<p>The temporary bridge is intended to be repaid once, after legally eligible household mortgages close.</p>").replace(/<tbody>[\s\S]*?<\/tbody>/,"<tbody>"+amountRows([["Further permanent equity","C$844,577.05"],["Temporary pre-takeout liquidity","C$951,057.52"],["Additional pre-takeout cash availability","C$1,795,634.57"]])+"</tbody>"));
  h=sec(h,"arena",s=>s.replace(/<p>The November 5[\s\S]*?<\/section>/,"<p>The single Toronto flagship and television development are separate commercial lanes.</p><ul><li>80 planned marketplace vendors</li><li>C$150,000 prudent uncontracted pilot sponsorship planning allowance</li><li>500 planned retail advertising screens; separate contracted advertiser revenue</li></ul><p>One possible broadcaster-funded episode, music and merchandise are separate upside until contracted. Property financing is not event funding.</p></section>"));
  h=sec(h,"repayment",s=>s.replace(/<p><strong>Our investor objective[\s\S]*?<\/section>/,'<p><strong>Investor participation and repayment are subject to actual distributable proceeds and written terms.</strong></p><div class="table-wrap" role="region" aria-label="Investor objectives" tabindex="0"><table><thead><tr><th>Investor objective</th><th class="num">Status</th></tr></thead><tbody>'+amountRows([["Initial private equity target","C$800,000 proposed"],["Long-range commercial investor profit objective","C$1,200,000 target only"],["Committed profit or principal repayment","Not established"]])+'</tbody></table></div><p>The current rental and conservative arena model does not establish this investor return. No CCIF proceeds or household takeout are pledged a second time.</p><p>Principal recovery would require a documented, lender-permitted capital takeout or other agreed exit backed by actual funds.</p></section>'));
  h=sec(h,"opportunity",s=>s.replace(/<p><strong>Carnival Careers is seeking[\s\S]*?<\/section>/,"<p><strong>"+summary+"</strong></p><p>"+housing+"</p><p>"+cash+"</p><p>"+expansion+"</p><p><strong>The plan is staged, asset-backed and subject to financing and lawful approvals; no property or commercial revenue is guaranteed.</strong></p><p class=\"disclaimer\"><em>All amounts CAD, proposed planning assumptions only; not an investment offer.</em></p></section>"));
  return pairs(h,shared);
});
update("global-property-stack.html",a=>{
  let h=a.replace("Working model · November 17, 2026","Working model · December 12, 2026").replace("Working global cost roll-forward</small><strong>C$11.331M</strong><br><em>42 housing units + 3 commercial","First acquisition basis</small><strong>C$4.891M</strong><br><em>24 planned homes").replace("Conditional 135 Sammon alternative</small><strong>C$10.122M</strong><br><em>44 housing units + 3 commercial if approved","Total identified capitalization</small><strong>C$6.042M</strong><br><em>Construction, contingency, closing and reserve").replace("Acquisition / construction deferred</small><strong>C$1.794M</strong><br><em>Before partner and new transaction costs","Existing rental income doors</small><strong>18</strong><br><em>Plus six intended tenant-owner homes");
  h=h.replace(/<p class="muted">The November 8 global[\s\S]*?<\/p>/,"<p class=\"muted\">"+summary+" "+expansion+"</p>");
  h=h.replace(/<p><strong>London and Tokyo still appear[\s\S]*?<\/article>/,"<p><strong>65-city cultural reach remains.</strong> "+expansion+"</p><p>Future purchases and filming partnerships are separate from the first phase.</p></article>").replace(/<p>Six Toronto tenant-owner households remain[\s\S]*?<\/article>/,"<p>"+housing+"</p><p>Owner-occupied homes are excluded from market-rent NOI.</p></article>");
  h=h.replace("Global property register","First acquisition property register").replace(/<p class="muted">Original entries retain[\s\S]*?<\/p>/,"<p class=\"muted\">Current candidate asking-price basis; no signed acquisition or finance commitment is implied.</p>").replace("Historic net / mo","Status / seller NOI");
  h=tbody(h,model.portfolio.map(x=>'<tr><td>'+x.market+'</td><td>'+x.address+'</td>'+num(x.plannedHomes)+num(cad(x.purchase))+num(x.advertisedNOI?cad(x.advertisedNOI)+" annual advertised NOI":"Six proposed family homes")+'</tr>').join("")+'<tr class="total"><td colspan="2">First acquisition phase</td>'+num("24 planned homes")+num("C$4,891,000")+num("18 income doors")+'</tr>');
  h=h.replace(/<p class="muted">C\$10\.207M[\s\S]*?<\/p>/,"<p class=\"muted\">C$4.891M purchase basis plus C$846,000 construction allowance, C$84,600 contingency, C$120,000 closing allowance and C$100,000 reserve = C$6,041,600.</p>");
  h=sec(h,"welland-underwriting",s=>{s=s.replace(/<h2>[\s\S]*?<\/h2>/,"<h2>Calgary and Edmonton — rental underwriting</h2>").replace(/<p><strong>New income-producing[\s\S]*?<\/p>/,"<p><strong>18 existing income apartments, not yet acquired.</strong> "+cash+"</p>").replace("Current seller schedule","Seller NOI / model input").replace("Potential seller schedule","Stressed / after costs");s=tbody(s,[
["Calgary seller NOI","C$144,898","C$130,408.20","10% NOI adjustment"],
["Edmonton seller NOI","C$61,580","C$55,422","10% NOI adjustment"],
["Combined stressed NOI","C$206,478","C$185,830.20","Requires actual rent roll and expenses"],
["Debt service","C$139,008.27","−C$139,008.27","Conditional loans and terms"],
["Replacement reserve","C$35,420","−C$35,420","Annual model allowance"],
["Cash after debt/reserve","—","C$11,401.93","Does not cover all consolidated costs"]
].map(x=>'<tr><td>'+x[0]+'</td>'+num(x[1])+num(x[2])+'<td>'+x[3]+'</td></tr>').join(""));s=s.replace(/<article class="panel"><h3>Illustrative 65% leverage only[\s\S]*?<\/article>/,"<article class=\"panel\"><h3>Separately underwritten loans</h3><p>Rental debt is subject to approved lender terms, actual NOI, collateral, legal status and appraisal.</p></article>").replace(/<article class="panel"><h3>Conflicting marketing and compliance[\s\S]*?<\/article>/,"<article class=\"panel\"><h3>Commercial support is separate</h3><p>"+screens+"</p></article>").replace(/<p class="warn"><strong>Tenant-owner protection:[\s\S]*?<\/p>/,"<p class=\"warn\"><strong>Tenant-owner protection:</strong> "+housing+"</p>");return s;});
  h=h.replace(/<h2>Sammon: cheaper, but not yet family-ready<\/h2>[\s\S]*?<\/section>/,'<h2>Family housing and future markets</h2><div class="two"><div class="panel"><h3>Alicewood · six intended homes</h3><p>'+housing+'</p></div><div class="panel"><h3>Future independently underwritten acquisitions</h3><p>'+expansion+'</p></div></div><p class="warn"><strong>Critical:</strong> '+cash+'</p></div></section>');
  h=h.replace(/<h2>Do not mix two different Toronto stacks<\/h2>[\s\S]*?<\/section>/,'<h2>One current first acquisition phase</h2><p>Only the three named properties form the current C$4.891M purchase schedule. Historical models are preserved as archives, not active funding sources. Concert, media and future-city costs are separate.</p><div class="linkbar"><a href="/capital-execution.html">Capital and repayment lanes</a><a href="/pembroke-acquisition.html">Historical diligence archive</a><a href="/cc-global-property-current.json">Read current property data</a></div></div></section>');
  h=h.replace(/<h2>What closes the gap<\/h2><ul>[\s\S]*?<\/ul>/,"<h2>What closes the acquisition</h2><ul><li>Seller-supported rent rolls, signed leases, legal units, expenses and appraisals for the two rental assets.</li><li>Independent loan approvals and sufficient permanent and temporary equity.</li><li>Lawful six-home design, permits, costed construction and household mortgage qualification.</li><li>Genuine independent housing governance and permitted use of restricted funds.</li><li>Actual separate contracted commercial income before any cross-company support.</li></ul>").replace("version 2026-11-17","version 2026-12-12");
  return h;
});
update("houses.html",h=>pairs(h,[["Current global property acquisition control · November 8, 2026","Current first acquisition control · December 12, 2026"],["Working roll-forward: <strong>C$10.232M for 38 modeled homes.</strong> Conditional 135 Sammon alternative: <strong>C$9.023M for 40 homes</strong> only if the 4-bedroom housing requirement, vacant possession, NOI and financing are validated. Tokyo and London remain filmed destinations through partnerships; Ghana's unapproved two-unit expansion is paused.",summary],["This is separate from the 109 Pembroke/Tournament/Euclid/VicTowns Toronto development portfolio. Six tenant-owner households and C$800/month target remain, subject to underwriting.",housing+" The house concepts below are retained as design prototypes, not current first-phase acquisition addresses."],["use the income to cover episode costs.","use independently underwritten rental income for property obligations; fund episode costs separately."],...shared]));
update("the-story.html",h=>{
 const cards=[
 ["35 Tournament Drive","59 Alicewood Court","Six intended tenant-owner homes at the Toronto site; three added dwellings require legal design, planning, costed construction and mortgageable tenure."],
 ["CaveMansion / 98 Euclid","CaveMansion / future cities","Retain the house design concept for future independent underwriting; it is not an acquisition cost in the current three-property portfolio."],
 ["109 Pembroke Street","423 3 Avenue NE · Calgary","Ten existing rental apartments, C$2.390M asking-price basis, subject to rent roll, expenses and financing. <a href=\"/global-property-stack.html\">View current property facts and lender diligence.</a>"],
 ["Victoria Park / Vic Towns","10747 104 Street NW · Edmonton","Eight existing rental apartments, C$1.152M asking-price basis, subject to independently underwritten debt service and legal diligence."],
 ["PATH + East Bayfront","Future Carnival markets",expansion]];
 for(const [old,n,copy] of cards){const pattern="<h3>"+old+"</h3>";const i=h.indexOf(pattern);if(i>=0){const j=h.indexOf("</p>",i);h=h.slice(0,i)+"<h3>"+n+"</h3><p>"+copy+h.slice(j);}}
 return pairs(h,shared);
});
update("pembroke-acquisition.html",h=>pairs(h,[["TORONTO INCOME PROPERTY · 15 OCTOBER 2026","HISTORICAL PROPERTY DILIGENCE · 15 OCTOBER 2026 · NOT CURRENT"],["Global property pilot is a separate scenario:","Current property model supersedes this historical candidate:"],["C$10.232M / 38 modeled units, or C$9.023M / 40 conditional on a Sammon-for-Pape substitution. This Pembroke acquisition remains part of the separately underwritten Toronto CC-CAPITAL65 lane; do not cross-add overlapping condominiums or transfer unverified NOI.",summary+" The original candidate and contacts below are preserved for historical reference only."],["Remaining Toronto property stack","Historical property stack (superseded)"],["Proposed replacement for the former Queen Street income-property acquisition.","Historical replacement candidate for the former Queen Street income-property acquisition; neither is in the current first phase."],...shared]));
update("iron-man-house.html",h=>pairs(h,[["The Houses · Toronto prototype · 35 Tournament Drive","The Houses · historical design prototype · 35 Tournament Drive (not a current acquisition)"],...shared]));
for(const n of ["production-universe.html","finance-instruments.html","team-desk.html","sponsorship-horizons.html","cc-agent-commerce.html","business-solution.html"])update(n,h=>pairs(h,shared),false);
for(const n of fs.readdirSync(dist).filter(x=>x.endsWith(".html"))){
 const p=path.join(dist,n);let h=read(n);
 let next=h.replace(/(<meta name="cc-global-property-version" content=")CC-GLOBAL-OPT-2026-11-17(")/g,"$1"+version+"$2");
 if(next!==h)fs.writeFileSync(p,next);
}
fs.writeFileSync(path.join(dist,"cc-global-property-current.json"),JSON.stringify(model,null,2));
for(const n of ["index.html","capital-execution.html","global-property-stack.html"]){
 const h=read(n);
 for(const x of ["4,891,000","24","Alicewood","Calgary","Edmonton"])assert(h.includes(x),n+" missing "+x);
}
console.log(JSON.stringify({event:"CC_24_DOOR_CONTENT_ONLY_PREVIEW",version,changedPages:records,productionPromotion:false}));

// Apply the Project page typography after content generation.
{
 const page=read("index.html");
 const style=`<style id="cc-project-reading-size">
/* Project reading sizes, including panels inserted after page load. */
#page-project{font-size:clamp(1.125rem,1rem + .3vw,1.25rem);overflow-wrap:normal}
#page-project p:not(.project-lead):not(.project-sub):not(.project-hero p),
#page-project li,#page-project .project-form :is(input,select,textarea,button){
 font-size:clamp(1.125rem,1rem + .3vw,1.25rem)!important;line-height:1.6
}
#page-project .project-sub,#page-project .project-hero p{font-size:clamp(1.25rem,1.1rem + .65vw,1.75rem);line-height:1.5}
#page-project :is(small,.project-eyebrow,.project-chip,.project-n,.project-step b,.project-metric span,.project-note,.cc-stewardship-kicker){
 font-size:1rem!important;line-height:1.45;letter-spacing:.055em
}
#page-project :is(.project-step,.project-lane,.project-pro) h3{font-size:1.375rem;line-height:1.25}
#page-project a{font-size:1.125rem;line-height:1.45;white-space:normal;max-width:100%}
#page-project :is(.project-flow,.project-lanes,.project-pros,.project-numbers){grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr))}
#page-project .project-fields>*{min-width:0}
@media(max-width:40rem){
 #page-project .project-drop>summary{padding:18px 14px;gap:9px}
 #page-project .project-inside{padding-inline:14px}
 #page-project .project-wrap{padding-inline:12px}
 #page-project .project-fields{grid-template-columns:minmax(0,1fr)}
}
/* Keep currency tokens intact and allocate full columns for amounts. */
#page-project,#page-project :is(p,li,td,th,strong,b,.project-metric,.project-step,.project-lane,.project-pro),
#cc-capital65-current,#cc-siriusxm-merged .cc-clear-kpis{
 overflow-wrap:normal;word-break:normal;hyphens:none
}
#page-project :is(.project-numbers,.kpi,.cc-whole-grid),
#cc-siriusxm-merged .cc-clear-kpis{
 grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr))!important
}
#cc-siriusxm-merged .cc-clear-kpis b,
#cc-capital65-current table tr>:is(:nth-child(2),:nth-child(3)){
 white-space:nowrap!important;font-variant-numeric:tabular-nums
}
#cc-capital65-current .cc-capital65-table-wrap{max-width:100%;overflow-x:auto}
#cc-capital65-current table{table-layout:auto;min-width:48rem}
#cc-capital65-current table tr>:is(:nth-child(2),:nth-child(3)){
 width:1%;padding-inline:1rem;text-align:right
}
#cc-capital65-current :is(td,th){overflow-wrap:normal!important;word-break:normal!important}
@media(max-width:52rem){
 #cc-capital65-current{padding-inline:clamp(12px,3vw,20px)}
 #cc-capital65-current table,#cc-capital65-current tbody{display:block;min-width:0;width:100%}
 #cc-capital65-current thead{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}
 #cc-capital65-current tr{display:block;padding:12px 0;border-bottom:1px solid #796657}
 #cc-capital65-current table tr>:is(td,th):nth-child(n){display:block;width:100%;box-sizing:border-box;padding:6px 8px;border:0;text-align:left}
 #cc-capital65-current table tr>:first-child{font-weight:800;color:#f2c27e}
 #cc-capital65-current table tbody tr>:is(td,th):is(:nth-child(2),:nth-child(3)){display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 14px}
 #cc-capital65-current tbody tr>:nth-child(2)::before{content:"Purchase"}
 #cc-capital65-current tbody tr>:nth-child(3)::before{content:"Construction"}
 #cc-capital65-current tbody tr>:is(:nth-child(2),:nth-child(3))::before{color:#f2c27e;font-weight:600;font-size:1rem}
}
</style>`;
 assert(page.includes('</head>') && page.includes('id="page-project"'));
 fs.writeFileSync(path.join(dist,'index.html'),page.replace('</head>',style+'\n</head>'));
}
