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
    'เส้นทางของฉัน':'My Journey','ปิด':'Close','ก่อนหน้า':'Previous','ถัดไป':'Next','กรองผลงาน Graphic Design':'Filter graphic design projects'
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
    ['Creative Content Producer','Creative Content Producer'],['Graphic Design and Video Editor','Graphic Designer and Video Editor'],['Graphic Design and Music Creators','Graphic Design and Music Content Creator']
  ];
  const attrMap = new Map([['aria-label','aria-label'],['title','title']]);
  let current = 'th';
  const original = new WeakMap();
  function translateTextNode(node) {
    const raw = original.has(node) ? original.get(node) : node.nodeValue;
    if (!original.has(node)) original.set(node, raw);
    let out = raw;
    if (current === 'en') {
      const trimmed = raw.trim();
      if (exact.has(trimmed)) out = raw.replace(trimmed, exact.get(trimmed));
      else {
        for (const [th,en] of fragments) if (out.includes(th)) out = out.split(th).join(en);
      }
    }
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
          if (current === 'en' && exact.has(val)) el.setAttribute(a, exact.get(val));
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
