// Static dashboard markup, ported from the original HTML page.
export const MARKUP = String.raw`
<div class="wrap">
  <header class="top">
    <div class="brand"><div class="reactor"></div><div><b>Physique command center</b><span id="plabel"></span></div></div>
    <div class="sync">
      <span class="dot" id="syncDot"></span><span id="syncTxt">Loading snapshot…</span>
      <div class="seg" role="group" aria-label="Units"><button id="uIn" aria-pressed="true">in / lb</button><button id="uCm" aria-pressed="false">cm / kg</button></div>
      <button class="btn" id="refresh">Sync Notion</button>
      <form method="post" action="/api/logout" style="display:inline"><button class="btn" type="submit">Log out</button></form>
    </div>
  </header>
</div>

<section class="wrap">
  <div class="hero">
    <div class="lcol">
      <div class="panel bodywrap"><svg id="body" viewBox="0 0 520 600" role="img" aria-label="Body map colored by tier for each measured body part"></svg></div>
      <div class="panel next"><div><span class="sub">Next check-in</span><br><b id="nextCi">—</b></div><div class="sub" id="nextWhat"></div><div class="due" id="due" aria-live="polite"></div></div>
    </div>
    <div class="hud">
      <div class="panel lvl"><svg class="ring" id="ring" viewBox="0 0 120 120"></svg><div><h3 id="lvlName">—</h3><p id="lvlTxt">Overall build level: the average tier across every measurement you've logged.</p></div></div>
      <div class="kpis" id="kpis"></div>
      <div class="panel" id="detail" style="padding:18px"></div>
    </div>
  </div>
  <div class="panel histp" id="histp"></div>
</section>

<section class="wrap" id="metrics">
  <h2>Every measurement, by tier</h2>
  <p class="sub">Colored bar = the five-tier ladder from Avg man to Guts / peak. The white marker is your latest logged value. Click a card to open it above.</p>
  <div class="filters" id="filters">
    <div id="fchips" style="display:flex;flex-wrap:wrap;gap:8px"></div>
    <span class="sp"></span>
    <input id="q" type="search" placeholder="Search" aria-label="Search measurements">
    <select id="sort" aria-label="Sort"><option value="weak">Weakest first</option><option value="strong">Strongest first</option><option value="pct">Percentile</option><option value="move">Biggest change</option><option value="name">Name</option></select>
  </div>
  <div class="grid" id="grid"></div>
</section>

<section class="wrap" id="progress">
  <h2>Progress over time</h2>
  <p class="sub">How each measurement has moved between check-ins. Green means it moved the right way for your goal (smaller for waist, body fat and the neck/arm/calf spread). Click a row to open its full history chart above.</p>
  <div class="filters"><div id="pchips" style="display:flex;flex-wrap:wrap;gap:8px"></div><span class="sp"></span><select id="psort" aria-label="Sort progress"><option value="gain">Most improved first</option><option value="loss">Least improved first</option><option value="grp">By body region</option><option value="name">Name</option></select></div>
  <p class="sub" id="psum" aria-live="polite"></p>
  <div class="panel" style="padding:14px;margin-top:12px"><h3 style="margin:0 0 6px;font-size:16px">Tier level over time</h3><svg id="lvlHist" role="img" aria-label="Tier level over time, overall and by body region"></svg><div class="lg" id="lvlLg"></div></div>
  <div class="panel" style="margin-top:14px;overflow-x:auto"><table class="ptab"><thead><tr><th>Measurement</th><th>Start</th><th>Now</th><th>Change</th><th>Per month</th><th>Tier</th><th class="hide-sm">Trend</th></tr></thead><tbody id="ptab"></tbody></table></div>
</section>

<section class="wrap" id="appeal">
  <h2>Attraction lens</h2>
  <p class="sub">A second ladder, shown in pink on every bar and chart, for the traits that body-rating studies link to how attractive women find a man's physique. Below the <b style="color:#ff4fa3">invisible line</b> a trait doesn't stand out; past it, it starts to get noticed. These thresholds are estimates for a <span class="pht">6'</span> man. Face, height, grooming and confidence matter at least as much. Edit them in the Scorecard (Invisible Line, Attractive At, Head-Turner At).</p>
  <p class="sub" id="asum" style="margin-top:6px"></p>
  <div class="panel" style="margin-top:12px;overflow-x:auto"><table class="ptab atab"><thead><tr><th>Trait</th><th>You</th><th>Invisible line</th><th>Attractive</th><th>Head-turner</th><th>Status</th><th>Next</th></tr></thead><tbody id="atab"></tbody></table></div>
</section>

<section class="wrap" id="potential">
  <h2>FFMI &amp; natural potential</h2>
  <p class="sub">Fat-free mass index tracks muscle independent of fat: lean mass ÷ height², adjusted to a 5'11" reference. It's only as accurate as the body-fat number behind it, so it gets sharper once you log calipers. Wrist and ankle size set how much muscle your frame can carry.</p>
  <div class="arch" style="margin-top:14px">
    <div class="panel" style="padding:14px"><h3 style="margin:0 0 10px;font-size:16px">FFMI progress</h3><div class="nstats" id="fstats"></div><div class="tlbar" id="tl-ffmiChart" data-id="ffmiChart"></div><svg id="ffmiChart" class="tl" role="img" aria-label="FFMI over time with reference lines"></svg></div>
    <div class="panel" style="padding:14px"><h3 style="margin:0 0 10px;font-size:16px">Frame constants</h3><div class="nstats" id="ffacts" style="grid-template-columns:repeat(2,minmax(0,1fr))"></div>
      <div style="overflow-x:auto"><table class="ptab"><thead><tr><th>Body part</th><th>You</th><th>Grecian ideal</th><th>Natural max</th><th>Of max</th></tr></thead><tbody id="ftab"></tbody></table></div>
      <p class="sub" style="font-size:12px;margin-top:8px">Grecian ideal: arm and neck 2.5× wrist, calf 1.92× ankle (Steve Reeves); chest 6.5× wrist, with waist, hips, thigh and forearm as fixed shares of that chest (John McCallum). Natural max: Casey Butt's formulas from height, wrist and ankle, for a lean, near-peak drug-free lifter. Treat both as rough ceilings, not promises.</p>
    </div>
  </div>
</section>

<section class="wrap" id="builds">
  <h2>How close you are to each build</h2>
  <p class="sub">Each bar shows how much of a build you've reached. A measurement where you match or beat the build counts as 100%. A shortfall is measured in standard deviations (how much men normally vary in that measurement), so being 1" short on the neck counts for more than being 1" short on the chest. For waist and body fat, smaller counts as better. Edit or add builds in the Benchmark Builds table in Notion.</p>
  <p class="sub" id="bnear" style="margin-top:6px"></p>
  <div class="arch" style="margin-top:14px">
    <div class="panel blist" id="blist"></div>
    <div class="panel radarp">
      <div class="lg"><span><i style="background:var(--cy)"></i>You</span><span><i style="background:var(--hot)"></i><span id="rName">Build</span></span></div>
      <svg id="radar" role="img" aria-label="Radar chart comparing you with the selected build"></svg>
      <div style="overflow-x:auto"><table class="closest"><thead><tr><th>Body part</th><th>You</th><th id="gB">Build</th><th>Gap</th><th>Most like</th></tr></thead><tbody id="closest"></tbody></table></div>
    </div>
  </div>
</section>

<section class="wrap" id="cycles" hidden>
  <h2>Compounds &amp; cycles</h2>
  <p class="sub">Each run from the Compounds &amp; Cycles table in Notion, with your bodyweight underneath. Runs are also shaded on the history and lift charts. Each card compares the weeks before a run with the weeks during it, next to what studies predict. Diet, training and sleep change over the same weeks, so read it as a rough comparison, not proof. Dashed bars mean the dose or dates are estimated.</p>
  <p class="sub" id="cycsum" style="margin-top:6px"></p>
  <div class="panel" style="padding:14px;margin-top:12px"><svg id="cycChart" role="img" aria-label="Compound runs over time with bodyweight"></svg></div>
  <div class="cgrid" id="cycCards"></div>
</section>

<section class="wrap" id="lifts">
  <h2>Key lifts</h2>
  <p class="sub">Strength from your Strong workouts, read from the Lift Log in Notion. e1RM is the estimated one-rep max of each session's best set (weight × (1 + reps ÷ 30)). The colored bar grades it against your bodyweight. Gold marks a new all-time best. Click a lift to chart it.</p>
  <p class="sub" id="lsum" style="margin-top:6px" aria-live="polite"></p>
  <div class="grid" id="lcards" style="margin-top:12px"></div>
  <div class="lifts2" style="margin-top:14px">
    <div class="panel" style="padding:14px">
      <div class="filters" style="margin:0 0 8px"><select id="lsel" aria-label="Lift to chart"></select><div class="seg" id="lmode" role="group" aria-label="Chart value"><button data-m="e1" aria-pressed="true">e1RM</button><button data-m="w" aria-pressed="false">Top set weight</button></div><span class="sp"></span><label class="sub" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="lbw">Bodyweight</label></div>
      <div class="tlbar" id="tl-liftChart" data-id="liftChart"></div><svg id="liftChart" class="tl" role="img" aria-label="Selected lift over time with all-time-best step line and strength-tier bands"></svg>
      <div class="lg"><span><i style="background:var(--cy)"></i>Session</span><span><i style="background:var(--gold)"></i>All-time best</span><span><i style="background:#e6f1ff"></i>Bodyweight (right axis)</span></div>
      <p class="tlhint">Drag to pan · pinch or Ctrl/⌘ + scroll to zoom · double-click to reset</p><p class="sub" id="lnote" style="font-size:12px;margin-top:6px"></p>
    </div>
    <div class="panel lprp" style="padding:14px"><h3 style="margin:0 0 6px;font-size:16px">New bests</h3><table class="ptab"><thead><tr><th>Lift</th><th>Top set</th><th>e1RM</th><th>Gain</th></tr></thead><tbody id="lprs"></tbody></table></div>
  </div>
  <p class="sub" style="font-size:12px;margin-top:12px">Tier bars grade your best e1RM against your bodyweight at the time (Beginner → Elite), using approximate strength standards for men. Dumbbell lifts count one dumbbell; pull-ups and dips count bodyweight plus added weight. Neck curls have no standard.</p>
</section>

<section class="wrap" id="nutrition">
  <h2>Fuel &amp; weight</h2>
  <p class="sub">Daily weigh-ins, calories and macros from the Daily Log in Notion. Log a day here, or tell Claude and it writes to Notion for you.</p>
  <div class="nut" style="margin-top:14px">
    <div class="panel" style="padding:14px">
      <div class="nstats" id="nstats"></div>
      <svg id="ncal" role="img" aria-label="Daily calories with protein overlay"></svg>
      <div class="lg"><span><i style="background:var(--cy)"></i>Calories</span><span><i style="background:var(--gold)"></i>Protein (g)</span><span><i style="background:#e6f1ff"></i>Weight</span></div>
    </div>
    <form class="panel nf" id="nform">
      <label class="full">Date<input id="nDate" type="date" required></label>
      <label>Morning weight (lb)<input id="nW" type="number" inputmode="decimal" min="0" step="0.1"></label>
      <label>Calories<input id="nCal" type="number" inputmode="numeric" min="0" step="1"></label>
      <label>Protein (g)<input id="nPro" type="number" inputmode="numeric" min="0" step="1"></label>
      <label>Carbs (g)<input id="nCarb" type="number" inputmode="numeric" min="0" step="1"></label>
      <label>Fat (g)<input id="nFat" type="number" inputmode="numeric" min="0" step="1"></label>
      <label class="full">Notes<input id="nNote" type="text" maxlength="200"></label>
      <button class="btn hot full" type="submit" id="nSave">Save day to Notion</button>
      <div class="full" id="nmsg" aria-live="polite"></div>
    </form>
  </div>
</section>

<section class="wrap" id="analysis">
  <div class="panel ai">
    <div class="aihead"><div><h2>Analysis</h2><p class="sub">Claude reads your logged numbers, tiers, builds and nutrition, then flags what's lagging and what to do next. It runs only when you press the button.</p></div><button class="btn hot" id="aiRun">Run analysis</button></div>
    <div id="aiOut"><p class="empty">No analysis yet.</p></div>
  </div>
</section>

<div class="wrap" style="padding-block:24px 40px;color:var(--mut);font-size:13px;border-top:1px solid var(--ln)">Data: your Notion Physique Tracker (Body Log, Scorecard, Benchmark Builds, Daily Log, Lift Log). Population averages: US Army ANSUR II, 2012. Tier cutoffs above "Avg man" and all benchmark builds are estimates you can edit in Notion.</div>
`;
