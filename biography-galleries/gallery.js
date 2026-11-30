const config = document.body.dataset;
const isHe = config.lang === "he";
const audience = config.audience;
const root = "../../../biography-packages/examples/";
const packages = [
  {slug:"life-impact",en:"Life Impact",he:"סיפור חיים בתמצית",pages:["page-01.jpg","page-02.jpg"]},
  {slug:"family-story",en:"Family Story",he:"סיפור משפחתי",pages:["full-page-01.png","full-page-02.png","full-page-03.png","full-page-04.png"]},
  {slug:"life-remembered",en:"Life Remembered",he:"חיים שראוי לזכור",pages:Array.from({length:12},(_,i)=>`page-${String(i+1).padStart(2,"0")}.jpg`)},
  {slug:"legacy-book",en:"Legacy Book",he:"ספר מורשת",pages:Array.from({length:24},(_,i)=>`page-${String(i+1).padStart(2,"0")}.jpg`)}
];
const words = isHe ? {
  eyebrow: audience === "institution" ? "דוגמאות למוסדות ולמסגרות" : "דוגמאות לבתי אבות ולמשפחות",
  title:"סיפורי חיים ומורשת",
  intro:"ארבע דוגמאות מלאות ואמיתיות של חבילות סיפור חיים. הדוגמאות המקוריות נוצרו באנגלית ומוצגות כאן בשלמותן, ללא פרסומות וללא חומרי מכירה.",
  pages:n=>`${n} עמודים`, page:n=>`עמוד ${n}`,
  contactTitle:"דמיינו מה נוכל ליצור יחד!",
  contactText:"גלו דרכים נוספות, מרגשות ומותאמות אישית להחיות סיפור חיים. צרו איתי קשר או מלאו את הטופס הקצר, ואשלח לכם בדוא״ל רעיונות ואפשרויות יצירתיות נוספות.",
  name:"שם", email:"דוא״ל", organization:"מוסד או ארגון (לא חובה)", interest:"איזו דוגמה עניינה אתכם?", message:"ספרו לי בקצרה על האדם או הפרויקט", send:"שליחת פנייה בדוא״ל", choose:"בחרו אפשרות", direct:"או כתבו ישירות אל"
} : {
  eyebrow: audience === "institution" ? "Examples for institutions and care programs" : "Examples for nursing homes and families",
  title:"Life Story & Legacy Gallery",
  intro:"Four genuine, complete life-story package examples. Only the original work is shown here—no advertisements, sales posters or promotional material.",
  pages:n=>`${n} pages`, page:n=>`Page ${n}`,
  contactTitle:"Imagine what we could create together!",
  contactText:"Discover more exciting and personalized ways to bring a life story to life. Contact me directly or complete the short form, and I’ll send you additional creative options by email.",
  name:"Name", email:"Email", organization:"Institution or organization (optional)", interest:"Which example interested you?", message:"Tell me briefly about the person or project", send:"Send email inquiry", choose:"Choose an option", direct:"Or email me directly at"
};
document.documentElement.lang = config.lang;
document.documentElement.dir = isHe ? "rtl" : "ltr";
document.title = `${words.title} — Andrew Abeles`;
document.querySelector("header").innerHTML = `<div class="eyebrow">${words.eyebrow}</div><h1>${words.title}</h1><p class="intro">${words.intro}</p>`;
const gallery = document.querySelector("#gallery");
packages.forEach(pkg=>{
  const section=document.createElement("section"); section.className="package";
  section.innerHTML=`<div class="package-head"><h2>${isHe?pkg.he:pkg.en}</h2><div class="page-count">${words.pages(pkg.pages.length)}</div></div><div class="pages">${pkg.pages.map((file,i)=>`<a class="page" href="${root}${pkg.slug}/${file}" target="_blank" rel="noopener"><img src="${root}${pkg.slug}/${file}" alt="${isHe?pkg.he:pkg.en} — ${words.page(i+1)}" loading="lazy"><span>${words.page(i+1)}</span></a>`).join("")}</div>`;
  gallery.append(section);
});
const options=packages.map(p=>`<option value="${p.en}">${isHe?p.he:p.en}</option>`).join("");
document.querySelector("#contact").innerHTML=`<h2>${words.contactTitle}</h2><p>${words.contactText}</p><p>${words.direct} <a href="mailto:nabeles666@gmail.com">nabeles666@gmail.com</a>.</p><form action="mailto:nabeles666@gmail.com" method="post" enctype="text/plain"><input type="hidden" name="subject" value="Life story gallery inquiry — ${audience} — ${config.lang}"><label>${words.name}<input name="name" required autocomplete="name"></label><label>${words.email}<input name="email" type="email" required autocomplete="email"></label><label>${words.organization}<input name="organization" autocomplete="organization"></label><label>${words.interest}<select name="interest" required><option value="">${words.choose}</option>${options}</select></label><label>${words.message}<textarea name="message" required></textarea></label><button type="submit">${words.send}</button></form>`;
