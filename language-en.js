/* English language pack for Kawintida Portfolio.
   Keep Thai source content in the main HTML; add/edit English copy here. */
(() => {
  'use strict';
  const STORAGE_KEY = 'portfolio-language';
  const exact = new Map(Object.entries({
    'ข้ามไปยังผลงาน':'Skip to works','เมนูหลัก':'Main navigation','โหมดสี':'Color mode','โหมดสว่าง':'Light mode','โหมดมืด':'Dark mode',
    '⌂ Home':'⌂ Home','★ Featured':'★ Featured','☺ About':'☺ About','◆ Skills':'◆ Skills','▤ Resume':'▤ Resume','✦ Work':'✦ Work','✉ Contact':'✉ Contact',
    '▶ View My Works':'▶ View My Works','⬇ Download Resume (PDF)':'⬇ Download Resume (PDF)','Welcome to my creative space!':'Welcome to my creative space!',
    'Featured Projects':'Featured Projects','งานที่ภูมิใจที่สุด กดเพื่อดูโปรเจกต์เต็มๆ ♡':'Selected projects I’m proud of. Click to explore ♡',
    'นางสาว กวินธิดา ปัญญาชัย':'Kawintida Panyachai',
    'บัณฑิตสาขาคอมพิวเตอร์กราฟิกและมัลติมีเดีย มหาวิทยาลัยพะเยา สนใจงานออกแบบกราฟิก การตัดต่อวิดีโอ และการสร้างสรรค์คอนเทนต์ดิจิทัล มีประสบการณ์จากการฝึกงานที่ GMM Grammy รวมถึงการทำงานในโปรเจกต์ออนไลน์และผลงานส่วนตัว สามารถใช้เครื่องมือด้านกราฟิก วิดีโอ และ AI-assisted tools เพื่อพัฒนาไอเดียให้เป็นผลงานจริง พร้อมเรียนรู้และทำงานร่วมกับทีม':'A graduate in Computer Graphics and Multimedia from the University of Phayao, interested in graphic design, video editing, and digital content creation. Experienced through an internship at GMM Grammy, online projects, and personal work. Uses graphic, video, and AI-assisted tools to turn ideas into finished work, with a collaborative and learning-oriented mindset.',
    'More About Me ▸':'More About Me ▸','ทักษะและเครื่องมือที่ใช้ในงานจริง · รายการนี้แสดงเครื่องมือที่เคยใช้งาน ไม่ใช่การจัดระดับความชำนาญ ♡':'Skills and tools used in real projects. Tools are listed without proficiency ratings ♡',
    'My journey & experience ♡':'My journey & experience ♡','สรุปประสบการณ์ทำงาน การฝึกงาน โปรเจกต์ส่วนตัว และทักษะที่เกี่ยวข้องกับงานสร้างสรรค์ดิจิทัล':'A summary of professional experience, internship, personal projects, and digital creative skills.',
    '★ Work Experience':'★ Work Experience','★ Education':'★ Education','★ Personal Projects & Community':'★ Personal Projects & Community','★ Languages':'★ Languages','★ Interests':'★ Interests',
    'ปริญญาตรี':'Bachelor’s Degree','คณะเทคโนโลยีสารสนเทศและการสื่อสาร':'School of Information and Communication Technology','สาขาคอมพิวเตอร์กราฟิกและมัลติมีเดีย':'Computer Graphics and Multimedia','มัธยมศึกษาตอนปลาย':'High School','ภาษาไทย (Native)':'Thai (Native)','ภาษาอังกฤษ':'English','ภาษาเกาหลี':'Korean','ภาษามือ':'Sign Language',
    'ดึงแฟ้มเพื่อเข้าไปดูผลงานเต็มๆ ♡':'Open a folder to explore the full projects ♡','พร้อมที่จะสร้างสรรค์โปรเจกต์ใหม่ๆ ไปด้วยกันแล้วหรือยัง? ♡':'Ready to create something new together? ♡','Thank you for visiting! ♡':'Thank you for visiting! ♡',
    'บทบาทที่รับผิดชอบ':'My Role','เครื่องมือ':'Tools','ผลลัพธ์ / การนำไปใช้':'Outcome / Use','ดูโปรเจกต์ ↗':'View Project ↗','ดูรายละเอียด ↗':'View Details ↗','ขยายดู ↗':'Enlarge ↗','ดูบน YouTube ↗':'Watch on YouTube ↗','ดูบน TikTok ↗':'Watch on TikTok ↗','ลองเล่น mew lalita Day ↗':'Explore mew lalita Day ↗',
    'ยังไม่มีผลงานในหมวด':'No projects in this category yet','All Works':'All Works','Project':'Project','Graphic':'Graphic','Video':'Video','Thumbnail':'Thumbnail','Artwork':'Artwork','Logo':'Logo','Editor':'Editor','Video Shots':'Video Shots','Music Content':'Music Content',
    'เว็บไซต์อัปเดตล่าสุด: 18 ธันวาคม 2569':'Last updated: 18 December 2026','Timeline · เส้นทางของฉัน':'Timeline · My Journey','← Back to Work':'← Back to Work','ค้นหา':'Search','เล่น/หยุดเพลง':'Play / Pause music',
    'สำเร็จการศึกษาระดับปริญญาตรีจากมหาวิทยาลัยพะเยา คณะเทคโนโลยีสารสนเทศและการสื่อสาร สาขาคอมพิวเตอร์กราฟิกและมัลติมีเดีย มีประสบการณ์ด้าน Graphic Design, Video Editing และ Content Creation จากการฝึกงานและโปรเจกต์ต่าง ๆ ให้ความสำคัญกับความรับผิดชอบ การตรงต่อเวลา การเรียนรู้สิ่งใหม่ และการทำงานร่วมกับผู้อื่น':'Graduated with a bachelor’s degree in Computer Graphics and Multimedia from the School of Information and Communication Technology, University of Phayao. Experienced in graphic design, video editing, and content creation through an internship and various projects. Values responsibility, punctuality, continuous learning, and teamwork.',
    'เส้นทางของฉัน':'My Journey','ปิด':'Close','ก่อนหน้า':'Previous','ถัดไป':'Next','กรองผลงาน Graphic Design':'Filter graphic design projects',
    'โรงเรียนลำปางกัลยาณี':'Lampang Kallayanee School','พ.ศ. 2565 – 2569':'2022 – 2026','พ.ศ. 2562 – 2565':'2019 – 2022',
    'มหาวิทยาลัยพะเยา':'University of Phayao','Kawintida Panyachai':'Kawintida Panyachai','Timeline · เส้นทางของฉัน':'Timeline · My Journey',
    '🎬 ดูหนัง/ละคร ไทยและต่างประเทศ':'🎬 Watch Thai and international films/TV dramas','📺 ดูวาไรตี้/เกมโชว์':'📺 Watch variety shows and game shows','📰 ตามข่าวสารบ้านเมือง':'📰 Follow local news','🎮 เล่นเกม':'🎮 Play games','✍️ เขียนนิยาย':'✍️ Write fiction','📻 ฟังเพลงเก่ายุค90':'📻 Listen to 90s music','📸 ถ่ายรูป':'📸 Photography','🎭 ชอบดูละครเวที':'🎭 Enjoy stage plays',
    'Personal / Community Project':'Personal / Community Project','Work Experience':'Work Experience','Internship Certificate · GMM Music (PDF)':'Internship Certificate · GMM Music (PDF)',
    'About Me':'About Me','Enlarged Work':'Enlarged Work','เล่น: ไปดูผลงาน':'Play: view works','ปิดผลงาน':'Close work',
    'มกราคม 2568 - ปัจจุบัน':'January 2025 - Present','เมษายน 2569 - ปัจจุบัน':'April 2026 - Present','มิถุนายน 2569 - ปัจจุบัน':'June 2026 - Present','2567 - กุมภาพันธ์ 2569':'2024 - February 2026','2564 - ปัจจุบัน':'2021 - Present','2559 - ปัจจุบัน':'2016 - Present',
    'ประสบการณ์การทำงาน':'Professional Experience','ผลงานจริง บทบาทที่รับผิดชอบ และประสบการณ์จากการทำงานและฝึกงาน':'Selected work, responsibilities, and experience from professional roles and internships.','ประสบการณ์ทำงานสร้างสรรค์':'Creative work experience','ผลงานตัดต่อวิดีโอ':'Video editing projects','ผลงานออกแบบกราฟิก':'Graphic design projects','ผลงานออกแบบและพัฒนาเว็บไซต์':'Website design and development projects','การศึกษา':'Education','ประสบการณ์ส่วนตัวและชุมชน':'Personal Projects & Community',
    'เปิดแฟ้ม ↗':'Open folder ↗','เปิดดูต้นฉบับ ↗':'Open original ↗','OPEN':'Open','เปิดดู ↗':'Open ↗',
    'ขยายดู':'Enlarge','ดูคลิปบน TikTok ↗':'Watch clip on TikTok ↗','ดูบน Video ↗':'Watch on Video ↗',
    'No projects in this category yet':'No projects in this category yet','All Works':'All Works','Role':'Role','What I Did':'What I Did','Tools':'Tools','Poster':'Poster','Poster Design':'Poster Design',
    'Thumbnail, Poster, Artwork & Visual Content':'Thumbnail, Poster, Artwork & Visual Content','งานโปสเตอร์ด้วย AI · Kawintida':'AI-assisted poster design · Kawintida','Poster apex medical center (Test AI Work)':'Poster Apex Medical Center (Test AI Work)'
    ,'ꜰʀᴇᴇ ɢɪᴠᴇᴀᴡᴀʏ ᴘᴏʟᴀ ᴄᴏᴅᴇ #แหม่มหมิว':'ꜰʀᴇᴇ ɢɪᴠᴇᴀᴡᴀʏ ᴘᴏʟᴀ ᴄᴏᴅᴇ #MemMaewMew',
    'Graphic Design · Giveaway โพลาโค้ด พร้อมลิงก์แฮชแท็ก #แหม่มหมิว':'Graphic Design · Polaroid giveaway graphic with hashtag #MemMaewMew',
    'ดูแฮชแท็ก #แหม่มหมิว ↗':'View hashtag #MemMaewMew ↗','Test AI Work':'Test AI Work','งานกราฟิกด้วย AI · Kawintida':'AI-assisted graphic work · Kawintida','Debut Ken':'Debut Ken','งานกราฟิก · YouTube Thumbnail':'Graphic Design · YouTube Thumbnail',
    'Oracle Soul 1990 · Advertisement':'Oracle Soul 1990 · Advertisement','ดูคลิปบน Facebook ↗':'Watch on Facebook ↗',
    "Valentine's Day with Xanael":'Valentine’s Day with Xanael','Poster · Fanart Design':'Poster · Fanart Design',
    'Temptest · Netflix Poster':'Temptest · Netflix Poster','Trigger · Netflix Poster':'Trigger · Netflix Poster','For Eagle Brothers Poster':'For Eagle Brothers Poster','Poster Design · Recap Work 2025':'Poster Design · Recap Work 2025'
  }));
  const fragments = [
    ['ออกแบบและพัฒนาเว็บไซต์แฟนคลับ (AI-Assisted)','Fan Website Designer & Developer (AI-assisted)'],
    ['ผู้ประสานงานหลัก และ 1 ในคณะกรรมการโปรโมททำป้ายในงาน','Lead Coordinator and Promotional Signage Committee Member'],
    ['ทำซับเพลงคาราโอเกะ (Subtitle Editor)','Karaoke Subtitle Editor'],
    ['ลงเป็นทางการระหว่างฝึกงานที่บริษัท จีเอ็มเอ็ม แกรมมี่ จำกัด (มหาชน)','Officially published during an internship at GMM Grammy Public Company Limited'],
    ['Graphic Designer / Content Creator จัด Playlist และทำ Content ให้ Social Media ของหน่วยงาน ตัดคลิป Shorts คิดชื่อคลิป Playlist ลงช่อง YouTube ของหน่วยงาน','Graphic Designer / Content Creator. Curated playlists, created social media content, edited Shorts, and developed titles and playlists for the department’s YouTube channel.'],
    ['บัณฑิตสาขาคอมพิวเตอร์กราฟิกและมัลติมีเดีย','Graduate in Computer Graphics and Multimedia'],
    ['ฝึกงานระหว่าง','Internship at'],['ระหว่างฝึกงาน','During internship'],['ผลงานที่ใช้','Created using'],['ทำThumbnailยูทูปช่อง','Created YouTube thumbnails for'],
    ['Artwork ในโอกาสวันเกิดศิลปิน','Artist birthday artwork'],['Artwork วันเกิดศิลปิน','Artist birthday artwork'],['สำหรับช่อง','For the channel'],
    ['โปรเจกต์พิเศษสนับสนุนศิลปิน','Special artist fan-support project'],['คลิปเพลงได้มอบหมายในการทำซับเพลงคาราโอเกะ','Assigned to create karaoke subtitles for this music video'],
    ['ดึงแฟ้มเพื่อเข้าไปดูผลงานเต็มๆ','Open a folder to view the full project'],['ดูโปรเจกต์เต็มๆ','View full project'],['ดูรายละเอียดโปรเจกต์','View project details'],
    ['ยังไม่มีผลงานในหมวด','No projects in this category'],['คลิกเพื่อดูรายละเอียดโปรเจกต์','Click to view project details'],
    ['Creative Content Producer','Creative Content Producer'],['Graphic Design and Video Editor','Graphic Designer and Video Editor'],['Graphic Design and Music Creators','Graphic Design and Music Content Creator'],
    ['หน้าที่หลัก','Main responsibilities'],['จัดทำ Thumbnail','Create thumbnails'],['และตัดคลิป Shorts','and edit Shorts'],['ตามที่รับมอบหมาย','as assigned'],['เพื่อลงในช่องทาง Social Media','for use across social media channels'],['ต่างๆของ','of'],['Vtuber ในโปรเจกต์','VTuber projects'],
    ['สถานีเสียงหลังตีสาม','Signal Whispers'],['ยูทูบช่อง','YouTube channel'],['พอดแคสต์เล่าเรื่องผีด้วยเสียง AI','AI-voiced horror storytelling podcast'],
    ['วางคอนเซปต์ช่อง','plan the channel concept'],['พัฒนาพล็อตเรื่อง','develop story plots'],['เขียนสคริปต์','write scripts'],['ทั้งรูปแบบพอดแคสต์','for both podcast format'],['ตัดต่อวิดีโอ','edit video'],['ควบคุมจังหวะการเล่าเรื่อง (Pacing)','control narrative pacing'],['รวมถึงออกแบบเสียงประกอบ (SFX)','and design sound effects (SFX)'],['และดนตรีบรรยากาศ','and atmospheric music'],['เพื่อสร้างอารมณ์ร่วมให้ผู้ชม','to create an emotional experience for viewers'],
    ['บริษัท จีเอ็มเอ็ม แกรมมี่ จำกัด (มหาชน)','GMM Grammy Public Company Limited'],['ฝึกงานตำแหน่ง','Internship position'],['Graphic Design and Music Creators','Graphic Design and Music Content'],
    ['จัด Playlist','curate playlists'],['ทำ Content','create content'],['ให้กับ Social Media ของหน่วยงาน','for the department’s social media'],['คิดชื่อคลิป Playlist','name playlist videos'],['ลงช่อง YouTube ของหน่วยงาน','for the department’s YouTube channel'],
    ['เพจอินสตาแกรม','Instagram page'],['ทำกราฟิก','create graphics'],['ในโอกาสวันคล้ายวันเกิด','for birthday occasions'],['ของศิลปิน/ดาราที่ชื่นชอบ','of favored artists or celebrities'],
    ['แอดมินเพจอินสตาแกรม','Instagram page administrator'],['ทำ Thumbnail','create thumbnails'],['อัปเดตข่าวสารต่างๆ','update fan news'],['สื่อสารคุยกับลูกเพจหลังบ้าน','and communicate with the fan community'],
    ['ยูทูบส่วนตัวช่อง','Personal YouTube channel'],['ส่วนใหญ่ตัดต่อ','primarily edit'],['ในสิ่งที่ตนเองกำลังสนใจขณะนั้น','content about topics of personal interest'],
    ['ยูทูบช่อง มู๊นมูน','Moonlight YouTube channel'],['Graphic Design and Editor','Graphic Designer and Editor'],['จัดทำ Thumbnail','create thumbnails'],['ตัดคลิป Shorts','edit Shorts'],
    ['โปรเจกต์วีทูเบอร์ สังกัด นอกทะเล','Vtuber project, Noktalay'],['ช่อง @ninger_หนิ่งเอ๋อ','channel @ninger_ningero'],
    ['ออกแบบและพัฒนาเว็บ (AI-Assisted)','Web Designer & Developer (AI-assisted)'],['เกมฝึกพิมพ์','typing game'],['เว็บฝึกพิมพ์','typing practice website'],['คาเฟ่','cafe'],['ภาษาเกาหลี','Korean'],['ภาษาจีน','Chinese'],['ภาษาญี่ปุ่น','Japanese'],
    ['กราฟิกขอบคุณผู้ติดตามครบ','Thank-you graphic for reaching'],['คน ช่อง Grammy Big','followers on Grammy Big'],
    ['คิดชื่อ Playlist และค้นหาเพลงเพื่อเข้ากับตัว Playlist เพื่อให้คนฟังได้อารมณ์','Name playlists and select songs that match the intended mood'],
    ['คลิปจากช่องหนิ่งเอ๋อ','Clip from Ninger channel'],['วีทูบโปรเจกต์สังกัดนอกทะเล','VTuber project under Noktalay'],
    ['คลิปสั้น','Short video'],['ทำคลิปจาก','Edited a clip from'],['ซีนเด็ด','a highlight scene'],['ละคร','drama'],['เข้ากับเพลงบรรเลงสุดฮิตในฉากภาพยนตร์เรื่อง','paired with a famous instrumental theme from'],
    ['YouTube Thumbnail','YouTube Thumbnail'],['Artwork วันเกิดศิลปิน','Artist birthday artwork'],['Artwork ในโอกาสวันเกิดศิลปิน','Artwork for an artist’s birthday'],['โลโก้คลิป','Clip logo'],['สำหรับช่อง','for the channel'],
    ['สถานีเสียงหลังตีสาม','Signal Whispers'],
    ['ตัดต่อวิดีโอ','Video editing'],['การเล่าเรื่อง','storytelling'],['เนื้อหาโซเชียลมีเดีย','social media content'],
    ['สำเร็จการศึกษาระดับปริญญาตรี','Graduated with a bachelor’s degree'],['จากมหาวิทยาลัยพะเยา','from the University of Phayao'],['คณะเทคโนโลยีสารสนเทศและการสื่อสาร','School of Information and Communication Technology'],['สาขาคอมพิวเตอร์กราฟิกและมัลติมีเดีย','in Computer Graphics and Multimedia'],['มีประสบการณ์ด้าน','Experienced in'],['จากการฝึกงานและโปรเจกต์ต่าง ๆ','through internships and various projects'],['ให้ความสำคัญกับความรับผิดชอบ','values responsibility'],['การตรงต่อเวลา','punctuality'],['การเรียนรู้สิ่งใหม่','continuous learning'],['และการทำงานร่วมกับผู้อื่น','and teamwork'],
    ['ดูหนัง/ละคร ไทยและต่างประเทศ','Watch Thai and international films/TV dramas'],['ดูวาไรตี้/เกมโชว์','Watch variety shows and game shows'],['ตามข่าวสารบ้านเมือง','Follow local news'],['เล่นเกม','Play games'],['เขียนนิยาย','Write fiction'],['ฟังเพลงเก่ายุค90','Listen to 90s music'],['ถ่ายรูป','Photography'],['ชอบดูละครเวที','Enjoy stage plays'],
    ['ภาษาไทย (Native)','Thai (Native)'],['ภาษาอังกฤษ','English'],['ภาษาเกาหลี','Korean'],['ภาษามือ','Sign Language'],
    ['ขยายดู','Enlarge'],['ก่อนหน้า','Previous'],['ถัดไป','Next'],['ปิด','Close'],['ค้นหา','Search']
  ];
  const attrMap = new Map([['aria-label','aria-label'],['title','title']]);
  let current = 'th';
  const original = new WeakMap();
  function translateValue(raw) {
    const trimmed = raw.trim();
    if (exact.has(trimmed)) return raw.replace(trimmed, exact.get(trimmed));
    let out = raw;
    for (const [th,en] of fragments) if (out.includes(th)) out = out.split(th).join(en);
    return out;
  }
  function translateTextNode(node) {
    const raw = original.has(node) ? original.get(node) : node.nodeValue;
    if (!original.has(node)) original.set(node, raw);
    let out = raw;
    if (current === 'en') out = translateValue(raw);
    node.nodeValue = out;
  }
  function translateTree(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    if (root.nodeType === 1) {
      for (const el of [root, ...root.querySelectorAll('*')]) {
        for (const a of ['aria-label','title','placeholder']) {
          if (!el.hasAttribute?.(a)) continue;
          const key = `@${a}`;
          let store = el.__langOriginal || (el.__langOriginal = {});
          if (!(key in store)) store[key] = el.getAttribute(a);
          const val = store[key];
          if (current === 'en') el.setAttribute(a, translateValue(val));
          else if (current === 'th') el.setAttribute(a,val);
        }
      }
    }
  }
  function setLanguage(lang) {
    current = lang === 'en' ? 'en' : 'th';
    document.documentElement.lang = current;
    translateTree(document.body);
    document.querySelectorAll('#language [data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===current)));
    try { localStorage.setItem(STORAGE_KEY,current); } catch (_) {}
  }
  // Bind directly to the language buttons. Capture phase prevents other
  // page-level click handlers from swallowing the language selection.
  function bindLanguageButtons() {
    document.querySelectorAll('#language [data-lang]').forEach(button => {
      if (button.dataset.languageBound === '1') return;
      button.dataset.languageBound = '1';
      button.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        setLanguage(button.dataset.lang);
      }, true);
    });
  }
  bindLanguageButtons();
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const button = target?.closest('#language [data-lang]');
    if (button) setLanguage(button.dataset.lang);
  }, true);
  const observer = new MutationObserver(records => {
    if (current !== 'en') return;
    for (const r of records) {
      r.addedNodes.forEach(n=>{ if(n.nodeType===3) translateTextNode(n); else if(n.nodeType===1) translateTree(n); });
    }
  });
  observer.observe(document.body,{childList:true,subtree:true});
  bindLanguageButtons();
  let saved='th'; try { saved=localStorage.getItem(STORAGE_KEY)||'th'; } catch (_) {}
  setLanguage(saved);
})();
