/* Russian UI layer for The Forge. Translates visible interface text without changing game logic or stored data. */
(() => {
  "use strict";
  const exact = {
    "The Forge — level up your life":"The Forge — прокачай свою жизнь",
    "Today":"Сегодня","Week":"Неделя","Month":"Месяц","Character":"Персонаж","Pursuits":"Направления",
    "More":"Ещё","Focus timer":"Таймер фокусировки","Calendar":"Календарь","Reports":"Отчёты",
    "Cabinet":"Зал достижений","Settings":"Настройки","Logout":"Выйти","Saved":"Сохранено",
    "Review task changes":"Проверить изменения заданий","This Week":"Эта неделя","Prev":"Назад","Next":"Вперёд",
    "Share Card":"Карточка персонажа","Open cabinet":"Открыть зал достижений","Trophies":"Трофеи",
    "Shape":"Характеристики","Where the training actually went":"Куда были направлены усилия",
    "Lifetime XP":"Всего опыта","XP This Week":"Опыт за неделю","Day Streak":"Серия дней",
    "This Week":"Эта неделя","The work":"Главная цель","Name this week in one line — what would make it count?":"Назови эту неделю одной фразой: что сделает её успешной?",
    "The week so far":"Итоги недели","Weekly Boss":"Еженедельный босс","Quest Log":"Журнал заданий",
    "Provisions":"Ресурсы","Workshop":"Мастерская","The Bench":"Разбор итогов","Season":"Сезон",
    "Today’s quests":"Задания на сегодня","Today’s Quests":"Задания на сегодня","All":"Все",
    "Ascension":"Возвышение","Attributes":"Характеристики","Classes":"Классы","Missions":"Миссии",
    "Consistency":"Постоянство","Boss":"Босс","Study":"Обучение","Volume":"Объём",
    "Insignias":"Знаки отличия","Records":"Рекорды","Bestiary":"Бестиарий",
    "Trophies bank themselves as you clear quests — daily, weekly, monthly.":"Трофеи начисляются автоматически за выполнение ежедневных, еженедельных и ежемесячных заданий.",
    "Real-life wins worth keeping":"Реальные победы, которые стоит сохранить",
    "+ Add":"+ Добавить","Title":"Название","Category":"Категория",
    "Certification":"Сертификация","Learning":"Обучение","Career":"Карьера",
    "Done":"Готово","Close":"Закрыть","Pause":"Пауза","Stop & log":"Остановить и записать",
    "Previous month":"Предыдущий месяц","Next month":"Следующий месяц",
    "Heat is that day's completion, ash through white-hot. Click a day to read it.":"Интенсивность показывает выполнение заданий за день. Нажми на день, чтобы посмотреть подробности.",
    "Data is saved on your server by week using a versioned SQLite database. Use Export Backup before major changes.":"Данные сохраняются на твоём компьютере в базе SQLite. Перед важными изменениями создай резервную копию.",
    "Setup (macOS)":"Настройка (macOS)","Generate":"Создать","Click Generate above to create your sync token.":"Нажми «Создать» выше, чтобы получить токен синхронизации.",
    "Changes save as you make them.":"Изменения сохраняются автоматически."
  };
  const words = {
    "Today":"Сегодня","Week":"Неделя","Month":"Месяц","Character":"Персонаж","Pursuits":"Направления",
    "More":"Ещё","Focus":"Фокус","timer":"таймер","Calendar":"Календарь","Reports":"Отчёты","Settings":"Настройки",
    "Logout":"Выйти","Saved":"Сохранено","Save":"Сохранить","Cancel":"Отмена","Close":"Закрыть","Done":"Готово",
    "Previous":"Предыдущий","Next":"Следующий","Prev":"Назад","Today":"Сегодня","This":"Эта","Week":"неделя",
    "Day":"День","Days":"Дней","Week":"Неделя","Weeks":"Недели","Month":"Месяц","Year":"Год",
    "Character":"Персонаж","Level":"Уровень","LVL":"УР.","Rank":"Ранг","XP":"ОП","Experience":"Опыт",
    "Lifetime":"За всё время","Total":"Всего","Weekly":"За неделю","Daily":"Ежедневно","Streak":"Серия",
    "Activity":"Активность","Trophies":"Трофеи","Trophy":"Трофей","Insignias":"Знаки отличия",
    "Records":"Рекорды","Bestiary":"Бестиарий","Cabinet":"Зал достижений","Open":"Открыть",
    "Quest":"Задание","Quests":"Задания","Mission":"Миссия","Missions":"Миссии","Task":"Задача","Tasks":"Задачи",
    "Pursuit":"Направление","Pursuits":"Направления","Training":"Тренировки","Provisions":"Ресурсы",
    "Scholarship":"Обучение","Workshop":"Мастерская","Projects":"Проекты","Project":"Проект",
    "Boss":"Босс","Weekly":"Еженедельный","Focus":"Фокус","Study":"Учёба","Learning":"Обучение",
    "Reports":"Отчёты","Report":"Отчёт","Analytics":"Аналитика","Calendar":"Календарь","Season":"Сезон",
    "Share":"Поделиться","Card":"Карточка","Settings":"Настройки","Profile":"Профиль","Data":"Данные",
    "Export":"Экспорт","Import":"Импорт","Backup":"Резервная копия","Restore":"Восстановить",
    "Add":"Добавить","Edit":"Изменить","Delete":"Удалить","Remove":"Удалить","Create":"Создать",
    "Name":"Имя","Title":"Название","Description":"Описание","Category":"Категория","Status":"Статус",
    "All":"Все","None":"Нет","Active":"Активно","Complete":"Завершить","Completed":"Выполнено",
    "Done":"Готово","Remaining":"Осталось","Left":"Осталось","Time":"Время","Minutes":"Минуты",
    "Hours":"Часы","Morning":"Утро","Afternoon":"День","Evening":"Вечер","Night":"Ночь",
    "Monday":"Понедельник","Tuesday":"Вторник","Wednesday":"Среда","Thursday":"Четверг",
    "Friday":"Пятница","Saturday":"Суббота","Sunday":"Воскресенье",
    "Mon":"Пн","Tue":"Вт","Wed":"Ср","Thu":"Чт","Fri":"Пт","Sat":"Сб","Sun":"Вс",
    "Jan":"Янв","Feb":"Фев","Mar":"Мар","Apr":"Апр","May":"Май","Jun":"Июн",
    "Jul":"Июл","Aug":"Авг","Sep":"Сен","Oct":"Окт","Nov":"Ноя","Dec":"Дек",
    "Discipline":"Дисциплина","Body":"Тело","Mind":"Разум","Vitality":"Жизненная сила","Craft":"Мастерство",
    "Attributes":"Характеристики","Shape":"Форма","Strength":"Сила","Health":"Здоровье",
    "Generate":"Создать","Pause":"Пауза","Resume":"Продолжить","Start":"Начать","Stop":"Стоп",
    "Search":"Поиск","Filter":"Фильтр","Sort":"Сортировка","Weekly Boss":"Еженедельный босс",
    "Consistency":"Постоянство","Ascension":"Возвышение","Classes":"Классы","Records":"Рекорды",
    "Study":"Обучение","Volume":"Объём","All":"Все","Add":"Добавить","Title":"Название"
  };
  const wordRx = new RegExp("\\b(" + Object.keys(words).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|") + ")\\b","g");
  function translate(s) {
    if (!s || !/[A-Za-z]/.test(s)) return s;
    const trimmed = s.trim();
    if (exact[trimmed]) return s.replace(trimmed, exact[trimmed]);
    return s.replace(wordRx, m => words[m] || m);
  }
  function visit(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => { const v=translate(n.nodeValue); if(v!==n.nodeValue)n.nodeValue=v; });
    if (root.nodeType===1) {
      ["placeholder","title","aria-label","alt"].forEach(a=>{
        if(root.hasAttribute(a)){const v=root.getAttribute(a),t=translate(v);if(t!==v)root.setAttribute(a,t);}
      });
      root.querySelectorAll("[placeholder],[title],[aria-label],[alt]").forEach(el=>{
        ["placeholder","title","aria-label","alt"].forEach(a=>{if(el.hasAttribute(a)){const v=el.getAttribute(a),t=translate(v);if(t!==v)el.setAttribute(a,t);}});
      });
    }
  }
  function boot() {
    document.documentElement.lang="ru";
    document.title="The Forge — прокачай свою жизнь";
    visit(document.body);
    const observer=new MutationObserver(records=>records.forEach(r=>{
      if(r.type==="childList") r.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)visit(n);});
      else if(r.type==="characterData"){const t=translate(r.target.nodeValue);if(t!==r.target.nodeValue)r.target.nodeValue=t;}
      else if(r.type==="attributes") visit(r.target);
    }));
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();