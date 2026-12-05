(() => {
  const AI_TOOLS = [
    {name:'ChatGPT',cat:'Chat',desc:'General AI assistant for questions, writing, study and coding.',url:'https://chatgpt.com/',icon:'✦',style:'teal'},
    {name:'Google Gemini',cat:'Chat',desc:'Google AI assistant for everyday tasks and multimodal help.',url:'https://gemini.google.com/',icon:'✧',style:'blue'},
    {name:'Grok',cat:'Chat',desc:'AI assistant from xAI for conversation and research.',url:'https://grok.com/',icon:'𝕏',style:'pink'},
    {name:'Claude',cat:'Chat',desc:'AI assistant for writing, analysis, coding and long documents.',url:'https://claude.ai/',icon:'✺',style:'orange'},
    {name:'Microsoft Copilot',cat:'Chat',desc:'AI assistant for questions, web help and productivity.',url:'https://copilot.microsoft.com/',icon:'◉',style:'blue'},
    {name:'Perplexity',cat:'Research',desc:'AI search and research answers with linked sources.',url:'https://www.perplexity.ai/',icon:'⌕',style:'teal'},
    {name:'Meta AI',cat:'Chat',desc:'Meta assistant for questions, ideas and image generation features.',url:'https://www.meta.ai/',icon:'∞',style:'blue'},
    {name:'DeepSeek',cat:'Chat',desc:'AI chat for reasoning, mathematics and coding.',url:'https://chat.deepseek.com/',icon:'◈',style:'blue'},
    {name:'Mistral Le Chat',cat:'Chat',desc:'Multilingual AI assistant by Mistral AI.',url:'https://chat.mistral.ai/',icon:'M',style:'orange'},
    {name:'Qwen Chat',cat:'Chat',desc:'AI assistant for conversation, reasoning and creative tasks.',url:'https://chat.qwen.ai/',icon:'Q',style:'teal'},
    {name:'HuggingChat',cat:'Chat',desc:'Chat with a range of open AI models.',url:'https://huggingface.co/chat/',icon:'🤗',style:'orange'},
    {name:'Poe',cat:'Chat',desc:'Explore multiple AI chatbots from one interface.',url:'https://poe.com/',icon:'P',style:'pink'},
    {name:'You.com',cat:'Research',desc:'AI-powered search, research and productivity tools.',url:'https://you.com/',icon:'Y',style:'blue'},
    {name:'Kimi',cat:'Chat',desc:'AI assistant for research, documents and long-context tasks.',url:'https://www.kimi.com/',icon:'K',style:'teal'},
    {name:'Character.AI',cat:'Chat',desc:'Chat with community-created AI characters.',url:'https://character.ai/',icon:'◉',style:'pink'},
    {name:'Google AI Studio',cat:'Coding',desc:'Experiment with Google AI models and build prototypes.',url:'https://aistudio.google.com/',icon:'◇',style:'blue'},
    {name:'NotebookLM',cat:'Research',desc:'Ask questions about your sources and create summaries.',url:'https://notebooklm.google.com/',icon:'▤',style:'teal'},
    {name:'Elicit',cat:'Research',desc:'Find and analyse academic papers with AI assistance.',url:'https://elicit.com/',icon:'E',style:'orange'},
    {name:'Consensus',cat:'Research',desc:'Search scientific research and evidence-based answers.',url:'https://consensus.app/',icon:'∴',style:'teal'},
    {name:'SciSpace',cat:'Research',desc:'Read, explain and explore research papers.',url:'https://scispace.com/',icon:'S',style:'blue'},
    {name:'QuillBot',cat:'Writing',desc:'Paraphrase, summarise and improve writing.',url:'https://quillbot.com/',icon:'Q',style:'teal'},
    {name:'Grammarly',cat:'Writing',desc:'Check grammar, clarity, tone and writing quality.',url:'https://www.grammarly.com/',icon:'G',style:'green'},
    {name:'DeepL Write',cat:'Writing',desc:'Improve wording, grammar and style.',url:'https://www.deepl.com/write',icon:'D',style:'blue'},
    {name:'Wordtune',cat:'Writing',desc:'Rewrite and refine sentences and paragraphs.',url:'https://www.wordtune.com/',icon:'W',style:'pink'},
    {name:'Gamma',cat:'Image & design',desc:'Create presentations, documents and web pages with AI.',url:'https://gamma.app/',icon:'G',style:'pink'},
    {name:'Canva Magic Studio',cat:'Image & design',desc:'Design graphics and use AI features in Canva.',url:'https://www.canva.com/magic/',icon:'C',style:'blue'},
    {name:'Adobe Firefly',cat:'Image & design',desc:'Generate and edit images with Adobe Firefly.',url:'https://firefly.adobe.com/',icon:'✳',style:'orange'},
    {name:'Leonardo AI',cat:'Image & design',desc:'Create AI images, illustrations and creative assets.',url:'https://leonardo.ai/',icon:'L',style:'pink'},
    {name:'Ideogram',cat:'Image & design',desc:'Generate creative images and designs with text rendering.',url:'https://ideogram.ai/',icon:'I',style:'teal'},
    {name:'Recraft',cat:'Image & design',desc:'Create vector-style graphics, icons and illustrations.',url:'https://www.recraft.ai/',icon:'R',style:'orange'},
    {name:'Microsoft Designer',cat:'Image & design',desc:'Create images, invitations and social designs.',url:'https://designer.microsoft.com/',icon:'D',style:'blue'},
    {name:'Pixlr AI',cat:'Image & design',desc:'Browser-based photo editing and AI design tools.',url:'https://pixlr.com/',icon:'P',style:'pink'},
    {name:'Krea AI',cat:'Image & design',desc:'AI image creation, enhancement and creative workflows.',url:'https://www.krea.ai/',icon:'K',style:'teal'},
    {name:'Clipdrop',cat:'Image & design',desc:'Image cleanup, background removal and enhancement tools.',url:'https://clipdrop.co/',icon:'C',style:'orange'},
    {name:'Runway',cat:'Video',desc:'AI video generation and creative video editing.',url:'https://runwayml.com/',icon:'R',style:'pink'},
    {name:'Pika',cat:'Video',desc:'Generate and transform short videos with AI.',url:'https://pika.art/',icon:'P',style:'blue'},
    {name:'Kling AI',cat:'Video',desc:'Create AI videos from text and images.',url:'https://klingai.com/',icon:'K',style:'teal'},
    {name:'Luma Dream Machine',cat:'Video',desc:'Generate video clips from prompts and images.',url:'https://lumalabs.ai/dream-machine',icon:'L',style:'blue'},
    {name:'Hailuo AI',cat:'Video',desc:'AI video generation from text and images.',url:'https://hailuoai.video/',icon:'H',style:'pink'},
    {name:'InVideo AI',cat:'Video',desc:'Turn scripts and prompts into videos.',url:'https://invideo.io/',icon:'▶',style:'orange'},
    {name:'CapCut',cat:'Video',desc:'Video editor with AI-powered editing features.',url:'https://www.capcut.com/',icon:'剪',style:'teal'},
    {name:'VEED',cat:'Video',desc:'Online video editing, subtitles and AI tools.',url:'https://www.veed.io/',icon:'V',style:'blue'},
    {name:'HeyGen',cat:'Video',desc:'Create AI presenter and avatar videos.',url:'https://www.heygen.com/',icon:'H',style:'pink'},
    {name:'ElevenLabs',cat:'Audio',desc:'AI voice generation, dubbing and speech tools.',url:'https://elevenlabs.io/',icon:'♫',style:'orange'},
    {name:'Suno',cat:'Audio',desc:'Create songs and music from text prompts.',url:'https://suno.com/',icon:'♪',style:'pink'},
    {name:'Udio',cat:'Audio',desc:'AI music creation and song generation.',url:'https://www.udio.com/',icon:'♫',style:'blue'},
    {name:'Replit',cat:'Coding',desc:'Build and run apps in the browser with AI help.',url:'https://replit.com/',icon:'⌘',style:'orange'},
    {name:'Bolt',cat:'Coding',desc:'Build websites and apps by describing what you want.',url:'https://bolt.new/',icon:'ϟ',style:'teal'},
    {name:'Lovable',cat:'Coding',desc:'Create web applications through AI-assisted prompts.',url:'https://lovable.dev/',icon:'♡',style:'pink'},
    {name:'Cursor',cat:'Coding',desc:'AI-assisted code editor for software development.',url:'https://cursor.com/',icon:'⌁',style:'blue'}
  ];

  const IMAGE_TOOLS = [
    {name:'Photopea',cat:'Photo editor',desc:'Free browser-based image editor for PSD and common formats.',url:'https://www.photopea.com/',icon:'◩',style:'blue',free:'Free in browser'},
    {name:'Squoosh',cat:'Image compressor',desc:'Compress and compare image formats in your browser.',url:'https://squoosh.app/',icon:'◉',style:'teal',free:'Free'},
    {name:'iLoveIMG',cat:'Image toolkit',desc:'Compress, resize, crop, convert and edit images.',url:'https://www.iloveimg.com/',icon:'♡',style:'pink',free:'Free with limits'},
    {name:'Pixlr',cat:'Photo editor',desc:'Online photo editor, design tools and AI features.',url:'https://pixlr.com/',icon:'P',style:'pink',free:'Free with limits'},
    {name:'Adobe Express',cat:'Design',desc:'Quick online graphics, image edits and social designs.',url:'https://www.adobe.com/express/',icon:'✳',style:'orange',free:'Free plan'},
    {name:'Canva',cat:'Design',desc:'Templates and simple image editing for everyday designs.',url:'https://www.canva.com/',icon:'C',style:'blue',free:'Free plan'},
    {name:'TinyPNG',cat:'Image compressor',desc:'Compress PNG, JPG and WebP files online.',url:'https://tinypng.com/',icon:'▧',style:'green',free:'Free with limits'},
    {name:'remove.bg',cat:'Background removal',desc:'Remove image backgrounds automatically.',url:'https://www.remove.bg/',icon:'✂',style:'teal',free:'Free previews / limits'},
    {name:'Cleanup.pictures',cat:'Object removal',desc:'Remove unwanted objects from photos.',url:'https://cleanup.pictures/',icon:'⌫',style:'pink',free:'Free with limits'},
    {name:'Upscayl',cat:'Image upscaler',desc:'Free open-source image upscaler; desktop download required.',url:'https://upscayl.org/',icon:'↗',style:'orange',free:'Free app'},
    {name:'ImageResizer',cat:'Resize images',desc:'Resize and crop images online.',url:'https://imageresizer.com/',icon:'⤢',style:'blue',free:'Free'},
    {name:'EZGIF',cat:'GIF & image tools',desc:'Make and edit GIFs; resize, crop and convert images.',url:'https://ezgif.com/',icon:'GIF',style:'teal',free:'Free'}
  ];

  const PDF_TOOLS = [
    {name:'PDF24 Tools',cat:'PDF compressor',desc:'Compress, merge, split, convert and edit PDF files.',url:'https://tools.pdf24.org/en/compress-pdf',icon:'▤',style:'green',free:'Free'},
    {name:'iLovePDF',cat:'PDF compressor',desc:'Compress PDFs and use common PDF utilities.',url:'https://www.ilovepdf.com/compress_pdf',icon:'♡',style:'pink',free:'Free with limits'},
    {name:'Smallpdf',cat:'PDF compressor',desc:'Compress PDFs and convert common document formats.',url:'https://smallpdf.com/compress-pdf',icon:'S',style:'blue',free:'Free with limits'},
    {name:'Adobe Acrobat Online',cat:'PDF compressor',desc:'Compress PDF files using Adobe’s online tool.',url:'https://www.adobe.com/acrobat/online/compress-pdf.html',icon:'A',style:'orange',free:'Free online tool'},
    {name:'Sejda',cat:'PDF compressor',desc:'Compress, edit, split and convert PDFs online.',url:'https://www.sejda.com/compress-pdf',icon:'S',style:'teal',free:'Free with limits'},
    {name:'PDF2Go',cat:'PDF compressor',desc:'Compress and convert PDF documents.',url:'https://www.pdf2go.com/compress-pdf',icon:'2',style:'blue',free:'Free with limits'},
    {name:'PDFgear',cat:'PDF toolkit',desc:'PDF compressor, editor and converter tools.',url:'https://www.pdfgear.com/compress-pdf/',icon:'P',style:'pink',free:'Free tools'},
    {name:'Xodo',cat:'PDF compressor',desc:'Compress and manage PDF documents online.',url:'https://xodo.com/compress-pdf',icon:'X',style:'orange',free:'Free with limits'},
    {name:'AvePDF',cat:'PDF compressor',desc:'Online PDF compression and document tools.',url:'https://avepdf.com/compress-pdf',icon:'A',style:'teal',free:'Free with limits'},
    {name:'Online2PDF',cat:'PDF toolkit',desc:'Compress, convert, merge and edit PDF files.',url:'https://www.online2pdf.com/compress-pdf',icon:'2',style:'blue',free:'Free'}
  ];

  const MOVIE_SITES = [
    {name:'YouTube',cat:'Official movie channels',desc:'Find films from official studio and rights-holder channels; free titles vary.',url:'https://www.youtube.com/',icon:'▶',style:'pink',free:'Selected films free'},
    {name:'Amazon Prime Video',cat:'Movies & series',desc:'Movies and series; some Amazon MX Player content is moving into Prime Video.',url:'https://www.primevideo.com/',icon:'▶',style:'blue',free:'Free + subscription'},
    {name:'JioHotstar',cat:'Indian & international',desc:'Films, series, sports and regional entertainment.',url:'https://www.jiohotstar.com/',icon:'J',style:'blue',free:'Plans / offers vary'},
    {name:'Netflix',cat:'Movies & series',desc:'Indian and international films, series and originals.',url:'https://www.netflix.com/in/',icon:'N',style:'pink',free:'Subscription'},
    {name:'ZEE5',cat:'Indian & regional',desc:'Indian movies, television, originals and regional catalogues.',url:'https://www.zee5.com/',icon:'Z',style:'orange',free:'Free section + plans'},
    {name:'SonyLIV',cat:'Indian & regional',desc:'Movies, Sony shows, originals and sports content.',url:'https://www.sonyliv.com/',icon:'S',style:'blue',free:'Selected free + plans'},
    {name:'aha',cat:'Telugu & Tamil',desc:'Telugu and Tamil movies, shows and originals.',url:'https://www.aha.video/',icon:'A',style:'orange',free:'Selected offers + plans'},
    {name:'Sun NXT',cat:'South Indian cinema',desc:'Tamil, Telugu, Malayalam and Kannada entertainment.',url:'https://www.sunnxt.com/',icon:'☀',style:'orange',free:'Plans vary'},
    {name:'hoichoi',cat:'Bengali cinema',desc:'Bengali movies, original series and entertainment.',url:'https://www.hoichoi.tv/',icon:'h',style:'pink',free:'Subscription'},
    {name:'ManoramaMAX',cat:'Malayalam cinema',desc:'Malayalam movies, television and original programmes.',url:'https://www.manoramamax.com/',icon:'M',style:'teal',free:'Selected content + plans'},
    {name:'ShemarooMe',cat:'Indian classics',desc:'Indian films, regional entertainment and classic titles.',url:'https://www.shemaroome.com/',icon:'S',style:'orange',free:'Selected free + plans'},
    {name:'Dangal Play',cat:'Indian entertainment',desc:'Dangal channels, television shows and regional movies.',url:'https://www.dangalplay.com/',icon:'D',style:'pink',free:'Plans / free content vary'},
    {name:'WAVES by Prasar Bharati',cat:'Free public-service OTT',desc:'Doordarshan archives, films, shows, live channels and culture.',url:'https://www.wavespb.com/',icon:'W',style:'teal',free:'Many titles free'},
    {name:'ETV Win',cat:'Telugu entertainment',desc:'Telugu shows, serials, movies and entertainment.',url:'https://www.etvwin.com/',icon:'E',style:'blue',free:'Plans / offers vary'},
    {name:'Chaupal',cat:'Regional cinema',desc:'Punjabi, Haryanvi and Bhojpuri movies and series.',url:'https://www.chaupal.com/',icon:'C',style:'orange',free:'Subscription'},
    {name:'Airtel Xstream',cat:'OTT aggregator',desc:'Discover streaming content and services through Airtel.',url:'https://www.airtelxstream.in/',icon:'A',style:'pink',free:'Plans vary'},
    {name:'Lionsgate Play',cat:'International films',desc:'Hollywood movies and series, including Indian-language options.',url:'https://www.lionsgateplay.com/',icon:'L',style:'blue',free:'Subscription / offers'},
    {name:'BookMyShow Stream',cat:'Rent or buy',desc:'Rent or buy selected movies online.',url:'https://in.bookmyshow.com/explore/stream-movies',icon:'B',style:'teal',free:'Rental / purchase'},
    {name:'MUBI',cat:'World cinema',desc:'Curated independent, classic and international films.',url:'https://mubi.com/en/in',icon:'M',style:'pink',free:'Subscription / trial may vary'},
    {name:'YuppTV',cat:'Indian TV & cinema',desc:'Indian-language TV channels and on-demand entertainment.',url:'https://www.yupptv.com/',icon:'Y',style:'orange',free:'Plans vary'}
  ];

  const el = id => document.getElementById(id);
  let selectedFilter = 'All';
  let supabaseClient = null;
  let ownerSession = false;
  let latestVisitors = [];

  function escapeText(s){return String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function toolCard(item, tag=''){
    return `<article class="tool-card"><div class="card-top"><span class="tool-icon ${item.style||''}">${escapeText(item.icon||'✦')}</span><strong>${escapeText(item.name)}</strong><span class="card-tag">${escapeText(tag||item.cat||'')}</span></div><p>${escapeText(item.desc)}</p><div class="card-bottom"><span class="free-label">${escapeText(item.free||'Free option; limits vary')}</span><a class="open-link" href="${escapeText(item.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a></div></article>`;
  }
  function renderGrid(container, items, tag=''){
    const node=el(container);
    node.innerHTML=items.length?items.map(x=>toolCard(x,tag)).join(''):'<div class="empty-state">No matching results. Try another search.</div>';
  }
  function renderAI(){
    const q=el('aiSearch').value.trim().toLowerCase();
    const filtered=AI_TOOLS.filter(x=>(selectedFilter==='All'||x.cat===selectedFilter)&&`${x.name} ${x.cat} ${x.desc}`.toLowerCase().includes(q));
    renderGrid('aiGrid',filtered,'AI');
  }
  function renderMovies(){
    const q=el('movieSearch').value.trim().toLowerCase();
    const filtered=MOVIE_SITES.filter(x=>`${x.name} ${x.cat} ${x.desc}`.toLowerCase().includes(q));
    renderGrid('movieGrid',filtered,'OTT');
  }
  function showModal(id){el(id).classList.add('show');el(id).setAttribute('aria-hidden','false');}
  function hideModal(id){el(id).classList.remove('show');el(id).setAttribute('aria-hidden','true');}
  function getConfig(){return window.AI_HUB_CONFIG||{};}
  function backendReady(){const c=getConfig();return !!(c.supabaseUrl&&c.supabaseAnonKey&&window.supabase&&window.supabase.createClient);}
  function initBackend(){if(backendReady()){const c=getConfig();try{supabaseClient=window.supabase.createClient(c.supabaseUrl,c.supabaseAnonKey);}catch(e){supabaseClient=null;}}}
  function getProfile(){try{return JSON.parse(localStorage.getItem('aiHubProfile')||'null');}catch(e){return null;}}
  function setProfile(p){localStorage.setItem('aiHubProfile',JSON.stringify(p));}
  function updateWelcome(){const p=getProfile();el('welcomeName').textContent=p?`Hi, ${p.name}`:'Welcome';}
  function openProfile(edit=false){const p=getProfile();el('profileTitle').textContent=edit?'Update your profile':"Let's set up your profile";el('profileName').value=p?.name||'';el('profileGender').value=p?.gender||'';el('profileConsent').checked=false;el('profileMessage').textContent='';showModal('profileModal');}
  async function saveProfile(name,gender){
    const profile={name,gender,updatedAt:new Date().toISOString()};setProfile(profile);updateWelcome();
    if(supabaseClient){
      const {error}=await supabaseClient.from('visitors').insert({full_name:name,gender});
      if(error){el('profileMessage').textContent='Saved on this device only. The global registration service returned an error; ask the owner to check the backend setup.';return false;}
      el('profileMessage').textContent='Your registration was saved for the site owner.';return true;
    }
    el('profileMessage').textContent='Preview mode: saved on this browser only. Global owner access is not connected yet.';return false;
  }
  function csvCell(v){return '"'+String(v??'').replace(/"/g,'""')+'"';}
  function exportCSV(){const rows=[['Name','Gender','Registered at'],...latestVisitors.map(v=>[v.full_name,v.gender,v.created_at])];const csv=rows.map(r=>r.map(csvCell).join(',')).join('\r\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ai-access-hub-visitors.csv';a.click();URL.revokeObjectURL(url);}
  function showOwnerMessage(t,isError=false){el('ownerMessage').textContent=t;el('ownerMessage').style.color=isError?'#ffafab':'#8de3c5';}
  async function loadVisitors(){
    const {data,error}=await supabaseClient.from('visitors').select('id,full_name,gender,created_at').order('created_at',{ascending:false}).limit(1000);
    if(error){showOwnerMessage('Could not read registrations. Check the owner UUID policy in setup-supabase.sql.',true);return;}
    latestVisitors=data||[];el('visitorCount').textContent=`${latestVisitors.length} records`;
    el('visitorRows').innerHTML=latestVisitors.length?latestVisitors.map(v=>`<tr><td>${escapeText(v.full_name)}</td><td>${escapeText(v.gender)}</td><td>${escapeText(new Date(v.created_at).toLocaleString())}</td></tr>`).join(''):'<tr><td colspan="3">No registrations yet.</td></tr>';
  }
  async function openOwner(){
    showModal('ownerModal');el('ownerMessage').textContent='';
    if(!backendReady()){
      el('ownerSetupHint').hidden=false;
      el('ownerLoginForm').hidden=true;
      el('ownerDashboard').hidden=true;
      return;
    }
    el('ownerSetupHint').hidden=true;
    const {data}=await supabaseClient.auth.getSession();
    if(data?.session){ownerSession=true;el('ownerLoginForm').hidden=true;el('ownerDashboard').hidden=false;await loadVisitors();}
    else{ownerSession=false;el('ownerLoginForm').hidden=false;el('ownerDashboard').hidden=true;}
  }

  // Render directories
  el('featuredAI').innerHTML=AI_TOOLS.slice(0,3).map(x=>`<a class="featured-card" href="${escapeText(x.url)}" target="_blank" rel="noopener noreferrer"><span class="tool-icon ${x.style}">${escapeText(x.icon)}</span><span class="tool-main"><strong>${escapeText(x.name)}</strong><small>${escapeText(x.desc)}</small></span><span class="open-arrow">↗</span></a>`).join('');
  renderAI();renderGrid('imageGrid',IMAGE_TOOLS);renderGrid('pdfGrid',PDF_TOOLS);renderMovies();
  el('year').textContent=new Date().getFullYear();
  el('aiSearch').addEventListener('input',renderAI);el('movieSearch').addEventListener('input',renderMovies);
  el('aiFilters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;selectedFilter=b.dataset.filter;document.querySelectorAll('.filter-chip').forEach(x=>x.classList.toggle('active',x===b));renderAI();});
  el('profileForm').addEventListener('submit',async e=>{e.preventDefault();const name=el('profileName').value.trim();const gender=el('profileGender').value;if(!name||!gender||!el('profileConsent').checked)return;const submit=e.submitter;submit.disabled=true;submit.textContent='Saving...';await saveProfile(name,gender);submit.disabled=false;submit.innerHTML='Continue to website <span>→</span>';setTimeout(()=>hideModal('profileModal'),350);});
  el('editProfileBtn').addEventListener('click',()=>openProfile(true));
  el('ownerBtn').addEventListener('click',openOwner);el('footerOwnerBtn').addEventListener('click',openOwner);el('closeOwnerBtn').addEventListener('click',()=>hideModal('ownerModal'));
  el('ownerLoginForm').addEventListener('submit',async e=>{e.preventDefault();if(!supabaseClient){showOwnerMessage('Supabase is not configured.',true);return;}const btn=e.submitter;btn.disabled=true;btn.textContent='Signing in...';const {error}=await supabaseClient.auth.signInWithPassword({email:el('ownerEmail').value.trim(),password:el('ownerPassword').value});btn.disabled=false;btn.textContent='Sign in securely →';if(error){showOwnerMessage('Sign-in failed. Check the owner email and password.',true);return;}ownerSession=true;el('ownerLoginForm').hidden=true;el('ownerDashboard').hidden=false;el('ownerSetupHint').hidden=true;await loadVisitors();});
  el('ownerLogoutBtn').addEventListener('click',async()=>{await supabaseClient.auth.signOut();ownerSession=false;el('ownerDashboard').hidden=true;el('ownerLoginForm').hidden=false;showOwnerMessage('Signed out.');});
  el('exportCsvBtn').addEventListener('click',exportCSV);
  // Close a modal only when its dark backdrop (not the dialog) is clicked.
  ['profileModal','ownerModal'].forEach(id=>el(id).addEventListener('click',e=>{if(e.target===el(id)&&id==='ownerModal')hideModal(id);}));
  initBackend();updateWelcome();
  if(!getProfile())openProfile(false);
  if(backendReady()){
    el('profilePrivacyNote').textContent='Your name and selected gender will be sent to this website’s registration database so the authorised owner can view registrations. This is a profile, not a password-based visitor account.';
    el('profileConsentCopy').textContent='I consent to sending my name and selected gender to this website’s registration database so the authorised owner can manage registrations.';
  }else{
    el('profilePrivacyNote').textContent='Preview mode: your profile is stored in this browser only. The owner cannot see visitors from other devices until the site owner connects the included database setup.';
    el('profileConsentCopy').textContent='I understand my name and gender selection are stored only in this browser in preview mode.';
  }
})();
