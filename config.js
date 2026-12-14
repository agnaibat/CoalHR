/* ======================================================================
   НАСТРОЙКИ — единый файл для сайта голосования (index.html)
   и страницы результатов для зала (results.html).
   Меняйте только здесь.
   ====================================================================== */
window.APP_CONFIG = (function(){

const POLL_TITLE = "Лучший сотрудник месяца";
const HR_PASSWORD = "hr2026"; // пароль для входа кадровика — смените обязательно

/* Номинации. В каждой свой список кандидатов; сотрудник голосует один раз в каждой номинации.
   name         — Фамилия И.О. (именно оно сохраняется в базе как «выбор» — после начала голосования не меняйте)
   position     — техника (показывается под именем)
   photo        — путь к фото: положите файл в папку photos рядом с index.html под именем, указанным здесь.
                  Нет файла — покажутся инициалы.
   achievements — необязательно: список заслуг. Пусто — блок «Заслуги» не показывается. */
const POLLS = [
  {
    id: "samosvaly",
    short: "Самосвалы",
    title: "Самосвалы",
    subtitle: "Выберите лучшего водителя самосвала и подтвердите выбор",
    collection: "votes_samosvaly",
    icon: "truck",
    candidates: [
      { name: "Досмаганбетов Н.А.", position: "Рудовоз №619", photo: "photos/dosmaganbetov.jpg", achievements: [] },
      { name: "Боровских В.В.", position: "Рудовоз №3342", photo: "photos/borovskikh.jpg", achievements: [] },
      { name: "Рубцов В.М.", position: "Рудовоз №3342", photo: "photos/rubtsov.jpg", achievements: [] },
      { name: "Просветов Д.И.", position: "Рудовоз №621", photo: "photos/prosvetov.jpg", achievements: [] },
      { name: "Бегарь И.Д.", position: "Рудовоз №619", photo: "photos/begar.jpg", achievements: [] },
      { name: "Ахметов А.Д.", position: "Углевоз №622", photo: "photos/akhmetov.jpg", achievements: [] },
      { name: "Баратов М.С.", position: "220 т №1329", photo: "photos/baratov.jpg", achievements: [] },
      { name: "Турсунбеков Р.М.", position: "Рудовоз №3283", photo: "photos/tursunbekov.jpg", achievements: [] },
      { name: "Битибаев С.С.", position: "Рудовоз №620", photo: "photos/bitibaev.jpg", achievements: [] },
      { name: "Сериков Ж.К.", position: "Рудовоз №3332", photo: "photos/serikov.jpg", achievements: [] },
    ],
  },
  {
    id: "ekskavatory",
    short: "Экскаваторы",
    title: "Экскаваторы",
    subtitle: "Выберите лучшего машиниста экскаватора и подтвердите выбор",
    collection: "votes_ekskavatory",
    icon: "excavator",
    candidates: [
      { name: "Шакиров А.В.", position: "Hitachi №3", photo: "photos/shakirov.jpg", achievements: [] },
      { name: "Абакашев Д.М.", position: "Hitachi №3, №543", photo: "photos/abakashev.jpg", achievements: [] },
      { name: "Линник К.В.", position: "Hitachi №543", photo: "photos/linnik.jpg", achievements: [] },
      { name: "Ухман О.В.", position: "Hitachi №543, №3", photo: "photos/ukhman.jpg", achievements: [] },
      { name: "Уманец В.В.", position: "Hitachi №3", photo: "photos/umanets.jpg", achievements: [] },
      { name: "Вахрушев А.А.", position: "ЭКГ-10М №34", photo: "photos/vakhrushev.jpg", achievements: [] },
      { name: "Ларченко В.В.", position: "Hitachi №543, №3", photo: "photos/larchenko.jpg", achievements: [] },
      { name: "Скилов А.Н.", position: "Hitachi №3, №543", photo: "photos/skilov.jpg", achievements: [] },
      { name: "Даку Р.А.", position: "Hitachi №543, №3", photo: "photos/daku.jpg", achievements: [] },
      { name: "Ахмедьянов С.А.", position: "ЭКГ-10М №34", photo: "photos/akhmedyanov.jpg", achievements: [] },
    ],
  },
];

const firebaseConfig = {
  apiKey: "AIzaSyAjq2a3t-ZyvTRaIDYd3pHRKL1P-yxMueo",
  authDomain: "coalhr-4382f.firebaseapp.com",
  projectId: "coalhr-4382f",
  storageBucket: "coalhr-4382f.firebasestorage.app",
  messagingSenderId: "1088559406899",
  appId: "1:1088559406899:web:0ba016abfb1c0a6561a846",
};

// Страница для вывески (signage.html): как часто сменять номинации, в секундах
const SIGNAGE_SECONDS = 15;

return { POLL_TITLE, HR_PASSWORD, POLLS, firebaseConfig, SIGNAGE_SECONDS };
})();
