(() => {
  'use strict';

  const exhibitors = Array.isArray(window.WAIC_EXHIBITORS) ? window.WAIC_EXHIBITORS : [];
  const forums = Array.isArray(window.WAIC_FORUMS) ? window.WAIC_FORUMS : [];
  const forumSource = window.WAIC_FORUM_SOURCE || {};
  const halls = window.WAIC_HALLS || {};
  const boothAnchors = window.WAIC_BOOTH_ANCHORS || {};
  const officialForums = window.WAIC_OFFICIAL_FORUMS || {};
  const officialForumMeta = window.WAIC_OFFICIAL_FORUM_META || {};

  const APP_VERSION = '1.3.0';
  const OFFICIAL_FORUM_URL = officialForumMeta.indexUrl || 'https://www.worldaic.com.cn/forum';
  const SCHEDULE_FILE_URL = './data/WAIC2026_论坛日程表（175场）.xlsx';
  const SCHEDULE_SOURCE_LABEL = forumSource.label || '项目内置 Excel 日程表';
  const STORAGE = {
    profile: 'waic_lens_profile_v1',
    exhibitors: 'waic_lens_saved_exhibitors_v1',
    events: 'waic_lens_saved_events_v1'
  };

  const roles = [
    {id:'tech', label:'技术 / 研发', desc:'关注模型、芯片、开源与技术趋势', icon:'💻'},
    {id:'product', label:'产品 / 创业', desc:'寻找产品灵感、Agent 与商业落地', icon:'🚀'},
    {id:'investor', label:'投资 / 战略', desc:'关注赛道格局、融资与产业机会', icon:'📈'},
    {id:'industry', label:'产业 / 制造', desc:'寻找可落地方案、设备与合作伙伴', icon:'🏗️'},
    {id:'media', label:'媒体 / 内容', desc:'寻找热点、人物与可传播案例', icon:'🎤'},
    {id:'student', label:'学生 / 研究者', desc:'关注前沿研究、人才与职业机会', icon:'📚'}
  ];

  const interests = [
    {id:'llm', label:'大模型与 Agent', icon:'🧠', categories:['大模型与生成式AI'], tracks:['大模型与AI基础'], keywords:['大模型','agent','智能体','多模态','token','agi','认知智能','模型架构','kimi','minimax']},
    {id:'compute', label:'算力、芯片与云', icon:'🖥️', categories:['算力·芯片·基础设施'], tracks:['算力与AI芯片'], keywords:['芯片','算力','gpu','tpu','risc-v','智算','光计算','服务器','数据中心','云']},
    {id:'robot', label:'机器人与具身智能', icon:'🤖', categories:['机器人与智能硬件'], tracks:['机器人与具身智能'], keywords:['机器人','具身','人形','physical ai','灵巧手','四足','运动控制']},
    {id:'auto', label:'智能汽车与自动驾驶', icon:'🚗', categories:['智能网联汽车'], tracks:['机器人与具身智能','产业与工业智能化'], keywords:['汽车','自动驾驶','座舱','车路云','低空','无人驾驶']},
    {id:'industry', label:'工业与企业智能化', icon:'🏭', categories:['行业AI应用','企业服务与营销'], tracks:['产业与工业智能化'], keywords:['工业','制造','企业','供应链','数字化','物流','零售','中小企业']},
    {id:'aigc', label:'AIGC、影视与内容', icon:'🎬', categories:['大模型与生成式AI','企业服务与营销'], tracks:['内容创意与AIGC'], keywords:['aigc','影视','视频','内容','广告','营销','创意','设计','媒体','微短剧']},
    {id:'health', label:'医疗与生命科学', icon:'💊', categories:['行业AI应用'], tracks:['医疗与生命科学'], keywords:['医疗','医药','生命','健康','医院','影像','制药','生物']},
    {id:'education', label:'教育与人才', icon:'🎓', categories:['行业AI应用','机构与平台'], tracks:['教育与人才发展'], keywords:['教育','人才','高校','青年','学习','培训','研究']},
    {id:'finance', label:'金融、投资与创业', icon:'💰', categories:['企业服务与营销','机构与平台'], tracks:['金融与科技投资'], keywords:['融资','投资','金融','资本','创投','创业','商业化','企业家']},
    {id:'governance', label:'治理、安全与政策', icon:'🛡️', categories:['机构与平台'], tracks:['治理标准与政策'], keywords:['治理','安全','标准','政策','合规','伦理','法律','可信']},
    {id:'science', label:'科学智能与前沿研究', icon:'🔬', categories:['AI技术与算法','机构与平台'], tracks:['前沿科技与探索'], keywords:['科学','量子','材料','数学','科研','基础研究','ai4s','空间智能']},
    {id:'green', label:'能源与可持续发展', icon:'🌱', categories:['行业AI应用'], tracks:['能源与可持续发展'], keywords:['能源','电力','绿色','低碳','核能','船海','双碳','可持续']}
  ];

  const goals = [
    {id:'learn', label:'看趋势、学技术', desc:'优先推荐前沿论坛和头部公司'},
    {id:'partner', label:'找客户 / 合作伙伴', desc:'优先推荐可落地方案与产业展商'},
    {id:'product', label:'体验产品与 Demo', desc:'优先推荐展馆、机器人与应用体验'},
    {id:'invest', label:'找项目 / 看投资机会', desc:'优先推荐融资活跃公司与投融资论坛'},
    {id:'content', label:'找选题、做内容', desc:'优先推荐热点主题、思想者与大品牌'},
    {id:'career', label:'找人才 / 职业机会', desc:'优先推荐高校、青年与成长型公司'}
  ];

  const trackColors = {
    '综合论坛':'#f05c8f','大模型与AI基础':'#8d6fd1','产业与工业智能化':'#ef8f2a','算力与AI芯片':'#2fa86e',
    '教育与人才发展':'#d19c12','治理标准与政策':'#3f7fdc','前沿科技与探索':'#e0559d','机器人与具身智能':'#e8595f',
    '金融与科技投资':'#b07b23','内容创意与AIGC':'#a55bd6','能源与可持续发展':'#1ba39c','医疗与生命科学':'#d94f6d','女性与多元发展':'#9a6ae8'
  };

  const defaultProfile = {role:'product', interests:['llm','robot','industry'], goals:['learn','product']};
  const state = {
    view: location.hash.replace('#','') || 'recommend',
    profile: loadJSON(STORAGE.profile, null) || {...defaultProfile},
    savedExhibitors: new Set(loadJSON(STORAGE.exhibitors, [])),
    savedEvents: new Set(loadJSON(STORAGE.events, [])),
    events: forums,
    scheduleStatus: forums.length ? 'local' : 'error',
    scheduleSource: SCHEDULE_SOURCE_LABEL,
    explore: {hallId:'expo-h1', query:'', category:'all', selectedId:null, focusSelected:false},
    schedule: {date:'7月18日', track:'all', venue:'all', query:''},
    map: {scale:1,x:0,y:0,fitScale:1}
  };

  const els = {
    page: document.getElementById('page'), pageTitle:document.getElementById('pageTitle'),
    syncBtn:document.getElementById('syncBtn'), syncDot:document.getElementById('syncDot'), syncText:document.getElementById('syncText'),
    planBadge:document.getElementById('planBadge'), openProfileBtn:document.getElementById('openProfileBtn'),
    profileRoleLabel:document.getElementById('profileRoleLabel'), profileInterestLabel:document.getElementById('profileInterestLabel'), profileAvatar:document.getElementById('profileAvatar'),
    profileModal:document.getElementById('profileModal'), roleOptions:document.getElementById('roleOptions'), interestOptions:document.getElementById('interestOptions'), goalOptions:document.getElementById('goalOptions'),
    detailDrawer:document.getElementById('detailDrawer'), drawerContent:document.getElementById('drawerContent'), drawerType:document.getElementById('drawerType'), drawerBackdrop:document.getElementById('drawerBackdrop'),
    searchModal:document.getElementById('searchModal'), globalSearchInput:document.getElementById('globalSearchInput'), globalSearchResults:document.getElementById('globalSearchResults'),
    toast:document.getElementById('toast')
  };

  let draftProfile = JSON.parse(JSON.stringify(state.profile));
  let toastTimer = null;
  let mapCleanup = null;

  init();

  function init(){
    try{localStorage.removeItem('waic_lens_schedule_cache_v1');}catch(_){ }
    bindStaticEvents();
    updateProfileChrome();
    updatePlanBadge();
    if(!['recommend','explore','schedule','plan'].includes(state.view)) state.view='recommend';
    setScheduleStatus(forums.length?'live':'error',forums.length?`Excel 日程表 · ${forums.length} 场`:'日程表未载入');
    render();
    if(!localStorage.getItem(STORAGE.profile)) setTimeout(openProfile, 700);
    if('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }

  function bindStaticEvents(){
    document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => setView(btn.dataset.view)));
    document.querySelectorAll('[data-nav]').forEach(link => link.addEventListener('click', e => {e.preventDefault();setView(link.dataset.nav);}));
    els.openProfileBtn.addEventListener('click', openProfile);
    document.getElementById('closeProfileBtn').addEventListener('click', closeProfile);
    document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
    document.getElementById('resetProfileBtn').addEventListener('click', () => {draftProfile=JSON.parse(JSON.stringify(defaultProfile));renderProfileOptions();});
    els.profileModal.addEventListener('click', e => {if(e.target===els.profileModal) closeProfile();});
    document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
    els.drawerBackdrop.addEventListener('click', closeDrawer);
    els.syncBtn.addEventListener('click', downloadScheduleWorkbook);
    document.getElementById('quickSearchBtn').addEventListener('click', openSearch);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
    els.searchModal.addEventListener('click', e => {if(e.target===els.searchModal) closeSearch();});
    els.globalSearchInput.addEventListener('input', renderGlobalSearch);
    document.addEventListener('keydown', e => {
      if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}
      if(e.key==='Escape'){closeSearch();closeProfile();closeDrawer();}
    });
    els.page.addEventListener('click', handlePageClick);
    els.page.addEventListener('input', handlePageInput);
    els.page.addEventListener('change', handlePageInput);
    els.drawerContent.addEventListener('click', handleDrawerClick);
  }

  function setView(view){
    if(!['recommend','explore','schedule','plan'].includes(view)) return;
    if(mapCleanup){mapCleanup();mapCleanup=null;}
    state.view=view;
    location.hash=view;
    document.querySelectorAll('.nav-item,.mobile-nav-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.view===view));
    render();
    window.scrollTo({top:0,behavior:'smooth'});
  }

  function render(){
    const titles={recommend:'为我推荐',explore:'展馆地图',schedule:'日程导航',plan:'我的计划'};
    els.pageTitle.textContent=titles[state.view]||'WAIC Lens';
    if(state.view==='recommend') renderRecommend();
    if(state.view==='explore') renderExplore();
    if(state.view==='schedule') renderSchedule();
    if(state.view==='plan') renderPlan();
  }

  function renderRecommend(){
    const role=getRole();
    const interestLabels=getSelectedInterests().map(x=>x.label);
    const recExhibitors=getRecommendedExhibitors(6);
    const recEvents=getRecommendedEvents(6);
    const day=bestPlanningDay();
    const route=buildSmartEventPlan(day,3,false);
    const uniqueHalls=new Set(exhibitors.map(e=>e.hallId)).size;
    els.page.innerHTML=`
      <section class="hero">
        <div class="hero-copy">
          <p class="hero-label">你的 WAIC 个性化导航已就绪</p>
          <h2>${escapeHtml(role.label)}视角下，<em>先看最值得看的</em></h2>
          <p class="hero-desc">不再在 963 家展商和密集论坛里盲逛。系统会按你的身份、兴趣与目标，解释“为什么值得去”，并把展位、场馆和时间串成可执行计划。</p>
          <div class="hero-actions">
            <button class="button primary" data-action="smart-plan" data-date="${day}">一键生成 ${day.replace('月','/').replace('日','')} 路线</button>
            <button class="button secondary" data-action="open-profile">调整兴趣画像</button>
          </div>
        </div>
        <div class="hero-side">
          <div class="profile-summary">
            <h3>${escapeHtml(role.label)} · ${escapeHtml(goals.filter(g=>state.profile.goals.includes(g.id)).map(g=>g.label).join(' / '))}</h3>
            <p>重点方向：${escapeHtml(interestLabels.join('、'))}</p>
            <div class="profile-tags">${interestLabels.slice(0,5).map(x=>`<span>${escapeHtml(x)}</span>`).join('')}</div>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><strong>${exhibitors.length}</strong><small>家展商</small></div>
            <div class="hero-stat"><strong>${state.events.length}</strong><small>场本地日程</small></div>
            <div class="hero-stat"><strong>${uniqueHalls}</strong><small>个展厅区域</small></div>
          </div>
        </div>
      </section>

      <section class="metric-strip">
        <div class="metric"><span class="metric-icon">🎯</span><span><strong>${getSelectedInterests().length}</strong><small>个兴趣方向</small></span></div>
        <div class="metric"><span class="metric-icon">🏆</span><span><strong>${recExhibitors.filter(e=>e.featured).length}</strong><small>家头部重点展商</small></span></div>
        <div class="metric"><span class="metric-icon">🗺️</span><span><strong>${route.length}</strong><small>${day} 推荐节点</small></span></div>
        <div class="metric"><span class="metric-icon">🎒</span><span><strong>${state.savedEvents.size+state.savedExhibitors.size}</strong><small>项已加入计划</small></span></div>
      </section>

      <section class="section">
        <div class="section-head"><div><h2>最适合你的展商</h2><p>结合兴趣、身份、业务方向和展馆分布计算；点击可查看展位与融资背景。</p></div><button class="section-link" data-view-link="explore">查看全部展商 →</button></div>
        <div class="card-grid">${recExhibitors.map(renderExhibitorCard).join('')}</div>
      </section>

      <section class="section">
        <div class="section-head"><div><h2>最值得占用时间的论坛</h2><p>已从项目内置 Excel 载入 ${state.events.length} 场论坛；官方详情只显示已核验记录。</p></div><button class="section-link" data-view-link="schedule">打开日程导航 →</button></div>
        <div class="card-grid">${recEvents.map(renderEventRecommendCard).join('')}</div>
      </section>

      <section class="section">
        <div class="section-head"><div><h2>${day} 智能路线草案</h2><p>优先匹配兴趣，并尽量减少跨场馆移动；收藏后可在“我的计划”继续调整。</p></div></div>
        ${renderRoutePanel(route,day)}
      </section>`;
  }

  function renderExhibitorCard(e){
    const result=scoreExhibitor(e);
    const saved=state.savedExhibitors.has(e.id);
    const accent=categoryColor(e.category);
    return `<article class="card recommend-card" style="--accent:${accent};--accent-soft:${hexToSoft(accent)}" data-open-exhibitor="${e.id}">
      <div class="card-top"><span class="category-tag">${escapeHtml(e.subcategory||e.category)}</span><span class="score-badge">${result.display}</span></div>
      <h3>${escapeHtml(e.shortName)}</h3><p class="subline">${escapeHtml(halls[e.hallId]?.title||e.venue)} · ${escapeHtml(e.booth)}</p>
      <div class="reason">${escapeHtml(result.reason)}</div>
      <div class="card-footer"><span class="booth-code">${escapeHtml(e.booth)}</span><button class="star-button ${saved?'active':''}" data-action="toggle-exhibitor" data-id="${e.id}" aria-label="收藏展商">${saved?'★':'☆'}</button></div>
    </article>`;
  }

  function renderEventRecommendCard(e){
    const result=scoreEvent(e);
    const saved=state.savedEvents.has(e.id);
    const color=trackColors[e.track]||'#8d6fd1';
    const official=getOfficialRecord(e);
    return `<article class="card recommend-card" style="--accent:${color};--accent-soft:${hexToSoft(color)}" data-open-event="${e.id}">
      <div class="card-top"><span class="category-tag">${escapeHtml(e.track)}</span><span class="card-top-right"><span class="source-badge ${official?'official':'table-only'}">${official?'官方详情':'日程表'}</span><span class="score-badge">${result.display}</span></span></div>
      <h3>${escapeHtml(e.name_cn)}</h3><p class="subline">${escapeHtml(e.date)} · ${escapeHtml(e.time_start)}–${escapeHtml(e.time_end)} · ${escapeHtml(e.venue)}</p>
      <div class="reason"><strong>个性化匹配：</strong>${escapeHtml(result.reason)}</div>
      <div class="card-footer"><span class="location-text">${escapeHtml(e.location_cn||e.venue)}</span><button class="star-button ${saved?'active':''}" data-action="toggle-event" data-id="${e.id}" aria-label="收藏论坛">${saved?'★':'☆'}</button></div>
    </article>`;
  }

  function renderRoutePanel(route,date){
    if(!route.length) return `<div class="empty-panel">完整日程载入后，将自动生成路线。</div>`;
    return `<div class="route-panel"><div class="route-flow">${route.map((e,i)=>`<div class="route-step" data-open-event="${e.id}"><span class="route-time">${escapeHtml(e.time_start)}–${escapeHtml(e.time_end)}</span><h4>${escapeHtml(e.name_cn)}</h4><p>${escapeHtml(e.venue)} · ${escapeHtml(e.location_cn||'')}</p></div>`).join('')}</div>
      <aside class="route-aside"><h4>路线策略</h4><p>${routeExplanation(route)}</p><button class="button primary small" data-action="smart-plan" data-date="${date}">全部加入我的计划</button></aside></div>`;
  }

  function renderExplore(){
    const ordered=['expo-h1','expo-h2','expo-h3','expo-h4','westbund-x1','zhangjiang-z1','zhangjiang-z2','zhangjiang-other','expo-center','other'];
    const hallCounts=countBy(exhibitors,'hallId');
    const activeHall=halls[state.explore.hallId]||halls['expo-h1'];
    let list=exhibitors.filter(e=>e.hallId===state.explore.hallId);
    const categories=[...new Set(list.map(e=>e.category))].sort();
    if(state.explore.category!=='all') list=list.filter(e=>e.category===state.explore.category);
    if(state.explore.query){const q=normalize(state.explore.query);list=list.filter(e=>exhibitorSearchText(e).includes(q));}
    list.sort((a,b)=>(b.featured-a.featured)||a.booth.localeCompare(b.booth,'zh-CN'));
    if(!list.some(e=>e.id===state.explore.selectedId)) state.explore.selectedId=list[0]?.id||null;
    const selected=exhibitors.find(e=>e.id===state.explore.selectedId);

    els.page.innerHTML=`
      <div class="toolbar">
        <div class="search-box"><svg viewBox="0 0 8 8" shape-rendering="crispEdges"><path d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM1 2h1v1H1zM5 2h1v1H5zM1 3h1v1H1zM5 3h1v1H5zM2 4h3v1H2zM5 5h2v1H5zM6 6h2v1H6z"/></svg><input id="exhibitorSearch" value="${escapeAttr(state.explore.query)}" placeholder="搜公司、展位、产品方向……" /></div>
        <select id="categoryFilter" class="select-control"><option value="all">全部行业</option>${categories.map(c=>`<option ${state.explore.category===c?'selected':''} value="${escapeAttr(c)}">${escapeHtml(c)}</option>`).join('')}</select>
        <button class="button secondary small" data-action="only-recommended">只看推荐</button>
        <button class="button primary small" data-action="open-profile">调整兴趣</button>
      </div>
      <div class="hall-tabs">${ordered.filter(id=>hallCounts[id]).map(id=>`<button class="hall-tab ${id===state.explore.hallId?'active':''}" data-action="set-hall" data-hall="${id}">${escapeHtml(halls[id]?.label||id)}<small>${hallCounts[id]}</small></button>`).join('')}</div>
      <div class="explore-layout">
        <section class="exhibitor-panel"><div class="panel-head"><div><h3>${escapeHtml(activeHall.title)}</h3><small>${list.length} 家符合条件</small></div><button class="text-button" data-action="sort-relevance">按匹配度</button></div>
          <div class="exhibitor-list">${list.slice(0,300).map(e=>renderExhibitorRow(e,e.id===state.explore.selectedId)).join('')||'<div class="empty-panel">没有匹配的展商</div>'}</div>
        </section>
        <section class="floorplan-panel">${renderFloorplan(activeHall,selected)}</section>
      </div>`;
    requestAnimationFrame(()=>setupMapSurface());
  }

  function renderExhibitorRow(e,active){
    return `<button class="exhibitor-row ${active?'active':''}" data-action="select-exhibitor" data-id="${e.id}"><span><h4>${escapeHtml(e.shortName)}</h4><p>${escapeHtml(e.subcategory||e.category)} · ${escapeHtml(e.business.slice(0,55))}</p></span><span class="row-booth">${escapeHtml(e.booth)}</span></button>`;
  }

  function renderFloorplan(hall,selected){
    if(!hall) return '<div class="no-plan"><div class="no-plan-card"><div class="big-icon">🗺️</div><h3>未找到展厅信息</h3><p>请从左侧选择其他展厅。</p></div></div>';
    if(hall.planType==='schematic') return renderSchematicHall(hall,selected);

    const points=buildImageMapPoints(state.explore.hallId,selected);
    const selectedPoint=selected?points.find(p=>p.e.id===selected.id):null;
    state._pendingMapFocus=selectedPoint||null;
    const selection=selected?`<div class="map-selection">
      <span>当前定位</span>
      <strong>${escapeHtml(selected.shortName)}</strong>
      <small>${escapeHtml(selected.booth)} · ${escapeHtml(selectedPoint?.positionLabel||'展位编码待现场确认')}</small>
    </div>`:'';

    return `<div class="floorplan-top"><div class="floorplan-title"><strong>${escapeHtml(hall.title)}</strong><small>${escapeHtml(hall.planLabel||'平面图')} · 滚轮缩放 / 拖动平移</small></div><div class="map-controls"><button class="map-control" data-action="map-zoom-out" title="缩小">−</button><button class="map-control" data-action="map-reset" title="重置">⌂</button><button class="map-control" data-action="map-zoom-in" title="放大">＋</button></div></div>
      <div id="mapViewport" class="map-viewport"><div id="mapStage" class="map-stage"><img id="floorplanImage" src="${hall.image}" alt="${escapeAttr(hall.title)}平面图" draggable="false"/><div class="hotspot-layer">${points.map(p=>`<button class="map-hotspot ${p.quality==='calibrated'?'calibrated':'estimated'} ${p.saved?'saved':''} ${selected?.id===p.e.id?'active':''} ${p.x<25?'label-left':p.x>75?'label-right':''} ${p.y<25?'label-below':''}" style="left:${p.x}%;top:${p.y}%;--marker-color:${categoryColor(p.e.category)}" data-action="hotspot" data-id="${p.e.id}" aria-label="${escapeAttr(p.e.shortName)}"><span class="hotspot-label"><b>${escapeHtml(p.e.shortName)}</b><small>${escapeHtml(p.e.booth)} · ${escapeHtml(p.positionLabel)}</small></span></button>`).join('')}</div></div></div>
      ${selection}
      <div class="map-hint"><span class="legend-dot calibrated"></span>校准点位 <span class="legend-dot estimated"></span>编码分区推算 · 选择展商后自动居中</div>`;
  }

  function buildImageMapPoints(hallId,selected){
    const hallList=exhibitors.filter(e=>e.hallId===hallId);
    const candidates=[];
    if(selected) candidates.push({e:selected,priority:1000});
    hallList.filter(e=>state.savedExhibitors.has(e.id)).forEach(e=>candidates.push({e,priority:700+scoreExhibitor(e).raw}));
    hallList.filter(e=>e.featured).forEach(e=>candidates.push({e,priority:500+scoreExhibitor(e).raw}));
    hallList.map(e=>({e,score:scoreExhibitor(e).raw})).sort((a,b)=>b.score-a.score).slice(0,10).forEach(x=>candidates.push({e:x.e,priority:300+x.score}));

    const seenBooths=new Set(),seenIds=new Set(),points=[];
    candidates.sort((a,b)=>b.priority-a.priority).forEach(({e})=>{
      const boothKey=normalizeBoothCode(e.booth);
      if(seenIds.has(e.id)) return;
      if(seenBooths.has(boothKey) && (!selected||e.id!==selected.id)) return;
      const pos=getBoothPosition(e);
      if(!pos) return;
      seenIds.add(e.id);seenBooths.add(boothKey);
      points.push({...pos,e,saved:state.savedExhibitors.has(e.id)});
    });
    return points.slice(0,14);
  }

  function renderSchematicHall(hall,selected){
    const schemaGroups=buildSchematicGroups(hall.schema,state.explore.hallId);
    const selectedKey=selected?normalizeBoothCode(selected.booth):'';
    state._pendingSchematicBooth=selectedKey?`booth-${hashString(selectedKey)}`:null;
    const zoneNav=schemaGroups.length>1?`<div class="schematic-nav">${schemaGroups.map(g=>`<button data-action="schematic-jump" data-target="zone-${g.id}">${escapeHtml(g.shortLabel||g.label)}</button>`).join('')}</div>`:'';
    const selection=selected?`<div class="schematic-selection"><span>当前定位</span><strong>${escapeHtml(selected.shortName)}</strong><small>${escapeHtml(selected.booth)}</small></div>`:'';

    return `<div class="floorplan-top"><div class="floorplan-title"><strong>${escapeHtml(hall.title)}</strong><small>${escapeHtml(hall.planLabel||'编码导航图')} · 覆盖全部展位</small></div><div class="map-controls"><button class="map-control" data-action="schematic-reset" title="回到顶部">⌂</button></div></div>
      <div id="schematicViewport" class="schematic-viewport">
        <div class="schematic-intro"><strong>展位编码导航图</strong><span>暂无官方比例平面图，因此按展位编号分区排布。每一个有数据的展位都可点击，定位不会再落到空白边缘。</span></div>
        ${zoneNav}
        <div class="schematic-floor">${schemaGroups.map(g=>renderSchematicZone(g,selectedKey)).join('')}</div>
      </div>
      ${selection}
      <div class="map-hint">编码图非官方比例 · 展位号与展商数据完整保留 · 现场以主办方标识为准</div>`;
  }

  function buildSchematicGroups(schema,hallId){
    const byBooth=new Map();
    exhibitors.filter(e=>e.hallId===hallId).forEach(e=>{
      const key=normalizeBoothCode(e.booth);
      if(!byBooth.has(key)) byBooth.set(key,[]);
      byBooth.get(key).push(e);
    });
    const entries=[...byBooth.entries()].map(([booth,items])=>({booth,items})).sort((a,b)=>naturalBoothCompare(a.booth,b.booth));
    const make=(id,label,test,shortLabel=label)=>({id,label,shortLabel,booths:entries.filter(x=>test(x.booth))});
    let groups=[];
    if(schema==='h4'){
      groups=[
        make('h4-main','H4 主展区',b=>/^H4-\d+$/.test(b),'主展区'),
        make('h4-ft-a','Future Tech · A 区',b=>/^H4-FT A\d+$/.test(b),'FT-A'),
        make('h4-ft-b','Future Tech · B 区',b=>/^H4-FT B\d+$/.test(b),'FT-B'),
        make('h4-ft-c','Future Tech · C 区',b=>/^H4-FT C\d+$/.test(b),'FT-C'),
        make('h4-ft-d','Future Tech · D 区',b=>/^H4-FT D\d+$/.test(b),'FT-D'),
        make('h4-ft-island','Future Tech · 创新岛',b=>/^H4-FT \d+$/.test(b),'创新岛'),
        make('h4-other','H4 其他编码',b=>!/^H4-(?:\d+|FT [A-D]\d+|FT \d+)$/.test(b),'其他')
      ];
    }else if(schema==='expo-center'){
      groups=[
        make('expo-left','L 区 · 左侧展位',b=>/^L\d+$/.test(b),'L 区'),
        make('expo-right','R 区 · 右侧展位',b=>/^R\d+$/.test(b),'R 区'),
        make('expo-other','其他编码',b=>!/^[LR]\d+$/.test(b),'其他')
      ];
    }else if(schema==='zt'){
      groups=[make('zt-micro','ZT 微展台',()=>true,'ZT 微展台')];
    }else{
      groups=[make('other-booths','其他场馆展位',()=>true,'全部')];
    }
    return groups.filter(g=>g.booths.length);
  }

  function renderSchematicZone(group,selectedKey){
    const exhibitorCount=group.booths.reduce((n,b)=>n+b.items.length,0);
    return `<section class="schematic-zone" id="zone-${group.id}">
      <header><div><h3>${escapeHtml(group.label)}</h3><small>${group.booths.length} 个展位 · ${exhibitorCount} 家展商</small></div></header>
      <div class="schematic-booth-grid">${group.booths.map(entry=>{
        const selectedItem=entry.items.find(x=>normalizeBoothCode(x.booth)===selectedKey && x.id===state.explore.selectedId);
        const lead=selectedItem||entry.items.slice().sort((a,b)=>(b.featured-a.featured)||scoreExhibitor(b).raw-scoreExhibitor(a).raw)[0];
        const active=entry.booth===selectedKey;
        const names=entry.items.map(x=>x.shortName).join('、');
        return `<button id="booth-${hashString(entry.booth)}" class="schematic-booth ${active?'active':''}" data-action="schematic-booth" data-id="${lead.id}" title="${escapeAttr(names)}" style="--booth-accent:${categoryColor(lead.category)}">
          <span class="schematic-code">${escapeHtml(entry.booth)}</span>
          <strong>${escapeHtml(shorten(lead.shortName,16))}</strong>
          ${entry.items.length>1?`<small>同展位 ${entry.items.length} 家</small>`:`<small>${escapeHtml(shorten(lead.subcategory||lead.category,14))}</small>`}
        </button>`;
      }).join('')}</div>
    </section>`;
  }

  function setupMapSurface(){
    if(document.getElementById('mapViewport')) setupPanZoom();
    else setupSchematicFocus();
  }

  function setupSchematicFocus(){
    if(mapCleanup){mapCleanup();mapCleanup=null;}
    const viewport=document.getElementById('schematicViewport');
    if(!viewport) return;
    state._mapApi={fit:()=>viewport.scrollTo({top:0,left:0,behavior:'smooth'})};
    if(state.explore.focusSelected && state._pendingSchematicBooth){
      requestAnimationFrame(()=>{
        const target=document.getElementById(state._pendingSchematicBooth);
        target?.scrollIntoView({behavior:'smooth',block:'center',inline:'center'});
        state.explore.focusSelected=false;
      });
    }
  }

  function setupPanZoom(){
    if(mapCleanup){mapCleanup();mapCleanup=null;}
    const viewport=document.getElementById('mapViewport'), stage=document.getElementById('mapStage'), img=document.getElementById('floorplanImage');
    if(!viewport||!stage||!img) return;
    let dragging=false,startX=0,startY=0,originX=0,originY=0,pointerId=null;
    const constrain=()=>{
      if(!img.naturalWidth||!img.naturalHeight)return;
      const sw=img.naturalWidth*state.map.scale,sh=img.naturalHeight*state.map.scale;
      const margin=42;
      state.map.x=sw<=viewport.clientWidth?(viewport.clientWidth-sw)/2:clamp(state.map.x,viewport.clientWidth-sw-margin,margin);
      state.map.y=sh<=viewport.clientHeight?(viewport.clientHeight-sh)/2:clamp(state.map.y,viewport.clientHeight-sh-margin,margin);
    };
    const apply=()=>{constrain();stage.style.transform=`translate(${state.map.x}px,${state.map.y}px) scale(${state.map.scale})`;};
    const fit=()=>{
      if(!img.naturalWidth) return;
      stage.style.width=img.naturalWidth+'px';stage.style.height=img.naturalHeight+'px';
      const fitScale=Math.min(viewport.clientWidth/img.naturalWidth,viewport.clientHeight/img.naturalHeight)*.94;
      state.map.fitScale=fitScale;state.map.scale=fitScale;
      state.map.x=(viewport.clientWidth-img.naturalWidth*fitScale)/2;
      state.map.y=(viewport.clientHeight-img.naturalHeight*fitScale)/2;
      apply();
    };
    const focusPoint=p=>{
      if(!p||!img.naturalWidth)return;
      const target=Math.min(Math.max(state.map.fitScale*2.75,state.map.fitScale+.18),1.25);
      state.map.scale=target;
      state.map.x=viewport.clientWidth*.53-img.naturalWidth*(p.x/100)*target;
      state.map.y=viewport.clientHeight*.52-img.naturalHeight*(p.y/100)*target;
      apply();
    };
    const afterLoad=()=>{
      fit();
      if(state.explore.focusSelected&&state._pendingMapFocus){
        setTimeout(()=>{focusPoint(state._pendingMapFocus);state.explore.focusSelected=false;},80);
      }
    };
    if(img.complete) afterLoad(); else img.addEventListener('load',afterLoad,{once:true});
    const zoomAt=(factor,mx=viewport.clientWidth/2,my=viewport.clientHeight/2)=>{
      const old=state.map.scale;const next=clamp(old*factor,state.map.fitScale*.75,state.map.fitScale*5.5);const ratio=next/old;
      state.map.x=mx-(mx-state.map.x)*ratio;state.map.y=my-(my-state.map.y)*ratio;state.map.scale=next;apply();
    };
    const onWheel=e=>{e.preventDefault();const rect=viewport.getBoundingClientRect();zoomAt(e.deltaY<0?1.13:.885,e.clientX-rect.left,e.clientY-rect.top);};
    const onDown=e=>{if(e.target.closest('.map-hotspot'))return;dragging=true;pointerId=e.pointerId;startX=e.clientX;startY=e.clientY;originX=state.map.x;originY=state.map.y;viewport.classList.add('dragging');viewport.setPointerCapture?.(e.pointerId);};
    const onMove=e=>{if(!dragging||e.pointerId!==pointerId)return;state.map.x=originX+(e.clientX-startX);state.map.y=originY+(e.clientY-startY);apply();};
    const onUp=e=>{if(e.pointerId!==pointerId)return;dragging=false;pointerId=null;viewport.classList.remove('dragging');};
    viewport.addEventListener('wheel',onWheel,{passive:false});viewport.addEventListener('pointerdown',onDown);viewport.addEventListener('pointermove',onMove);viewport.addEventListener('pointerup',onUp);viewport.addEventListener('pointercancel',onUp);
    const resize=()=>fit();window.addEventListener('resize',resize);
    mapCleanup=()=>{viewport.removeEventListener('wheel',onWheel);viewport.removeEventListener('pointerdown',onDown);viewport.removeEventListener('pointermove',onMove);viewport.removeEventListener('pointerup',onUp);viewport.removeEventListener('pointercancel',onUp);window.removeEventListener('resize',resize);};
    state._mapApi={zoomAt,fit,focusPoint};
  }

  function renderSchedule(){
    const dates=['7月17日','7月18日','7月19日','7月20日'];
    const allTracks=[...new Set(state.events.map(e=>e.track))];
    const venues=[...new Set(state.events.map(e=>e.venue))];
    const dateCounts=countBy(state.events,'date');
    let list=state.events.filter(e=>e.date===state.schedule.date);
    if(state.schedule.track!=='all') list=list.filter(e=>e.track===state.schedule.track);
    if(state.schedule.venue!=='all') list=list.filter(e=>e.venue===state.schedule.venue);
    if(state.schedule.query){const q=normalize(state.schedule.query);list=list.filter(e=>eventSearchText(e).includes(q));}
    list.sort((a,b)=>toMinutes(a.time_start)-toMinutes(b.time_start)||a.name_cn.localeCompare(b.name_cn,'zh-CN'));
    const groups=groupBy(list,e=>e.time_start);
    const officialCount=state.events.filter(hasOfficialDetails).length;
    els.page.innerHTML=`
      <section class="schedule-summary">
        <div class="schedule-intro"><h2>从“密集日程表”变成可执行选择</h2><p>按日期、赛道、场馆和关键词筛选；个性化匹配只用于帮你选场，不会被当成论坛官方介绍。</p></div>
        <div class="mini-stat"><strong>${state.events.length}</strong><small>${escapeHtml(state.scheduleSource)}</small></div>
        <div class="mini-stat"><strong>${list.length}</strong><small>当前筛选场次</small></div>
        <div class="mini-stat"><strong>${officialCount}</strong><small>场已匹配官方详情</small></div>
      </section>
      <section class="source-disclosure" aria-label="日程来源说明">
        <div><strong>数据口径</strong><p>基础日程来自项目内置 Excel 的“${escapeHtml(forumSource.sheet||'完整175')}”工作表，共 ${state.events.length} 场，并随项目固定发布。官方简介、主办方、嘉宾和分议程只在存在可核验 WAIC 官方页面时展示，没有官方来源的场次不补写、不推测。</p></div>
        <div class="source-disclosure-actions"><a class="button secondary small" href="${escapeAttr(SCHEDULE_FILE_URL)}" download="${escapeAttr(forumSource.filename||'WAIC2026_论坛日程表.xlsx')}">下载日程表 Excel</a><a class="button secondary small" href="${escapeAttr(OFFICIAL_FORUM_URL)}" target="_blank" rel="noopener noreferrer">打开 WAIC 官方论坛页 ↗</a></div>
      </section>
      <div class="date-tabs">${dates.map(d=>`<button class="date-tab ${d===state.schedule.date?'active':''}" data-action="set-date" data-date="${d}"><strong>${d.replace('月',' / ').replace('日','')}</strong><small>${dateCounts[d]||0} 场论坛</small></button>`).join('')}</div>
      <div class="toolbar">
        <div class="search-box"><svg viewBox="0 0 8 8" shape-rendering="crispEdges"><path d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM1 2h1v1H1zM5 2h1v1H5zM1 3h1v1H1zM5 3h1v1H5zM2 4h3v1H2zM5 5h2v1H5zM6 6h2v1H6z"/></svg><input id="eventSearch" value="${escapeAttr(state.schedule.query)}" placeholder="搜论坛名称、场馆或赛道……" /></div>
        <select id="venueFilter" class="select-control"><option value="all">全部场馆</option>${venues.map(v=>`<option ${state.schedule.venue===v?'selected':''} value="${escapeAttr(v)}">${escapeHtml(v)}</option>`).join('')}</select>
        <button class="button primary small" data-action="smart-plan" data-date="${state.schedule.date}">智能排程</button>
      </div>
      <div class="track-filter"><button class="track-chip ${state.schedule.track==='all'?'active':''}" style="--track-color:#8d6fd1" data-action="set-track" data-track="all">全部赛道</button>${allTracks.map(t=>`<button class="track-chip ${state.schedule.track===t?'active':''}" style="--track-color:${trackColors[t]||'#8d6fd1'}" data-action="set-track" data-track="${escapeAttr(t)}">${escapeHtml(t)}</button>`).join('')}</div>
      <div class="timeline-list">${list.length?Object.entries(groups).map(([time,events])=>`<div class="time-block"><div class="time-label">${escapeHtml(time)}</div><div class="time-events">${events.map(renderEventCard).join('')}</div></div>`).join(''):`<div class="empty-panel">当前筛选没有论坛。换一个赛道或关键词试试。</div>`}</div>`;
  }

  function renderEventCard(e){
    const saved=state.savedEvents.has(e.id);const score=scoreEvent(e);const color=trackColors[e.track]||'#8d6fd1';const official=getOfficialRecord(e);
    return `<article class="event-card" style="--track-color:${color}" data-open-event="${e.id}"><button class="star-button ${saved?'active':''}" data-action="toggle-event" data-id="${e.id}">${saved?'★':'☆'}</button><div class="event-card-head"><span class="event-track">${escapeHtml(e.track)}</span><span class="source-badge ${official?'official':'table-only'}">${official?'官方详情':'日程表'}</span></div><h3>${escapeHtml(e.name_cn)}</h3><div class="event-meta"><span>${escapeHtml(e.time_start)}–${escapeHtml(e.time_end)}</span><span>📍 ${escapeHtml(e.venue)}</span><span>${escapeHtml(e.location_cn||'')}</span></div>${score.raw>0?`<div class="event-score">个性化匹配 ${score.display} · ${escapeHtml(score.shortReason)}</div>`:''}</article>`;
  }

  function renderPlan(){
    const eventList=state.events.filter(e=>state.savedEvents.has(e.id)).sort(sortEvents);
    const exhibitorList=exhibitors.filter(e=>state.savedExhibitors.has(e.id)).sort((a,b)=>a.hallId.localeCompare(b.hallId)||a.booth.localeCompare(b.booth));
    const eventGroups=groupBy(eventList,e=>e.date);
    const exhibitorGroups=groupBy(exhibitorList,e=>halls[e.hallId]?.title||e.venue);
    const conflicts=findConflicts(eventList);
    els.page.innerHTML=`
      <section class="plan-head-card"><div><h2>我的 WAIC 行动清单</h2><p>${eventList.length} 场论坛 · ${exhibitorList.length} 家展商 · ${conflicts.size?`${conflicts.size} 个时间冲突待处理`:'当前无时间冲突'}</p></div><div class="plan-head-actions"><button class="button secondary small" data-action="export-ics">导出日历 ICS</button><button class="button secondary small" data-action="print-plan">打印 / PDF</button><button class="button danger small" data-action="clear-plan">清空计划</button></div></section>
      <div class="plan-grid">
        <section class="plan-column"><div class="plan-column-head"><h3>论坛日程</h3><span class="category-tag">${eventList.length} 场</span></div><div class="plan-list">${eventList.length?Object.entries(eventGroups).map(([date,items])=>`<div class="day-divider">${escapeHtml(date)}</div>${items.map(e=>renderPlanEvent(e,conflicts.has(e.id))).join('')}`).join(''):'<div class="empty-panel">还没有收藏论坛。去“日程导航”加入感兴趣的场次。</div>'}</div></section>
        <section class="plan-column"><div class="plan-column-head"><h3>展商拜访</h3><span class="category-tag">${exhibitorList.length} 家</span></div><div class="plan-list">${exhibitorList.length?Object.entries(exhibitorGroups).map(([hall,items])=>`<div class="day-divider">${escapeHtml(hall)}</div>${items.map(renderPlanExhibitor).join('')}`).join(''):'<div class="empty-panel">还没有收藏展商。去“展馆地图”搜索并加入计划。</div>'}</div></section>
      </div>`;
  }

  function renderPlanEvent(e,conflict){
    return `<div class="plan-item" data-open-event="${e.id}"><div><h4>${escapeHtml(e.name_cn)}</h4><p>${escapeHtml(e.time_start)}–${escapeHtml(e.time_end)} · ${escapeHtml(e.venue)} · ${escapeHtml(e.location_cn||'')}</p>${conflict?'<div class="conflict">⚠ 与另一场已收藏论坛时间重叠，建议二选一或预留转场时间。</div>':''}</div><div class="plan-item-actions"><span class="event-track" style="--track-color:${trackColors[e.track]||'#8d6fd1'}">${escapeHtml(e.track)}</span><button class="remove-button" data-action="toggle-event" data-id="${e.id}">移除</button></div></div>`;
  }

  function renderPlanExhibitor(e){
    return `<div class="plan-item" data-open-exhibitor="${e.id}"><div><h4>${escapeHtml(e.shortName)}</h4><p>${escapeHtml(e.booth)} · ${escapeHtml(e.subcategory||e.category)}</p></div><div class="plan-item-actions"><button class="button secondary small" data-action="locate-exhibitor" data-id="${e.id}">地图</button><button class="remove-button" data-action="toggle-exhibitor" data-id="${e.id}">移除</button></div></div>`;
  }

  function handlePageClick(e){
    const actionEl=e.target.closest('[data-action]');
    const eventEl=e.target.closest('[data-open-event]');
    const exhibitorEl=e.target.closest('[data-open-exhibitor]');
    const viewLink=e.target.closest('[data-view-link]');
    if(viewLink){setView(viewLink.dataset.viewLink);return;}
    if(actionEl){e.stopPropagation();const a=actionEl.dataset.action;
      if(a==='open-profile') openProfile();
      if(a==='toggle-exhibitor') toggleSavedExhibitor(Number(actionEl.dataset.id));
      if(a==='toggle-event') toggleSavedEvent(Number(actionEl.dataset.id));
      if(a==='set-hall'){state.explore.hallId=actionEl.dataset.hall;state.explore.category='all';state.explore.query='';state.explore.selectedId=null;state.explore.focusSelected=false;renderExplore();}
      if(a==='select-exhibitor'){state.explore.selectedId=Number(actionEl.dataset.id);state.explore.focusSelected=true;renderExplore();setTimeout(()=>openExhibitor(Number(actionEl.dataset.id)),120);}
      if(a==='hotspot'){state.explore.selectedId=Number(actionEl.dataset.id);state.explore.focusSelected=true;renderExplore();setTimeout(()=>openExhibitor(Number(actionEl.dataset.id)),100);}
      if(a==='schematic-booth'){state.explore.selectedId=Number(actionEl.dataset.id);state.explore.focusSelected=true;renderExplore();setTimeout(()=>openExhibitor(Number(actionEl.dataset.id)),100);}
      if(a==='schematic-jump'){document.getElementById(actionEl.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'});}
      if(a==='schematic-reset') state._mapApi?.fit();
      if(a==='map-zoom-in') state._mapApi?.zoomAt(1.25);
      if(a==='map-zoom-out') state._mapApi?.zoomAt(.8);
      if(a==='map-reset') state._mapApi?.fit();
      if(a==='only-recommended'){const top=getRecommendedExhibitors(30).filter(x=>x.hallId===state.explore.hallId);if(top[0]){state.explore.selectedId=top[0].id;state.explore.query=top[0].shortName;state.explore.focusSelected=true;renderExplore();}}
      if(a==='sort-relevance') sortCurrentHallByRelevance();
      if(a==='set-date'){state.schedule.date=actionEl.dataset.date;renderSchedule();}
      if(a==='set-track'){state.schedule.track=actionEl.dataset.track;renderSchedule();}
      if(a==='smart-plan'){const date=actionEl.dataset.date||state.schedule.date;const chosen=buildSmartEventPlan(date,4,true);chosen.forEach(x=>state.savedEvents.add(x.id));saveSet(STORAGE.events,state.savedEvents);updatePlanBadge();showToast(`已加入 ${chosen.length} 场 ${date} 推荐论坛`);if(state.view==='plan')renderPlan();else render();}
      if(a==='locate-exhibitor') locateExhibitor(Number(actionEl.dataset.id));
      if(a==='export-ics') exportICS();
      if(a==='print-plan') window.print();
      if(a==='clear-plan'){if(confirm('确定清空全部收藏的论坛和展商吗？')){state.savedEvents.clear();state.savedExhibitors.clear();saveSet(STORAGE.events,state.savedEvents);saveSet(STORAGE.exhibitors,state.savedExhibitors);updatePlanBadge();renderPlan();}}
      return;
    }
    if(eventEl){openEvent(Number(eventEl.dataset.openEvent));return;}
    if(exhibitorEl){openExhibitor(Number(exhibitorEl.dataset.openExhibitor));return;}
  }

  function handlePageInput(e){
    if(e.target.id==='exhibitorSearch'){state.explore.query=e.target.value;debouncedRender('explore','exhibitorSearch',e.target.value);}
    if(e.target.id==='categoryFilter'){state.explore.category=e.target.value;state.explore.focusSelected=false;renderExplore();}
    if(e.target.id==='eventSearch'){state.schedule.query=e.target.value;debouncedRender('schedule','eventSearch',e.target.value);}
    if(e.target.id==='venueFilter'){state.schedule.venue=e.target.value;renderSchedule();}
  }

  let renderTimer=null;
  function debouncedRender(view,focusId,value){clearTimeout(renderTimer);renderTimer=setTimeout(()=>{if(state.view!==view)return;render();requestAnimationFrame(()=>{const input=document.getElementById(focusId);if(!input)return;input.focus({preventScroll:true});const pos=String(value??'').length;try{input.setSelectionRange(pos,pos);}catch(_){}});},180);}

  function handleDrawerClick(e){
    const a=e.target.closest('[data-drawer-action]');if(!a)return;
    const action=a.dataset.drawerAction,id=Number(a.dataset.id);
    if(action==='toggle-exhibitor'){toggleSavedExhibitor(id);openExhibitor(id);}
    if(action==='locate-exhibitor'){closeDrawer();locateExhibitor(id);}
    if(action==='toggle-event'){toggleSavedEvent(id);openEvent(id);}
    if(action==='copy-event-title'){
      const event=state.events.find(x=>Number(x.id)===id);if(!event)return;
      copyText(event.name_cn).then(ok=>showToast(ok?'已复制论坛名称，可到官方页面粘贴搜索':'复制失败，请手动选择标题'));
    }
    if(action==='official-lookup'){
      const event=state.events.find(x=>Number(x.id)===id);if(!event)return;
      const record=getOfficialRecord(event);const officialUrl=record?.official_url||OFFICIAL_FORUM_URL;const popup=window.open(officialUrl,'_blank');if(popup)popup.opener=null;
      copyText(event.name_cn).then(ok=>showToast(ok?(record?'已打开该场官方详情':'已复制论坛名称并打开 WAIC 官方论坛页'):'已打开官网；请手动复制论坛名称搜索'));
      if(!popup) showToast('浏览器拦截了新页面，请允许弹窗后重试');
    }
  }

  function openExhibitor(id){
    const e=exhibitors.find(x=>x.id===id);if(!e)return;
    const saved=state.savedExhibitors.has(id),score=scoreExhibitor(e);
    const nameParts=e.name.split('/');
    els.drawerType.textContent='展商详情';
    els.drawerContent.innerHTML=`<h2 class="detail-title">${escapeHtml(nameParts[0].trim())}</h2>${nameParts[1]?`<p class="detail-en">${escapeHtml(nameParts.slice(1).join('/').trim())}</p>`:''}
      <div class="detail-pills"><span class="detail-pill">${escapeHtml(e.category)}</span><span class="detail-pill orange">匹配度 ${score.display}</span></div>
      <div class="detail-grid"><div class="detail-stat"><small>展位</small><strong>${escapeHtml(e.booth)}</strong></div><div class="detail-stat"><small>展厅</small><strong>${escapeHtml(halls[e.hallId]?.title||e.venue)}</strong></div><div class="detail-stat"><small>细分领域</small><strong>${escapeHtml(e.subcategory||'—')}</strong></div><div class="detail-stat"><small>注册地点</small><strong>${escapeHtml(e.registered||'—')}</strong></div></div>
      <div class="detail-section"><h3>为什么适合你</h3><p>${escapeHtml(score.reason)}</p></div>
      <div class="detail-section"><h3>主营业务</h3><p>${escapeHtml(e.business||'暂无信息')}</p></div>
      <div class="detail-section"><h3>最新融资 / 资本动态</h3><p>${escapeHtml(e.funding||'暂无公开信息')}</p></div>
      <div class="detail-section"><h3>投资 / 股东信息</h3><p>${escapeHtml(e.investors||'暂无公开信息')}</p></div>
      <div class="detail-actions"><button class="button primary" data-drawer-action="toggle-exhibitor" data-id="${id}">${saved?'★ 已加入计划':'☆ 加入拜访计划'}</button><button class="button secondary" data-drawer-action="locate-exhibitor" data-id="${id}">⌖ 在平面图定位</button></div>`;
    openDrawer();
  }

  function openEvent(id){
    const e=state.events.find(x=>Number(x.id)===Number(id));if(!e)return;
    const saved=state.savedEvents.has(Number(id)),score=scoreEvent(e),color=trackColors[e.track]||'#8d6fd1';
    const official=getOfficialRecord(e);const hasOfficial=Boolean(official);const officialUrl=official?.official_url||OFFICIAL_FORUM_URL;
    els.drawerType.textContent='论坛详情';
    els.drawerContent.innerHTML=`<h2 class="detail-title">${escapeHtml(e.name_cn)}</h2>${e.name_en?`<p class="detail-en">${escapeHtml(e.name_en)}</p>`:''}
      <div class="detail-pills"><span class="detail-pill" style="background:${hexToSoft(color)};color:${color}">${escapeHtml(e.track)}</span><span class="source-badge ${hasOfficial?'official':'table-only'}">${hasOfficial?'已匹配官方详情':'仅日程表字段'}</span></div>
      <div class="detail-quick-actions">${hasOfficial?`<a class="button secondary small" href="${escapeAttr(officialUrl)}" target="_blank" rel="noopener noreferrer">打开该场官方详情 ↗</a>`:`<button class="button secondary small" data-drawer-action="official-lookup" data-id="${e.id}">打开官方论坛页 ↗</button>`}<button class="button ghost small" data-drawer-action="copy-event-title" data-id="${e.id}">复制论坛名称</button><a class="button ghost small" href="${escapeAttr(SCHEDULE_FILE_URL)}" download="${escapeAttr(forumSource.filename||'WAIC2026_论坛日程表.xlsx')}">下载源表</a></div>
      <div class="detail-source-banner"><strong>严格数据模式</strong><p>中英文名称、日期、时间、地点、场馆和赛道来自项目内置 Excel。官方简介、主办方、嘉宾和分议程仅在可核验官方来源存在时显示；本工具不会根据标题生成或推测论坛事实。</p></div>
      <div class="detail-grid"><div class="detail-stat"><small>日期</small><strong>${escapeHtml(e.date)}</strong></div><div class="detail-stat"><small>时间</small><strong>${escapeHtml(e.time_start)}–${escapeHtml(e.time_end)}</strong></div><div class="detail-stat"><small>场馆</small><strong>${escapeHtml(e.venue)}</strong></div><div class="detail-stat"><small>具体地点</small><strong>${escapeHtml(e.location_cn||'—')}</strong></div></div>
      ${hasOfficial?renderOfficialForumDetails(official):`<section class="official-missing-state"><span class="official-missing-icon">○</span><div><h3>官方详情暂未匹配</h3><p>当前只展示 Excel 中已有的日程字段。尚未核验到该场稳定的 WAIC 官方详情链接或官方简介，因此不补写介绍、嘉宾和分议程。</p><div class="detail-actions"><button class="button primary" data-drawer-action="official-lookup" data-id="${e.id}">复制名称并打开官方论坛页 ↗</button><a class="button secondary" href="${escapeAttr(SCHEDULE_FILE_URL)}" download="${escapeAttr(forumSource.filename||'WAIC2026_论坛日程表.xlsx')}">下载本地日程表</a></div></div></section>`}
      <div class="detail-section"><h3>个性化匹配 <span class="section-note">工具计算，非官方信息</span></h3><p>${escapeHtml(score.reason)}</p></div>
      <div class="official-link-card"><h3>信息核验入口</h3><p>${hasOfficial?'本场已经绑定可核验的 WAIC 官方页面；官方页面内容优先于本地日程表。':'WAIC 官方论坛列表可用于查看主办方后续发布；如官方新增或调整场次，以官网为准。'}</p><div class="detail-actions"><a class="button ${hasOfficial?'primary':'secondary'}" href="${escapeAttr(officialUrl)}" target="_blank" rel="noopener noreferrer">${hasOfficial?'打开该场官方详情':'打开 WAIC 官方论坛页'} ↗</a><button class="button secondary" data-drawer-action="copy-event-title" data-id="${e.id}">复制论坛名称</button></div></div>
      <div class="detail-actions detail-actions-sticky"><button class="button primary" data-drawer-action="toggle-event" data-id="${e.id}">${saved?'★ 已加入日程':'☆ 收藏到我的日程'}</button></div>`;
    openDrawer();
  }

  function openDrawer(){els.detailDrawer.classList.add('open');els.detailDrawer.setAttribute('aria-hidden','false');els.drawerBackdrop.hidden=false;}
  function closeDrawer(){els.detailDrawer.classList.remove('open');els.detailDrawer.setAttribute('aria-hidden','true');els.drawerBackdrop.hidden=true;}

  function locateExhibitor(id){
    const e=exhibitors.find(x=>x.id===id);if(!e)return;
    state.explore.hallId=e.hallId;state.explore.selectedId=id;state.explore.query='';state.explore.category='all';state.explore.focusSelected=true;setView('explore');
    setTimeout(()=>{document.querySelector(`[data-action="select-exhibitor"][data-id="${id}"]`)?.scrollIntoView({block:'center',behavior:'smooth'});},200);
  }

  function toggleSavedExhibitor(id){
    if(state.savedExhibitors.has(id)){state.savedExhibitors.delete(id);showToast('已从拜访计划移除');}else{state.savedExhibitors.add(id);showToast('已加入展商拜访计划');}
    saveSet(STORAGE.exhibitors,state.savedExhibitors);updatePlanBadge();render();
  }
  function toggleSavedEvent(id){
    if(state.savedEvents.has(id)){state.savedEvents.delete(id);showToast('已从日程移除');}else{state.savedEvents.add(id);showToast('已加入我的日程');}
    saveSet(STORAGE.events,state.savedEvents);updatePlanBadge();render();
  }
  function updatePlanBadge(){const n=state.savedEvents.size+state.savedExhibitors.size;els.planBadge.hidden=!n;els.planBadge.textContent=n;}

  function openProfile(){draftProfile=JSON.parse(JSON.stringify(state.profile));renderProfileOptions();els.profileModal.hidden=false;}
  function closeProfile(){els.profileModal.hidden=true;}
  function renderProfileOptions(){
    els.roleOptions.innerHTML=roles.map(r=>`<button class="option-card ${draftProfile.role===r.id?'selected':''}" data-profile-role="${r.id}"><strong>${r.icon} ${escapeHtml(r.label)}</strong><small>${escapeHtml(r.desc)}</small></button>`).join('');
    els.interestOptions.innerHTML=interests.map(i=>`<button class="choice-chip ${draftProfile.interests.includes(i.id)?'selected':''}" data-profile-interest="${i.id}">${i.icon} ${escapeHtml(i.label)}</button>`).join('');
    els.goalOptions.innerHTML=goals.map(g=>`<button class="option-card ${draftProfile.goals.includes(g.id)?'selected':''}" data-profile-goal="${g.id}"><strong>${escapeHtml(g.label)}</strong><small>${escapeHtml(g.desc)}</small></button>`).join('');
    els.roleOptions.querySelectorAll('[data-profile-role]').forEach(b=>b.onclick=()=>{draftProfile.role=b.dataset.profileRole;renderProfileOptions();});
    els.interestOptions.querySelectorAll('[data-profile-interest]').forEach(b=>b.onclick=()=>{const id=b.dataset.profileInterest;const s=new Set(draftProfile.interests);s.has(id)?s.delete(id):s.add(id);draftProfile.interests=[...s].slice(0,6);renderProfileOptions();});
    els.goalOptions.querySelectorAll('[data-profile-goal]').forEach(b=>b.onclick=()=>{const id=b.dataset.profileGoal;const s=new Set(draftProfile.goals);s.has(id)?s.delete(id):s.add(id);draftProfile.goals=[...s].slice(0,3);renderProfileOptions();});
  }
  function saveProfile(){
    if(!draftProfile.interests.length){showToast('请至少选择一个兴趣方向');return;}
    if(!draftProfile.goals.length) draftProfile.goals=['learn'];
    state.profile=JSON.parse(JSON.stringify(draftProfile));localStorage.setItem(STORAGE.profile,JSON.stringify(state.profile));updateProfileChrome();closeProfile();render();showToast('兴趣画像已更新，推荐已重新计算');
  }
  function updateProfileChrome(){
    const r=getRole();const selected=getSelectedInterests();els.profileRoleLabel.textContent=r.label;els.profileInterestLabel.textContent=selected.slice(0,2).map(x=>x.label).join(' · ')+(selected.length>2?` +${selected.length-2}`:'');els.profileAvatar.textContent=r.icon;
  }
  function getRole(){return roles.find(r=>r.id===state.profile.role)||roles[1];}
  function getSelectedInterests(){return interests.filter(i=>state.profile.interests.includes(i.id));}

  function scoreExhibitor(e){
    const text=normalize([e.name,e.category,e.subcategory,e.business,e.funding].join(' '));let raw=0;const hits=[];
    for(const i of getSelectedInterests()){
      let hit=0;if(i.categories.includes(e.category)) hit+=5;if(i.keywords.some(k=>text.includes(normalize(k)))) hit+=4;
      if(hit){raw+=hit;hits.push(i.label);}
    }
    const role=state.profile.role,goalSet=new Set(state.profile.goals);
    if(role==='tech' && /算法|模型|芯片|算力|开源|数据库/.test(e.category+e.subcategory+e.business)) raw+=3;
    if(role==='product' && /应用|产品|智能体|终端|平台|软件/.test(e.business)) raw+=3;
    if(role==='investor' && e.funding && !/未公开|暂无/.test(e.funding)) raw+=4;
    if(role==='industry' && /行业AI应用|企业服务|机器人|智能网联汽车/.test(e.category)) raw+=4;
    if(role==='media' && (e.featured||/AIGC|内容|视频|媒体/.test(e.business))) raw+=3;
    if(role==='student' && /研究|教育|开源|算法/.test(e.business+e.subcategory)) raw+=3;
    if(goalSet.has('invest') && e.funding && !/未公开/.test(e.funding)) raw+=3;
    if(goalSet.has('product') && /机器人|终端|应用|产品|汽车/.test(e.business+e.category)) raw+=3;
    if(goalSet.has('partner') && /企业|行业|解决方案|平台|服务/.test(e.business)) raw+=2;
    if(e.featured) raw+=2;
    const display=clamp(Math.round(56+raw*1.75),56,98);
    const reason=hits.length?`匹配你的「${[...new Set(hits)].slice(0,3).join('」「')}」方向；${e.featured?'属于重点/头部展商，':''}主营 ${shorten(e.business,58)}。`:`与当前画像匹配度一般，但可作为 ${e.subcategory||e.category} 的补充观察样本。`;
    return {raw,display,reason};
  }

  function scoreEvent(e){
    const text=normalize([e.name_cn,e.name_en,e.track].join(' '));let raw=0;const hits=[];
    for(const i of getSelectedInterests()){
      let hit=0;if(i.tracks.includes(e.track))hit+=6;if(i.keywords.some(k=>text.includes(normalize(k))))hit+=4;
      if(hit){raw+=hit;hits.push(i.label);}
    }
    const role=state.profile.role,goalSet=new Set(state.profile.goals);
    if(role==='tech' && /大模型|算力|芯片|前沿|科学|架构|agent|模型/.test(text))raw+=3;
    if(role==='product' && /应用|产品|商业|智能体|产业|消费/.test(text))raw+=3;
    if(role==='investor' && /投资|融资|创业|企业家|商业化|产业生态/.test(text))raw+=4;
    if(role==='industry' && /工业|制造|企业|产业|供应链|物流/.test(text))raw+=4;
    if(role==='media' && /思想者|主论坛|内容|影视|女性|青年|全球/.test(text))raw+=3;
    if(role==='student' && /青年|教育|学术|研讨会|科学|数学/.test(text))raw+=3;
    if(goalSet.has('learn') && /前沿|论坛|学术|科学|架构|趋势/.test(text))raw+=2;
    if(goalSet.has('content') && /思想者|主论坛|全球|未来|人物|青年/.test(text))raw+=2;
    if(goalSet.has('invest') && /投资|融资|创业|产业生态/.test(text))raw+=3;
    const display=clamp(Math.round(56+raw*1.75),56,98);
    const shortReason=hits.length?`命中 ${[...new Set(hits)].slice(0,2).join('、')}`:'补充视角';
    const reason=hits.length?`赛道和主题命中你的「${[...new Set(hits)].slice(0,3).join('」「')}」兴趣；时间为 ${e.date} ${e.time_start}，地点在 ${e.venue}。`:`作为跨领域补充论坛，可用于拓宽信息面；地点在 ${e.venue}。`;
    return {raw,display,shortReason,reason};
  }

  function getRecommendedExhibitors(n=6){
    const sorted=[...exhibitors].map(e=>({e,s:scoreExhibitor(e).raw})).sort((a,b)=>b.s-a.s||b.e.featured-a.e.featured);
    const seen=new Set(),out=[];
    for(const x of sorted){const key=x.e.name.split('/')[0].trim();if(seen.has(key))continue;seen.add(key);out.push(x.e);if(out.length>=n)break;}
    return out;
  }
  function getRecommendedEvents(n=6){return [...state.events].sort((a,b)=>scoreEvent(b).raw-scoreEvent(a).raw||sortEvents(a,b)).slice(0,n);}
  function bestPlanningDay(){
    const dates=['7月18日','7月19日','7月20日'];let best=dates[0],score=-1;
    for(const d of dates){const s=state.events.filter(e=>e.date===d).reduce((t,e)=>t+scoreEvent(e).raw,0);if(s>score){score=s;best=d;}}
    return best;
  }
  function buildSmartEventPlan(date,max=4,toast=false){
    const candidates=state.events.filter(e=>e.date===date).sort((a,b)=>scoreEvent(b).raw-scoreEvent(a).raw||toMinutes(a.time_start)-toMinutes(b.time_start));
    const chosen=[];
    for(const e of candidates){if(chosen.length>=max)break;const conflict=chosen.some(c=>eventsConflictWithTravel(c,e));if(!conflict)chosen.push(e);}
    chosen.sort(sortEvents);if(toast&&chosen.length)showToast(`已生成 ${date} 的 ${chosen.length} 场无冲突路线`);return chosen;
  }
  function routeExplanation(route){
    const venues=[...new Set(route.map(e=>e.venue))];return venues.length===1?`全部安排在 ${venues[0]}，转场成本最低。建议提前 20–30 分钟到场并预留安检。`:`覆盖 ${venues.join('、')}。系统已避开时间重叠，但跨场馆建议至少预留 35–55 分钟。`;
  }

  function sortCurrentHallByRelevance(){
    const list=exhibitors.filter(e=>e.hallId===state.explore.hallId).sort((a,b)=>scoreExhibitor(b).raw-scoreExhibitor(a).raw);if(list[0]){state.explore.selectedId=list[0].id;state.explore.query='';state.explore.category='all';state.explore.focusSelected=true;renderExplore();showToast('已按你的兴趣匹配度定位到首选展商');}
  }

  function downloadScheduleWorkbook(){
    const a=document.createElement('a');a.href=SCHEDULE_FILE_URL;a.download=forumSource.filename||'WAIC2026_论坛日程表.xlsx';document.body.appendChild(a);a.click();a.remove();showToast(`已下载 ${state.events.length} 场论坛日程表`);
  }

  function setScheduleStatus(status,text){els.syncDot.className='status-dot'+(status==='loading'?' loading':status==='error'?' error':'');els.syncText.textContent=text;}

  function openSearch(){els.searchModal.hidden=false;els.globalSearchInput.value='';renderGlobalSearch();setTimeout(()=>els.globalSearchInput.focus(),50);}
  function closeSearch(){els.searchModal.hidden=true;}
  function renderGlobalSearch(){
    const q=normalize(els.globalSearchInput.value);let ex=[],ev=[];
    if(q){ex=exhibitors.filter(e=>exhibitorSearchText(e).includes(q)).slice(0,8);ev=state.events.filter(e=>eventSearchText(e).includes(q)).slice(0,8);}
    else{ex=getRecommendedExhibitors(5);ev=getRecommendedEvents(5);}
    els.globalSearchResults.innerHTML=`<div class="search-group-title">展商</div>${ex.map(e=>`<button class="search-result" data-search-exhibitor="${e.id}"><span class="search-result-icon">展</span><span><h4>${escapeHtml(e.shortName)}</h4><p>${escapeHtml(e.booth)} · ${escapeHtml(e.subcategory||e.category)}</p></span><aside>${escapeHtml(halls[e.hallId]?.label||e.venue)}</aside></button>`).join('')||'<div class="empty-panel">没有匹配展商</div>'}<div class="search-group-title">论坛</div>${ev.map(e=>`<button class="search-result" data-search-event="${e.id}"><span class="search-result-icon">会</span><span><h4>${escapeHtml(e.name_cn)}</h4><p>${escapeHtml(e.date)} ${escapeHtml(e.time_start)} · ${escapeHtml(e.venue)}</p></span><aside>${escapeHtml(e.track)}</aside></button>`).join('')||'<div class="empty-panel">没有匹配论坛</div>'}`;
    els.globalSearchResults.querySelectorAll('[data-search-exhibitor]').forEach(b=>b.onclick=()=>{closeSearch();openExhibitor(Number(b.dataset.searchExhibitor));});
    els.globalSearchResults.querySelectorAll('[data-search-event]').forEach(b=>b.onclick=()=>{closeSearch();openEvent(Number(b.dataset.searchEvent));});
  }

  function findConflicts(events){
    const set=new Set();for(let i=0;i<events.length;i++)for(let j=i+1;j<events.length;j++){if(events[i].date===events[j].date&&timeOverlap(events[i],events[j])){set.add(events[i].id);set.add(events[j].id);}}return set;
  }
  function eventsConflictWithTravel(a,b){
    if(a.date!==b.date)return false;const [first,second]=toMinutes(a.time_start)<=toMinutes(b.time_start)?[a,b]:[b,a];const travel=first.venue===second.venue?15:travelMinutes(first.venue,second.venue);return toMinutes(first.time_end)+travel>toMinutes(second.time_start);
  }
  function timeOverlap(a,b){return Math.max(toMinutes(a.time_start),toMinutes(b.time_start))<Math.min(toMinutes(a.time_end),toMinutes(b.time_end));}
  function travelMinutes(a,b){if(a===b)return 10;const expo=/世博/.test(a)&&/世博/.test(b);if(expo)return 15;if((/世博/.test(a)&&/西岸/.test(b))||(/西岸/.test(a)&&/世博/.test(b)))return 35;if(/张江/.test(a)||/张江/.test(b))return 55;return 45;}

  function exportICS(){
    const events=state.events.filter(e=>state.savedEvents.has(e.id)).sort(sortEvents);if(!events.length){showToast('请先收藏至少一场论坛');return;}
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//WAIC Lens//WAIC 2026//ZH-CN','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
    for(const e of events){const date=eventDateISO(e.date).replaceAll('-','');lines.push('BEGIN:VEVENT',`UID:waic-${e.id}@waic-lens`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}`,`DTSTART:${date}T${e.time_start.replace(':','')}00`,`DTEND:${date}T${e.time_end.replace(':','')}00`,`SUMMARY:${icsEscape(e.name_cn)}`,`LOCATION:${icsEscape(`${e.venue} ${e.location_cn||''}`)}`,`DESCRIPTION:${icsEscape(`${e.track}｜基础日程来自项目内置 Excel；官方详情以 WAIC 官方论坛页为准：${OFFICIAL_FORUM_URL}`)}`,'END:VEVENT');}
    lines.push('END:VCALENDAR');downloadBlob(lines.join('\r\n'),'WAIC2026-我的日程.ics','text/calendar;charset=utf-8');showToast('ICS 日历文件已导出');
  }

  function getBoothPosition(e){
    const key=normalizeBoothCode(e.booth);
    const anchor=boothAnchors[e.hallId]?.[key];
    if(Array.isArray(anchor)) return {x:anchor[0],y:anchor[1],quality:'calibrated',positionLabel:'平面图校准点位'};

    let pos=null;
    if(e.hallId==='expo-h1') pos=positionExpoH1(key);
    if(e.hallId==='expo-h2') pos=positionExpoH2(key);
    if(e.hallId==='expo-h3') pos=positionExpoH3(key);
    if(e.hallId==='westbund-x1') pos=positionWestBund(key);
    if(e.hallId==='zhangjiang-z1') pos=positionZhangjiangZ1(key);
    if(e.hallId==='zhangjiang-z2') pos=positionZhangjiangZ2(key);
    if(!pos){
      const fallback={
        'expo-h1':[50,82],'expo-h2':[50,55],'expo-h3':[65,52],
        'westbund-x1':[50,55],'zhangjiang-z1':[50,55],'zhangjiang-z2':[50,55]
      }[e.hallId]||[50,50];
      pos={x:fallback[0],y:fallback[1],positionLabel:'展位编码格式待核对'};
    }
    return {x:clamp(pos.x,7,93),y:clamp(pos.y,12,94),quality:'inferred',positionLabel:pos.positionLabel||'按展位编码分区推算'};
  }

  function positionExpoH1(code){
    if(/H1-D109\s*区域/.test(code)) return {x:16,y:84,positionLabel:'D 区 · H1-D109 联合展区'};
    const m=code.match(/^H1-([A-D])(\d+)$/);
    if(!m){
      if(/^H1-\d+$/.test(code)) return {x:46,y:84,positionLabel:'H1 编码待核对'};
      return null;
    }
    const zone=m[1],num=Number(m[2]),block=Math.max(1,Math.floor(num/100)),suffix=num%100||1;
    const x=piecewise(suffix,[[1,83],[5,76],[10,65],[15,55],[20,45],[25,35],[30,25],[38,15]]);
    const rows={
      A:[[1,17],[4,17],[5,23],[7,23],[8,27],[12,30]],
      B:[[1,36],[3,38],[4,39],[6,42],[8,44],[11,46]],
      C:[[1,55],[3,57],[4,59],[5,62],[7,68],[12,70]],
      D:[[1,75],[5,80],[7,83],[9,86],[13,91]]
    };
    return {x,y:piecewise(block,rows[zone]),positionLabel:`${zone} 区 · 编码第 ${block} 组`};
  }

  function positionExpoH2(code){
    const m=code.match(/^H2-([A-E])(\d+)$/);if(!m)return null;
    const zone=m[1],num=Number(m[2]),block=Math.max(1,Math.floor(num/100)),suffix=num%100||1;
    const x=piecewise(suffix,[[1,20],[5,28],[9,39],[13,48],[17,58],[21,68],[28,82]]);
    const rows={
      A:[[1,18],[3,20],[5,22],[6,23]],
      B:[[1,30],[4,35],[5,36],[8,40]],
      C:[[1,46],[4,50],[6,54],[8,57],[10,60],[12,63],[14,65]],
      D:[[1,72],[5,79]],
      E:[[1,86],[5,89],[8,92]]
    };
    return {x,y:piecewise(block,rows[zone]),positionLabel:`${zone} 区 · 编码第 ${block} 组`};
  }

  function positionExpoH3(code){
    const m=code.match(/^H3-([A-E])(\d+)$/);
    if(!m){
      if(/^H3-\d+$/.test(code)) return {x:60,y:47,positionLabel:'H3 编码待核对'};
      return null;
    }
    const zone=m[1],num=Number(m[2]),block=Math.max(1,Math.floor(num/100)),suffix=num%100||1;
    const x=piecewise(suffix,[[1,43],[5,49],[9,56],[13,64],[17,71],[22,82],[27,91]]);
    const rows={
      A:[[1,17],[2,20],[3,23],[4,26],[5,29]],
      B:[[1,31],[2,33],[3,35]],
      C:[[1,39],[2,44],[3,47],[4,50],[5,53],[6,56]],
      D:[[1,59],[2,62],[3,64],[4,66]],
      E:[[1,72],[2,76],[3,80],[4,84],[5,89]]
    };
    return {x,y:piecewise(block,rows[zone]),positionLabel:`${zone} 区 · 编码第 ${block} 组`};
  }

  function positionWestBund(code){
    let m=code.match(/^X1([A-D])-(\d+)-(\d+)$/);
    if(m){
      const zone=m[1],base=Number(m[2]),sub=Number(m[3]);
      if(zone==='A'&&base===501) return {x:piecewise(sub,[[1,10],[3,21],[5,32],[7,43],[9,54]]),y:82,positionLabel:`A 区 · 501 联合展位 ${String(sub).padStart(2,'0')}`};
      if(zone==='C'&&base===511){
        const col=(sub-1)%4,row=Math.floor((sub-1)/4);
        return {x:74+col*4.4,y:57.5+row*4.8,positionLabel:`C 区 · 511 联合展位 ${String(sub).padStart(2,'0')}`};
      }
    }
    m=code.match(/^X1([A-D])-(\d+)$/);if(!m)return null;
    const zone=m[1],num=Number(m[2]),row=Math.max(1,Math.floor(num/100)),suffix=num%100||1;
    const bounds={A:[15,30],B:[36,60],C:[68,91],D:[82,92]}[zone];
    const x=piecewise(suffix,[[1,bounds[0]],[5,(bounds[0]+bounds[1])/2],[9,bounds[1]]]);
    const y=piecewise(row,[[1,29],[3,40],[5,55],[6,61],[7,68],[8,73],[9,78]]);
    return {x,y,positionLabel:`${zone} 区 · 第 ${row} 排`};
  }

  function positionZhangjiangZ1(code){
    const m=code.match(/^Z1([A-C])-(\d+)$/);if(!m)return null;
    const zone=m[1],num=Number(m[2]),block=Math.floor(num/100),suffix=num%100||1;
    const x=piecewise(suffix,[[1,88],[3,80],[5,72],[7,65],[10,53],[12,43],[15,30],[18,17],[19,12]]);
    const rows={
      A:[[0,15],[1,15],[3,24],[4,26],[6,34]],
      B:[[1,48],[4,57],[5,59]],
      C:[[1,71],[5,82],[8,91]]
    };
    return {x,y:piecewise(block,rows[zone]),positionLabel:`${zone} 区 · 编码第 ${block||1} 组`};
  }

  function positionZhangjiangZ2(code){
    const m=code.match(/^Z2([AB])-(\d+)$/);if(!m)return null;
    const zone=m[1],num=Number(m[2]),row=Math.max(1,Math.floor(num/100)),suffix=num%100||1;
    const cols=zone==='A'?[[1,11],[3,19],[7,34],[9,43],[10,46]]:[[1,55],[3,63],[7,78],[9,87],[10,91]];
    const y=piecewise(row,[[1,27],[2,39],[3,51],[4,62],[5,74],[6,88],[8,80]]);
    return {x:piecewise(suffix,cols),y,positionLabel:`${zone} 区 · 第 ${row} 排`};
  }

  function piecewise(value,pairs){
    if(!pairs?.length)return 50;
    const sorted=pairs.slice().sort((a,b)=>a[0]-b[0]);
    if(value<=sorted[0][0])return sorted[0][1];
    if(value>=sorted[sorted.length-1][0])return sorted[sorted.length-1][1];
    for(let i=0;i<sorted.length-1;i++){
      const [x1,y1]=sorted[i],[x2,y2]=sorted[i+1];
      if(value>=x1&&value<=x2){const t=(value-x1)/(x2-x1||1);return y1+(y2-y1)*t;}
    }
    return sorted[sorted.length-1][1];
  }

  function normalizeBoothCode(code){
    return String(code||'').trim().replace(/[\[\]]/g,'').replace(/\s+/g,' ').replace(/区域$/,' 区域').replace(/\s+区域$/,' 区域');
  }

  function naturalBoothCompare(a,b){
    return String(a).localeCompare(String(b),'zh-CN',{numeric:true,sensitivity:'base'});
  }

  function getOfficialRecord(e){
    if(!e)return null;
    const raw=officialForums[String(e.id)]||officialForums[e.id]||officialForums[e.name_cn];
    if(!raw||typeof raw!=='object')return null;
    const officialUrl=String(raw.official_url||raw.url||'').trim();
    if(officialUrl&&!isOfficialUrl(officialUrl))return null;
    const record={...raw,official_url:officialUrl};
    const hasPayload=Boolean(officialUrl||record.description||record.desc||record.organizer||record.organizers||record.speakers?.length||record.agenda?.length);
    return hasPayload?record:null;
  }

  function hasOfficialDetails(e){return Boolean(getOfficialRecord(e));}

  function isOfficialUrl(value){
    try{const host=new URL(value).hostname.toLowerCase();return host==='worldaic.com.cn'||host.endsWith('.worldaic.com.cn');}catch(_){return false;}
  }

  function renderOfficialForumDetails(record){
    const description=record.description||record.desc||'';
    const organizers=normalizeArray(record.organizers||record.organizer);
    const speakers=Array.isArray(record.speakers)?record.speakers:[];
    const agenda=Array.isArray(record.agenda)?record.agenda:[];
    const sections=[];
    if(description)sections.push(`<div class="detail-section official-detail-section"><h3>官方简介 <span class="section-note official-note">官方来源</span></h3><p>${escapeHtml(description)}</p></div>`);
    if(organizers.length)sections.push(`<div class="detail-section official-detail-section"><h3>主办 / 组织单位 <span class="section-note official-note">官方来源</span></h3><div class="official-value-list">${organizers.map(x=>`<span>${escapeHtml(typeof x==='string'?x:(x.name||''))}</span>`).join('')}</div></div>`);
    if(speakers.length)sections.push(`<div class="detail-section official-detail-section"><h3>官方嘉宾 <span class="section-note official-note">官方来源</span></h3><div class="official-speaker-list">${speakers.map(renderOfficialSpeaker).join('')}</div></div>`);
    if(agenda.length)sections.push(`<div class="detail-section official-detail-section"><h3>官方分议程 <span class="section-note official-note">官方来源</span></h3><ol class="official-agenda">${agenda.map(renderOfficialAgendaItem).join('')}</ol></div>`);
    if(record.source_title||record.verified_at)sections.push(`<div class="official-source-meta"><strong>核验记录</strong><span>${escapeHtml(record.source_title||'WAIC 官方论坛页面')}</span>${record.verified_at?`<span>核验日期：${escapeHtml(record.verified_at)}</span>`:''}</div>`);
    if(!sections.length)sections.push('<div class="official-missing-state compact"><div><h3>已匹配官方页面</h3><p>该记录只包含官方直达链接；请打开官方页面查看最新详情。</p></div></div>');
    return sections.join('');
  }

  function renderOfficialSpeaker(speaker){
    if(typeof speaker==='string')return `<div class="official-speaker"><strong>${escapeHtml(speaker)}</strong></div>`;
    const name=speaker?.name||speaker?.speechGuest||'—';const meta=[speaker?.company,speaker?.position].filter(Boolean).join(' · ');
    return `<div class="official-speaker"><strong>${escapeHtml(name)}</strong>${meta?`<span>${escapeHtml(meta)}</span>`:''}</div>`;
  }

  function renderOfficialAgendaItem(item){
    if(typeof item==='string')return `<li><div>${escapeHtml(item)}</div></li>`;
    const time=[item?.startTime||item?.time_start,item?.endTime||item?.time_end].filter(Boolean).join('–');
    const title=item?.speechTheme||item?.title||item?.name||'议程环节';
    const guest=item?.speechGuest||item?.guest||'';
    return `<li>${time?`<time>${escapeHtml(time)}</time>`:''}<div><strong>${escapeHtml(title)}</strong>${guest?`<span>${escapeHtml(guest)}</span>`:''}</div></li>`;
  }

  function normalizeArray(value){return Array.isArray(value)?value:(value?[value]:[]);}

  async function copyText(text){
    try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);return true;}}catch(_){ }
    try{const input=document.createElement('textarea');input.value=String(text||'');input.setAttribute('readonly','');input.style.position='fixed';input.style.opacity='0';document.body.appendChild(input);input.select();const ok=document.execCommand('copy');input.remove();return ok;}catch(_){return false;}
  }

  function categoryColor(category){const map={'大模型与生成式AI':'#8d6fd1','AI技术与算法':'#3f7fdc','算力·芯片·基础设施':'#2fa86e','机器人与智能硬件':'#e8595f','智能网联汽车':'#ef8f2a','行业AI应用':'#1ba39c','企业服务与营销':'#c65fc4','机构与平台':'#8a8296'};return map[category]||'#8d6fd1';}
  function hexToSoft(hex){const h=hex.replace('#','');if(h.length!==6)return'#f0e8fb';const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return `rgb(${Math.round(r+(255-r)*.88)},${Math.round(g+(255-g)*.88)},${Math.round(b+(255-b)*.88)})`;}
  function eventDateISO(date){const d=(date.match(/7月(\d+)日/)||[])[1]||'18';return `2026-07-${String(d).padStart(2,'0')}`;}
  function sortEvents(a,b){return a.date.localeCompare(b.date,'zh-CN')||toMinutes(a.time_start)-toMinutes(b.time_start);}
  function toMinutes(t){const [h,m]=String(t||'00:00').split(':').map(Number);return h*60+m;}
  function countBy(list,key){return list.reduce((o,x)=>{const k=typeof key==='function'?key(x):x[key];o[k]=(o[k]||0)+1;return o;},{});}
  function groupBy(list,fn){return list.reduce((o,x)=>{const k=fn(x);(o[k]||(o[k]=[])).push(x);return o;},{});}
  function normalize(s){return String(s||'').toLowerCase().replace(/\s+/g,'');}
  function exhibitorSearchText(e){return normalize([e.name,e.shortName,e.booth,e.category,e.subcategory,e.business,e.registered].join(' '));}
  function eventSearchText(e){const official=getOfficialRecord(e);return normalize([e.name_cn,e.name_en,e.track,e.venue,e.location_cn,official?.description,normalizeArray(official?.organizers||official?.organizer).map(x=>typeof x==='string'?x:x?.name).join(' '),Array.isArray(official?.speakers)?official.speakers.map(x=>typeof x==='string'?x:[x?.name,x?.company,x?.position].filter(Boolean).join(' ')).join(' '):''].join(' '));}
  function shorten(s,n){s=String(s||'');return s.length>n?s.slice(0,n)+'…':s;}
  function clamp(n,min,max){return Math.max(min,Math.min(max,n));}
  function hashString(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h>>>0);}
  function escapeHtml(s){return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  function escapeAttr(s){return escapeHtml(s).replace(/'/g,'&#39;');}
  function icsEscape(s){return String(s||'').replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');}
  function loadJSON(key,fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch{return fallback;}}
  function saveSet(key,set){localStorage.setItem(key,JSON.stringify([...set]));}
  function downloadBlob(content,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
  function showToast(text){clearTimeout(toastTimer);els.toast.textContent=text;els.toast.classList.add('show');toastTimer=setTimeout(()=>els.toast.classList.remove('show'),2200);}
})();
