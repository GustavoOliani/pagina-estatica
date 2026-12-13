const availableLanguages = ["pt", "en"];
const pageLanguage = document.documentElement.lang;
const savedLanguage = localStorage.getItem("hallow-twine-language");
const browserLanguage = navigator.language.toLowerCase().split("-")[0];
const preferredLanguage = availableLanguages.includes(savedLanguage) ? savedLanguage : browserLanguage;

if (preferredLanguage !== pageLanguage && availableLanguages.includes(preferredLanguage)) {
  const translationLink = document.querySelector(`.language-switch a[lang="${preferredLanguage}"]`);
  const notice = document.querySelector("#language-notice");
  const noticeLink = document.querySelector("#language-notice-link");

  if (translationLink && notice && noticeLink) {
    noticeLink.href = translationLink.href;
    notice.hidden = false;
  }
}

document.querySelectorAll(".language-switch a").forEach((link) => {
  link.addEventListener("click", () => {
    localStorage.setItem("hallow-twine-language", link.lang);
  });
});
