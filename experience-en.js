
Object.assign(translations, {
  expEyebrow: {
    th: "เส้นทางและประสบการณ์ของฉัน",
    en: "MY JOURNEY & ACHIEVEMENTS"
  },

  expTitle: {
    th: "ประสบการณ์การทำงาน",
    en: "Professional Experience"
  },

  expSubtitle: {
    th: "เส้นทางสร้างสรรค์ผ่านงานตัดต่อวิดีโอ กราฟิกดีไซน์ และการพัฒนาเว็บไซต์",
    en: "A creative journey across video editing, graphic design, and web development."
  },

  expYearsTitle: {
    th: "ประสบการณ์มากกว่า 5 ปี",
    en: "Years of Experience"
  },

  expYearsDesc: {
    th: "พัฒนาทักษะความคิดสร้างสรรค์และทำงานในหลากหลายสายงาน",
    en: "Developing creative skills and working across multiple disciplines."
  },

  expVideoTitle: {
    th: "ผลงานตัดต่อวิดีโอ",
    en: "Video Editing"
  },

  expVideoDesc: {
    th: "ผลงานตัดต่อวิดีโอ การเล่าเรื่อง และการสร้างสรรค์คอนเทนต์ดิจิทัล",
    en: "Video editing projects, storytelling, and digital content."
  },

  expGraphicTitle: {
    th: "ผลงานกราฟิกดีไซน์",
    en: "Graphic Design"
  },

  expGraphicDesc: {
    th: "งานออกแบบกราฟิก การสื่อสารด้วยภาพ และงานสร้างสรรค์",
    en: "Graphic design, visual communication, and creative artwork."
  },

  expWebTitle: {
    th: "ผลงานเว็บไซต์",
    en: "Web Projects"
  },

  expWebDesc: {
    th: "การออกแบบเว็บไซต์ การพัฒนา และการสร้างประสบการณ์แบบอินเทอร์แอ็กทีฟ",
    en: "Website design, development, and interactive experiences."
  },

  expSummaryTitle: {
    th: "นักสร้างสรรค์หลากหลายทักษะ",
    en: "Multidisciplinary Creative"
  },

  expSummaryDesc: {
    th: "ผสมผสานความคิดสร้างสรรค์ เทคโนโลยี และการเล่าเรื่องผ่านภาพ เพื่อสร้างประสบการณ์ดิจิทัลที่มีความหมาย",
    en: "Combining creativity, technology, and visual storytelling to create meaningful digital experiences."
  }
});

(() => {
  const lang = document.documentElement.lang === "en" ? "en" : "th";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const value = translations[key];

    if (value) {
      el.textContent = value[lang];
    }
  });
})();
