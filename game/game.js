"use strict";
/* MORPHWORDS — letters fall, and every few seconds each one morphs into a
   different letter. Catch the letter it shows *right now*, build words from
   your rack, and don't let 10 letters splash into the flood. */

const WORDS = new Set(("able acid aged also area army atom aunt auto away baby back bake ball band bank bare bark barn base bath bear beat been beer bell belt bend bent best bird bite blow blue boat body boil bold bolt bone book boot born boss both bowl bulk bull burn bush busy cage cake calm camp card care cart case cash cast cave cell cent chap char chat chef chew chin chip chop city clam clay club clue coal coat code coil coin cold come cone cook cool cope copy cord core corn cost crew crib crop crow cube cure curl cute darn dart dash data date dawn days dead deal dean dear debt deck deed deem deep deer desk dial dice died diet dime dine dirt dish disk dive dock does doll dome done doom door dose dove down drag draw drew drip drop drum dual duck dude dull dust duty each earn ease east easy echo edge edit else emit epic even ever evil exam exit face fact fade fail fair fall fame farm fast fate fear feat feed feel feet fell felt fern file fill film find fine fire firm fish fist five flag flat fled flee flew flex flip flow foam foil fold folk fond food fool foot ford form fort foul four free frog from fuel full fund funk gain gala game gap gasp gate gave gaze gear gem gift girl give glad glam glow glue goal goat goes gold golf gone good grab gram gray grid grin grit grow guard guess guest guide guilt hair half hall hand hang hard harm harp harsh hat hate have hawk head heal heap hear heat heel held hell help herb herd here hero hers hide high hill hint hire hiss history hit hold hole holy home hone honor hook hope horn hose host hour house howl huge hull hunt hurt hush hut icon idea idle inch indeed index ink inn iron island issue item jazz jeans jet jewel job join joke joy judge juice jump june junk just keen keep kept kick kid kill kind king kiss kite knee knew knife knock know label labor lack lady laid lake lamb lamp land lane large last late laugh launch lawn lazy lead leaf leak lean leap learn lease least leather leave ledge left legal lemon lend lens less lesson let level liar liberty library license lick lid life lift light like limb lime limit line link lion lip list little live load loaf loan lock lodge log lonely long look loop loose lord lose loss lost lot loud love low luck lump lunch lung lure lush lust machine mad magic maid mail main major make male mall many map march mark mask mass master match mate math matter may meal mean meant measure meat medal media meet melt member memory men mental mention menu mere merit mess metal meter method middle might mild mile milk mill mind mine minor mint minus mirror miss mist mix mode model modern modest mom moment money month mood moon moose moral more morning most mother motion motor mount mouse mouth move movie much mud multiple muscle museum music must mutual nail name narrow nation native nature near neat neck need needle negative neighbor neither nerve nest net never new news next nice night nine noble nod noise none noon norm north nose note nothing notice notion novel now number nurse nut oak object obtain obvious occur ocean odd off offer office often oil old once one onion only open opera opinion oppose option orbit order organ origin other ought our out outcome outer output oven over owe own owner pace pack page pain pair palace pale palm pan panel panic paper parade parent park part party pass past path patience pattern pause pay peace peak peanut pear pen pencil people pepper per perfect perform perhaps period permanent permit person pest pet phase phone photo piano pick picture piece pig pile pilot pin pink pipe pitch place plain plan plane planet plant plastic plate play plaza plea please pledge plenty plot plus pocket poem poet point pole police policy polish poll pond pool poor pop popular pore port pose position positive possess post pot potato potential pound pour powder power praise pray precise predict prefer prepare present press pressure pretty prevent price pride priest prime prince print prior prison private prize probe problem proceed process produce product profit program progress project promise prompt proof proper prose prospect protect proud prove provide public pull pulp pulse pump pupil pure purple purpose purse push put puzzle qualify quality quarter queen question quick quiet quit quite quote race rack radio rail rain raise rally ram ran range rank rapid rare rate rather ratio raw reach react read ready real realm rear reason rebel recall receive recent recipe record red refer reflect reform refuse regard region register regret regular reject relate relax release relief rely remain remark remedy remember remind remote remove rent repair repeat replace reply report represent republic request require rescue research reserve resident resist resort resource respect respond rest result resume retain retire return reveal revenue review reward rice rich rid ride rifle right rigid ring riot rise risk rival river road roar roast robe rock rocket role roll roof rookie room root rope rose rough round route row royal rub rude rug rule run rural rush rust sacred sad safe saga said sail saint salad sale salt same sample sand save say scale scan scare scene scheme school science scope score scout scrap screen screw script sea seal search season seat second secret section security seed seek seem segment seize select self sell send sense sentence separate sequence series serve session set settle seven several severe shade shake shall shame shape share sharp she sheep sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower shut shy sick side sigh sight sign silence silk silly silver similar simple since sing single sink sir sister sit site six size ski skill skin skirt sky slam sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snap snow so soap soccer social sock soda sofa soft soil solar sold sole solid solve some son song soon sophisticated sort soul sound soup source south space spare spark speak special speed spell spend sphere spill spin spirit split spoke sponsor spoon sport spot spread spring square squeeze stable stadium staff stage stair stake stand star start state station status stay steady steal steam steel steep steer stem step stick still stir stock stone stood stop store storm story stove straight strain strange strap stream street stress stretch strict strike string strip stroke strong structure struggle student studio study stuff style subject submit substance subtle suburb succeed such sudden suffer sugar suggest suit sum summer sun super supply support suppose supreme sure surface surge surprise surround survey survive suspect sustain swap swear sweat sweep sweet swell swept swim swing switch symbol symptom system table tackle tail take tale talent talk tall tank tape target task taste tax tea teach team tear technical teen tell temper temple ten tend tennis tense tent term test text than thank that the their theme then theory therapy there these they thick thief thin thing think third this those though thought thousand threat three throat through throw thumb thus ticket tide tie tight tile till time tin tiny tip tire title to toast today toe together toilet told tomato tomorrow ton tone tongue tonight too tool tooth top topic toss total touch tough tour toward towel tower town toy trace track trade trail train transfer trap trash travel tray treat tree trend trial tribe trick trigger trim trip troop trouble truck true truly trunk trust truth try tube tune tunnel turn twelve twenty twice twin two type typical ugly ultimate unable uncle under undo union unique unit united universe unknown unless until unusual up upon upper upset urban urge us use used useful user usual vacation valid valley value van various vary vast vegetable vehicle vendor venture verbal verdict version very vessel veteran via victim video view village vintage violate virtual virus visible vision visit visual vital vivid vocal voice volume vote voyage wage wait wake walk wall wander want war warm warn wash waste watch water wave way we weak wealth weapon wear weather web wedding week weep weigh weird welcome well went were west wet what wheel when where which while whip whisper white who whole whose why wide wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with within without witness wolf woman wonder wood wool word work world worry worth would wound wrap wrist write wrong yard year yell yellow yes yet yield you young your youth zone zoo " +
"act add age ago aid aim air ale all ally almost alone along also alter always amend among amount amuse analysis ancient and anger angle angry animal ankle announce annual another answer any apart apology apparent apple apply appoint approach appropriate april archive argue arise arm arrange arrest arrive arrow art article artist artistic ash aside ask asleep aspect assess asset assign assist associate assume assure athlete atmosphere attach attack attempt attend attitude attract audience august author authority autumn available average avoid awake award aware awful awkward axis bacon badge bag baggage bake balance balcony ball ban banana band bank bar barely bargain barn barrel base basic basket bath battle bay beach beam bean bear beard beast beat beauty become bed bee beef beer before beg begin behave behind being belief bell belong below belt bench benefit beside best bet better between beyond bible bid big bill biology bird birth bit bite bitter black blade blame blank blanket blast bleed bless blind block blood blow blue board boat body boil bold bolt bomb bond bone bonus book boost boot border born borrow boss bother bottle bottom bounce bound bowl box boy brain branch brave bread break breath breeze brick bridge brief bright bring broad broke broken bronze brook brother brow brown brush bubble bucket budget build bullet bunch burden burn burst bury bus bush business busy but butter button buy buyer by cable cage cake calculate calendar call calm camera camp campaign campus can cancel cancer candidate candle cap capable capital captain capture car carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause cease cedar celebrate cell cent central centre century ceremony certain chain chair chairman challenge champion chance change channel chapter charge charity chart chase cheap check cheese chemical chest chicken chief child chip chocolate choice choose church cigarette circle circumstance cite citizen civil claim class classic classroom clean clear clerk clever click client climate climb clinic clock close clothes cloud club coach coal coast coat code coffee cognitive coil cold collapse colleague collect college colour combination combine come comedy comfort comfortable command comment commercial commission commit committee common communicate community company compare competition complain complete complex component compose compound comprehensive computer concentrate concept concern concert conclude condition conduct conference confidence confirm conflict confuse congress connect conscious consensus consent conservative consider consist constant construct consult contact contain contemporary content contest context continue contract contrast contribute control convenience conversation convert cook cool cope copy core correct cost could council count county couple course court cousin cover coverage crack craft crash crazy cream create creature credit crew crime crisis criteria critic criticism crop cross crowd crucial cruel cruise crush cry cultural culture cup cure curious current currently curtain curve custom customer cut cycle dad daily damage dance danger dark date daughter day dead deal dealer dear death debate debt decade decide decision declare decline deep defeat defend defendant define definitely degree delay deliver democracy democratic demonstrate dense deny department depend deposit depression depth deputy derive describe desert deserve design desire desk despite destroy detail detect determine develop device devil diagram dialogue die diet differ difference different difficult dig digital dimension dinner direct direction director dirt dirty disability disagree disappear disaster discipline discourse discover discuss disease dish dismiss display distance distinct distribute district divide doctor document does dog dollar domestic dominant door double doubt down downtown dozen draft drag dramatic draw dream dress drift drink drive drop dry due dull during dust duty dynamic each eager ear early earn earth ease easily east eastern easy eat economic economics economy edge edition editor educate education effective efficient effort egg eight either elder elect election element elephant else elsewhere email embrace emerge emotion emphasis employ empty enable encounter end enemy energy enforcement engage engine english enhance enjoy enormous enough ensure enter enterprise entertainment entire entrance entry environment episode equal equipment era error escape especially essay essential establish estate estimate ethics ethnic european evaluate even evening event eventually every evidence evil exact examination example exceed excellent except exchange excite excuse executive exercise exhibit exist exit expect expense experience experiment expert explain explosion expose express extend extension external extra eye fabric face facility fact factor factory faculty fade fail failure fair fairly faith fall false familiar famous fan fancy fantastic far farm farmer fashion fat fate father fault favorite fear feather feature february federal fee feed feeling fellow female fence festival few fewer field fierce fifth fight figure file fill film final finance financial find fine finger finish fire firm first fish fishing fit fitness fix flag flame flash flat flavor flee flesh flight float floor flow flu fluid flush fly focus fold folk follow food foot for force foreign forest forget form formal format former forth fortune forward found foundation four fraction frame framework free freedom freeze frequent fresh friend friendly frog from front frost fruit fuel full fully fun function fund fundamental funny fur furniture furthermore future gain galaxy gallery game gap garage garden gas gate gather gay gear gender gene general generate generation generous genius genre gentleman gently genuine gesture get ghost giant gift gifted girl girlfriend give given glad glance glass global glove go goal god gold golden golf good government governor grab grade gradually grain grand grant grass grave gray great greatest green greeting grid grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilty gun guy habit habitat hair half hall hand hang happen happy hard hardly hat hate have he head health healthy hear hearing heart heat heaven heavily heavy heel height helicopter hell hello helmet help helpful hence her herb here hero herself hey hi hidden high highlight highly highway hill himself hint hire his historian historic history hit hold hole holy home honest honor hope horizon horn horrible horse hospital host hotel hour house household however huge human humor hunt hurry hurt husband hut hypothesis ice icon idea ideal identification identify identity ie ignore ill illegal illustration image imagination imagine immediate immigrant impact implement implication impose impress improve incentive incident include income increase indeed independent index indicate individual industrial industry infant infection inflation influence inform ingredient initial initially injure inner innocent inquiry insect inside insight insist inspire install instance instead institution instruction instrument insurance intellectual intelligence intend intense intention interaction interest internal international internet interpret interrupt interview into introduce invent invest investigate investment invite involve iron island issue it item its itself jacket jet job join joint joke journal journey joy judge juice jump junior jury just justice keep key kick kid kill kind king kingdom kiss kitchen knee knife knock know lab label labor lack ladder lady lake lamp land landscape lane language lap large largely last late later latin laugh launch law lawn lawsuit layer lazy lead leader leadership leading leaf league lean learn least leather leave lecture left leg legal legend legislation lemon lend length lens less lesson let let letter level liability liberal library licence license lie life lifestyle lifetime lift light like likely limit limitation limited line link lion lip liquid list listen literally literature little live load loan local locate lock log long look loose lose loss lot lots loud love lover low lower luck lucky luggage lunch lung machine mad magazine magic mail main maintain major majority make male mall man manage management manner manufacturer many map margin mark market marriage married marry mask mass master match mate material math matter may maybe meal mean meanwhile measure meat mechanism media medical medicine medium meet meeting melody melt member memory mental mention menu mere merely mess message metal meter method mexican middle might migration mild military milk mill mind mine mineral minimum minor minority minute miracle mirror miss mission mistake mix mixed mode model moderate modern modes modify mom moment money monitor month mood moon moral more moreover morning mosque most mostly mother motion motivation motor mount mouse mouth move movie much multiple murder muscle museum music musical musician must mutual my myself mystery myth naked name narrative narrow nation native natural nature near nearby nearly neck need negative negotiate negotiation neither nerve nervous net network never nevertheless new newly news newspaper next nice night nine no nobody nod noise nomination none nonetheless nor normal normally north northern nose not note nothing notice notion novel now nuclear number numerous nurse object objective obligation observation observe obtain obvious obviously occasion occupation occur ocean odd of off offense offensive offer officer official often oh oil ok old olympic on once one ongoing onion online only onto open operate opinion opponent opportunity oppose opposite option or orange order ordinary organ organic organization organize origin other others otherwise ought our ourselves out outcome outer outlet outline output outside oven over overall overcome owe own owner pace pack package page pain paint pair palace pale panel panic pant paper parent park parking part participant participate particular particularly partly partner party pass passage passenger passion past patch path patient pattern pause pay payment pc peace peak peanut peer pen penalty pension people pepper per percent percentage perception perfect performance perhaps period permanent permission permit person personal personality perspective persuade pet phase phenomenon philosophy phone photo photograph phrase physical physician piano pick picture pie piece pig pile pilot pine pink pipe pitch place plan plane planet planning plant plastic plate platform play please pleasure plenty plot plus pocket poem poet poetry point pole police policy political politician politics poll pollution pop popular population port pose position positive possess possibility possible post pot potato potential potentially pound pour poverty powder power practical praise pray prayer precisely predict preference pregnancy pregnant premise preparation prepare prescription presence present president press pressure pretend prevent previous previously price pride priest primarily primary prime minister prince principle print prior priority prison private probably problem procedure proceed process produce profession professional professor profile profit program progress project promote prompt proof proper property proposal proposed prospect protect protest proud prove provide psychology public publication publish publisher pull punishment pupil purchase pure purpose pursue push put qualify quality quarter quickly quiet quit quite quote race racial radio rail rain raise range rank rapid rare rate rather rating ratio raw reach react reaction read reader reading ready real reality realize really realm rear reason reasonable rebel recall receive recent recently recession recipe recognition recognize recommend record recover red reduce refer reflect reform refrigerator refuse regard region register regular regulate reinforcement reject relate relation relationship relax release relevant relief rely remain remember remind remove rent repair repeat replace reply reporter represent republic request require rescue research resemble reservation resident resist resolve resort resource respect respond respondent response responsibility rest result resume retain retire return reveal revenue reverse review reward rhetoric rice rich rid right ring riot rise risk rival river road rock role roll romantic roof room root rope rough roughly round route routine row rub rude rule rumor run running rural rush sad safe sail salad salary sale salt same sample sanction sand satisfy sauce save saving say scale scan scenario scene schedule scheme scholar school science scientific scientist scope score scratch screen script search season seat second secret secretary section sector secure security see seed seek seem segment seize select self sell senator send senior sense sensitive sentence separate sequence serious seriously serve service session set setting settle settlement seven several severe sex sexual shade shake shall shame shape share she sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop short shot should shoulder shout show shower shut shy sick side sigh sight sign signal significance significant similar simply sin since sing singer single sink sir sister sit site situation six size ski skill skin skirt sky slave sleep slice slide slight slightly slip slope slow small smart smell smile smoke smooth snake snap snow so society sock sodium soft software soil solar sold soldier solid solution solve some somebody somehow someone something sometimes son song soon sophisticated sorry sort sought soul sound soup source south southern space spare speak speaker special species specific speech speed spend sphere spin spirit spiritual split spokesman sponsor spoon sport spot spread spring square squeeze stability stable staff stage stair stand standard star stare start state statement station status stay steady steal steel step stick still stir stock stomach stone stop store storm story straight strange strategic strategy stream street strength stress stretch strike string strip stroke strong structure struggle student studio study stuff stupid style subject submit subsequent substance success such sudden suddenly suffer sufficient sugar suggest suicide suit summer summit super supply support suppose supreme sure surely surface surgery surprise surprised surprising surround survey survive survivor suspect sustain swear sweat sweep sweet swim swing switch symbol symptom system table tablespoon tactic tail take tale talent talk tall tank tap tape target task taste tax taxpayer tea teach teacher team tear technical technique technology teen telephone telescope temperature temporary ten tend tendency tennis tension tent term terms terrible territory test text than thank thanks that the theater their theme themselves then theoretical theory therapy therefore these they thick thin thing think third thirty this thorough those though thought thousand threat three throat through throughout throw thus thursday ticket tide tie tight till time tin tiny tip tired title tobacco today toe together tomato tomorrow ton tone tongue tonight too tool tooth top topic toss total touch tough tour tourist toward tower town toxic toy trace track trade tradition traditional traffic trail train transfer transform transition translate transmit transport travel treat treaty tree trend trial tribe trick trigger trip troop trouble truck true truly trust truth try tablespoon tube tumor tune tunnel turkey turn tv twelve twenty twin two type typical ultimately unable uncertain uncle under undergo undermine understand unfortunately uniform union unique unit united universe university unknown unless unlikely until unusual up upon upper upset urban urge us use used useful user usual utility vacation valley valuable value variable variation variety various vary vast vegetable vehicle vendor venture version versus very vessel veteran via victim victory video view viewer village violate violence violent virtually virus visible vision visit visitor visual vital voice volume volunteer vote voter vs wage wait wake walk wall wander want war warm warn wash waste watch water wave way we wealth wealthy weapon wear weather weave web website wedding week weekend weekly weigh weight weird welfare well west western wet what whatever wheat wheel when whenever where whereas whether which while whisper white who whole whom whose why wide widespread wife wild will willing win wind window wine wing winner winter wipe wire wisdom wise wish with withdraw within without witness woman wonder wonderful wood word work worker working works world worldwide worry worth would wound wrap wrist write writer writing wrong yard yeah year yell yellow yes yesterday yet yield you young your yours yourself youth zone").split(/\s+/));

const VALUES = { a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10 };
const SPAWN_BAG = "eeeeeeeeeeeeaaaaaaaaaiiiiiiiiioooooooonnnnnnrrrrrrttttttllllssssuuuuddddgggbbccmmppffhhvvwwyykjxqz";
const VOWELS = "aeiou";
const LANES = 6;
const RACK_MAX = 8;
const FLOOD_MAX = 10;

const field = document.getElementById("field");
const rackEl = document.getElementById("rack");
const slotEl = document.getElementById("slot");
const scoreEl = document.getElementById("score");
const comboEl = document.getElementById("combo");
const wordsEl = document.getElementById("words");
const levelEl = document.getElementById("level");
const splashFill = document.getElementById("splash-fill");
const splashCount = document.getElementById("splash-count");
const waterline = document.getElementById("waterline");
const messageEl = document.getElementById("message");

let tiles = [];       // falling tiles
let rack = [];        // caught letters (strings)
let slot = [];        // indices into rack chosen for the word, in order
let score = 0, wordsFound = 0, splashes = 0, level = 1, best = 0;
let combo = 0, lastWordAt = 0;
let running = false, lastTime = 0, spawnTimer = 0, rafId = null;

function spawnLetter() {
  let ch;
  if (Math.random() < 0.38) ch = VOWELS[Math.floor(Math.random() * VOWELS.length)];
  else ch = SPAWN_BAG[Math.floor(Math.random() * SPAWN_BAG.length)];
  return ch.toUpperCase();
}

function spawnTile() {
  const lane = Math.floor(Math.random() * LANES);
  const el = document.createElement("div");
  el.className = "tile";
  el.innerHTML = `<span class="ch"></span><span class="pts"></span><div class="morphbar"></div>`;
  field.appendChild(el);
  const tile = {
    el,
    chEl: el.querySelector(".ch"),
    ptsEl: el.querySelector(".pts"),
    barEl: el.querySelector(".morphbar"),
    wild: Math.random() < 0.08,
    letter: spawnLetter(),
    x: (lane + 0.5) * (100 / LANES),
    y: -64,
    speed: 52 + level * 9 + Math.random() * 22,
    morphEvery: Math.max(1.15, 2.1 - level * 0.09),
    morphIn: 0,
  };
  tile.morphIn = tile.morphEvery;
  paintTile(tile);
  el.addEventListener("pointerdown", (e) => { e.preventDefault(); catchTile(tile); });
  tiles.push(tile);
}

function paintTile(tile) {
  tile.el.classList.toggle("wild", tile.wild);
  tile.chEl.textContent = tile.letter;
  tile.ptsEl.textContent = tile.wild ? "★" : VALUES[tile.letter.toLowerCase()];
  tile.el.style.left = tile.x + "%";
  tile.el.style.top = tile.y + "px";
  tile.barEl.style.transform = `scaleX(${Math.max(0, tile.morphIn / tile.morphEvery)})`;
}

function morphTile(tile) {
  let next = tile.letter;
  while (next === tile.letter) next = spawnLetter();
  tile.letter = next;
  tile.morphIn = tile.morphEvery;
  tile.el.classList.remove("flip");
  void tile.el.offsetWidth;
  tile.el.classList.add("flip");
  paintTile(tile);
}

function removeTile(tile) {
  tile.el.remove();
  tiles = tiles.filter((t) => t !== tile);
}

function catchTile(tile) {
  if (!running) return;
  if (rack.length >= RACK_MAX) {
    showMessage("Rack is full! Score a word or you'll splash…", "bad");
    return;
  }
  rack.push(tile.wild ? "*" : tile.letter);
  const fx = tile.el.offsetLeft, fy = tile.el.offsetTop;
  removeTile(tile);
  floater(fx, fy, tile.wild ? "★ WILD!" : tile.letter + " +" + VALUES[tile.letter.toLowerCase()]);
  renderDock();
}

function floater(x, y, text) {
  const f = document.createElement("div");
  f.className = "floater";
  f.textContent = text;
  f.style.left = x + "px";
  f.style.top = y + "px";
  field.appendChild(f);
  setTimeout(() => f.remove(), 1000);
}

function renderDock() {
  rackEl.innerHTML = "";
  rack.forEach((ch, i) => {
    if (slot.includes(i)) return;
    const c = document.createElement("div");
    c.className = "chip" + (ch === "*" ? " wild" : "");
    c.innerHTML = ch === "*" ? `✦<span class="pts">★</span>` : `${ch}<span class="pts">${VALUES[ch.toLowerCase()]}</span>`;
    c.title = ch === "*" ? "Wild! Click to add — it becomes any letter" : "Click to add to your word";
    c.addEventListener("click", () => { slot.push(i); renderDock(); });
    rackEl.appendChild(c);
  });
  slotEl.innerHTML = "";
  if (slot.length === 0) {
    slotEl.innerHTML = '<span class="placeholder">Caught letters land in your rack below — build a word here…</span>';
  }
  slot.forEach((rackIdx, pos) => {
    const ch = rack[rackIdx];
    const c = document.createElement("div");
    c.className = "chip in-slot" + (ch === "*" ? " wild" : "");
    c.innerHTML = ch === "*" ? `✦<span class="pts">★</span>` : `${ch}<span class="pts">${VALUES[ch.toLowerCase()]}</span>`;
    c.title = "Click to put back";
    c.addEventListener("click", () => { slot.splice(pos, 1); renderDock(); });
    slotEl.appendChild(c);
  });
}

function currentWord() {
  return slot.map((i) => rack[i]).join("").toLowerCase();
}

/* Resolve the slot into a real dictionary word, treating "*" tiles as wild. */
function matchWord(pattern) {
  if (!pattern.includes("*")) return WORDS.has(pattern) ? pattern : null;
  for (const w of WORDS) {
    if (w.length !== pattern.length) continue;
    let ok = true;
    for (let i = 0; i < w.length; i++) {
      if (pattern[i] !== "*" && pattern[i] !== w[i]) { ok = false; break; }
    }
    if (ok) return w;
  }
  return null;
}

function comboMultiplier() {
  return Math.min(2, 1 + 0.25 * Math.max(0, combo - 1));
}

function submitWord() {
  if (!running) return;
  const pattern = currentWord();
  if (pattern.length < 3) { showMessage("Words need at least 3 letters.", "bad"); return; }
  const w = matchWord(pattern);
  if (!w) {
    showMessage(`“${pattern.toUpperCase()}” isn't in the dictionary — try again!`, "bad");
    slotEl.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(0)" }],
      { duration: 220 }
    );
    return;
  }
  const now = performance.now();
  combo = now - lastWordAt <= 6000 ? combo + 1 : 1;
  lastWordAt = now;
  const base = [...pattern].reduce((s, ch) => s + (ch === "*" ? 0 : VALUES[ch]), 0);
  const pts = Math.round(base * (1 + 0.5 * (pattern.length - 3)) * comboMultiplier());
  score += pts;
  wordsFound += 1;
  const used = [...slot].sort((a, b) => b - a);
  used.forEach((i) => rack.splice(i, 1));
  slot = [];
  level = 1 + Math.floor(score / 150);
  showMessage(`✔ ${w.toUpperCase()} — ${base} letter points, length bonus, combo ×${comboMultiplier()} = +${pts}!`, "good");
  updateHud();
  renderDock();
}

function splash(tile) {
  removeTile(tile);
  splashes += 1;
  updateHud();
  if (splashes >= FLOOD_MAX) gameOver();
  else showMessage(`💧 Splash! The flood is at ${splashes}/${FLOOD_MAX}.`, splashes >= 7 ? "bad" : "");
}

function updateHud() {
  scoreEl.textContent = score;
  comboEl.textContent = "×" + comboMultiplier();
  wordsEl.textContent = wordsFound;
  levelEl.textContent = level;
  splashFill.style.width = (splashes / FLOOD_MAX) * 100 + "%";
  splashCount.textContent = `${splashes}/${FLOOD_MAX}`;
  waterline.style.height = (splashes / FLOOD_MAX) * 100 + "%";
}

function showMessage(text, kind) {
  messageEl.textContent = text;
  messageEl.className = kind || "";
}

function loop(ts) {
  if (!running) return;
  const dt = Math.min(0.05, (ts - lastTime) / 1000 || 0);
  lastTime = ts;
  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    spawnTile();
    spawnTimer = Math.max(0.55, 1.25 - level * 0.07) * (0.75 + Math.random() * 0.5);
  }
  const fieldH = field.clientHeight;
  for (const tile of [...tiles]) {
    tile.y += tile.speed * dt;
    tile.morphIn -= dt;
    if (tile.morphIn <= 0) morphTile(tile);
    paintTile(tile);
    if (tile.y > fieldH - 58) splash(tile);
  }
  rafId = requestAnimationFrame(loop);
}

function startGame() {
  tiles.forEach((t) => t.el.remove());
  tiles = []; rack = []; slot = [];
  score = 0; wordsFound = 0; splashes = 0; level = 1;
  combo = 0; lastWordAt = 0;
  spawnTimer = 0.3; lastTime = 0;
  running = true;
  document.getElementById("start-overlay").classList.add("hidden");
  document.getElementById("over-overlay").classList.add("hidden");
  showMessage("Catch letters before they change their minds!", "");
  updateHud();
  renderDock();
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(loop);
}

function gameOver() {
  running = false;
  cancelAnimationFrame(rafId);
  best = Math.max(best, score);
  document.getElementById("final-stats").innerHTML =
    `Final score: <b>${score}</b><br>Words spelled: <b>${wordsFound}</b> · Level reached: <b>${level}</b><br>Best score this visit: <b>${best}</b>`;
  document.getElementById("over-overlay").classList.remove("hidden");
}

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("again-btn").addEventListener("click", startGame);
document.getElementById("submit-btn").addEventListener("click", submitWord);
document.getElementById("clear-btn").addEventListener("click", () => { slot = []; renderDock(); });

document.addEventListener("keydown", (e) => {
  if (!running) {
    if (e.key.toLowerCase() === "r" && !document.getElementById("over-overlay").classList.contains("hidden")) startGame();
    return;
  }
  if (e.key === "Enter") { submitWord(); return; }
  if (e.key === "Escape") { slot = []; renderDock(); return; }
  if (e.key === "Backspace") { e.preventDefault(); slot.pop(); renderDock(); return; }
  if (/^[a-zA-Z]$/.test(e.key)) {
    const want = e.key.toUpperCase();
    // 1) catch the lowest falling tile currently showing this letter
    const falling = tiles.filter((t) => t.letter === want).sort((a, b) => b.y - a.y)[0];
    if (falling) { catchTile(falling); return; }
    // 2) otherwise, if we own the letter in the rack, move it into the slot
    //    (a wild tile stands in when we don't own the exact letter)
    let idx = rack.findIndex((ch, i) => ch === want && !slot.includes(i));
    if (idx < 0) idx = rack.findIndex((ch, i) => ch === "*" && !slot.includes(i));
    if (idx >= 0) { slot.push(idx); renderDock(); }
  }
});

renderDock();
updateHud();
