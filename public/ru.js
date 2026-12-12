/* Complete Russian interface localization for The Forge.
   Translates known UI copy only; user-created quest names and notes are preserved. */
(() => {
  "use strict";
  const phrases = {
    "The Forge — level up your life":"The Forge — прокачай свою жизнь",
    "Today’s quests":"Задания на сегодня","Today's quests":"Задания на сегодня","Today’s Quests":"Задания на сегодня","Daily Quests":"Ежедневные задания",
    "Quest Log":"Журнал заданий","The Bench":"Разбор итогов","The week so far":"Итоги недели","This Week":"Эта неделя","This week's plan":"План на эту неделю",
    "Review task changes":"Проверить изменения заданий","Task draft needs review":"Черновик заданий требует проверки",
    "Focus timer":"Таймер фокусировки","Calendar":"Календарь","Reports":"Отчёты","Cabinet":"Зал достижений","Open cabinet":"Открыть зал достижений",
    "Share Card":"Карточка персонажа","Character":"Персонаж","Pursuits":"Направления","More":"Ещё","Settings":"Настройки","Logout":"Выйти",
    "Trophies":"Трофеи","Insignias":"Знаки отличия","Records":"Рекорды","Bestiary":"Бестиарий","Weekly Boss":"Еженедельный босс",
    "The work":"Главная цель","Name this week in one line — what would make it count?":"Опиши эту неделю одной фразой: что сделает её успешной?",
    "Where the training actually went":"Куда были направлены усилия","Lifetime XP":"Опыт за всё время","XP This Week":"Опыт за неделю",
    "Day Streak":"Серия дней","Real-life wins worth keeping":"Реальные победы, которые стоит сохранить",
    "Trophies bank themselves as you clear quests — daily, weekly, monthly.":"Трофеи начисляются автоматически за выполнение ежедневных, еженедельных и ежемесячных заданий.",
    "Heat is that day's completion, ash through white-hot. Click a day to read it.":"Интенсивность показывает выполнение заданий за день. Нажми на день, чтобы посмотреть подробности.",
    "Data is saved on your server by week using a versioned SQLite database. Use Export Backup before major changes.":"Данные сохраняются на сервере в базе SQLite с разбивкой по неделям. Перед важными изменениями создай резервную копию.",
    "Changes save as you make them.":"Изменения сохраняются автоматически.","Saved":"Сохранено","Saved offline":"Сохранено офлайн","Saving…":"Сохранение…","Save failed":"Не удалось сохранить",
    "Save failed · retrying":"Не удалось сохранить · повторная попытка","Could not load the saved list. Reconnect and try again.":"Не удалось загрузить сохранённый список. Подключись к сети и попробуй снова.",
    "Could not read the saved task list.":"Не удалось прочитать сохранённый список заданий.","The saved list changed again. Review the updated comparison.":"Сохранённый список снова изменился. Проверь обновлённое сравнение.",
    "Today":"Сегодня","Week":"Неделя","Month":"Месяц","Prev":"Назад","Next":"Вперёд","Previous month":"Предыдущий месяц","Next month":"Следующий месяц",
    "Previous year":"Предыдущий год","This year":"Этот год","This month":"Этот месяц","Year in Review":"Итоги года",
    "Today’s Quests":"Задания на сегодня","All":"Все","Add":"Добавить","+ Add":"+ Добавить","Edit":"Изменить","Delete":"Удалить","Remove":"Удалить",
    "Create":"Создать","Save":"Сохранить","Cancel":"Отмена","Close":"Закрыть","Done":"Готово","Pause":"Пауза","Resume":"Продолжить","Start":"Начать","Stop":"Остановить",
    "Stop & log":"Остановить и записать","Generate":"Создать","Search":"Поиск","Filter":"Фильтр","Sort":"Сортировка","Open":"Открыть","Rename":"Переименовать",
    "Title":"Название","Name":"Имя","Description":"Описание","Category":"Категория","Status":"Статус","Notes":"Заметки","Day":"День","Time":"Время",
    "Level":"Уровень","Rank":"Ранг","Experience":"Опыт","Total":"Всего","Weekly":"За неделю","Daily":"Ежедневно","Streak":"Серия","Activity":"Активность",
    "Discipline":"Дисциплина","Body":"Тело","Mind":"Разум","Vitality":"Жизненная сила","Craft":"Мастерство","Attributes":"Характеристики","Shape":"Форма",
    "Strength":"Сила","Health":"Здоровье","Consistency":"Постоянство","Ascension":"Возвышение","Classes":"Классы","Missions":"Миссии","Study":"Обучение","Volume":"Объём",
    "Provisions":"Ресурсы","Workshop":"Мастерская","Scholarship":"Учёба","Training":"Тренировки","Projects":"Проекты","Project":"Проект",
    "Boss":"Босс","Quest":"Задание","Quests":"Задания","Mission":"Миссия","Task":"Задача","Tasks":"Задачи","Pursuit":"Направление",
    "Lifetime":"За всё время","Remaining":"Осталось","Left":"Осталось","Complete":"Завершить","Completed":"Выполнено","Active":"Активно","None":"Нет",
    "Minutes":"Минуты","Hours":"Часы","Morning":"Утро","Afternoon":"День","Evening":"Вечер","Night":"Ночь",
    "Monday":"Понедельник","Tuesday":"Вторник","Wednesday":"Среда","Thursday":"Четверг","Friday":"Пятница","Saturday":"Суббота","Sunday":"Воскресенье",
    "Mon":"Пн","Tue":"Вт","Wed":"Ср","Thu":"Чт","Fri":"Пт","Sat":"Сб","Sun":"Вс",
    "Jan":"Янв","Feb":"Фев","Mar":"Мар","Apr":"Апр","May":"Май","Jun":"Июн","Jul":"Июл","Aug":"Авг","Sep":"Сен","Oct":"Окт","Nov":"Ноя","Dec":"Дек",
    "Export":"Экспорт","Import":"Импорт","Backup":"Резервная копия","Restore":"Восстановить","Data":"Данные","Profile":"Профиль",
    "Setup (macOS)":"Настройка (macOS)","Click Generate above to create your sync token.":"Нажми «Создать» выше, чтобы получить токен синхронизации.",
    "Start blank":"Начать с нуля","Choose your path":"Выбери свой путь","Load Sample Data":"Загрузить пример данных","Load sample data":"Загрузить пример данных",
    "New Section":"Новый раздел","First item":"Первый пункт","First Record":"Первая запись","Save Changes":"Сохранить изменения","Save Record":"Сохранить запись",
    "Please enter a title.":"Введи название.","Delete this record?":"Удалить эту запись?","Remove this record?":"Удалить эту запись?",
    "Delete this pursuit? Anything you already logged stays in your weeks; only the pursuit is removed.":"Удалить это направление? Уже записанные данные останутся в неделях; будет удалено только само направление.",
    "Edit pursuit":"Изменить направление","Delete pursuit":"Удалить направление","Change icon and colour":"Изменить значок и цвет","Move up":"Переместить вверх","Move down":"Переместить вниз",
    "Open this pursuit to edit its plan":"Открой направление, чтобы изменить план","Your daily agenda has no single stat, so it stays neutral.":"У ежедневного расписания нет отдельной характеристики, поэтому оно остаётся нейтральным.",
    "Scheduled task plan shared with Daily Quests.":"Запланированное задание также отображается в ежедневных заданиях.",
    "Add time estimates to compare your days.":"Добавь оценку времени, чтобы сравнивать дни.","Unestimated tasks add more time.":"Для задач без оценки времени учитывается дополнительное время.",
    "This device’s draft":"Черновик на этом устройстве","Saved on the server":"Сохранено на сервере","Not enough embers":"Недостаточно углей",
    "Not graded yet":"Пока нет оценки","No tasks planned":"Задания не запланированы","No record":"Нет записей","Close day":"Закрыть день",
    "Report copied.":"Отчёт скопирован.","Backup imported successfully.":"Резервная копия успешно импортирована.","Could not import backup: ":"Не удалось импортировать резервную копию: ",
    "Import this backup? Included weeks replace current week data; included records replace current records.":"Импортировать эту резервную копию? Данные недель и записи из неё заменят текущие.",
    "Reset only this selected week? Other weeks, templates, and exported backups will not be touched.":"Сбросить только выбранную неделю? Остальные недели, шаблоны и экспортированные резервные копии не будут затронуты.",
    "Weeks Lookback":"Недели для анализа","Active Weeks":"Активные недели","Avg Score":"Средний результат","Wins & Highlights":"Победы и важные события",
    "Recurring Friction":"Повторяющиеся трудности","No wins recorded in this period.":"За этот период победы не отмечены.","No friction recorded in this period.":"За этот период трудности не отмечены.",
    "LEVEL UP":"НОВЫЙ УРОВЕНЬ","Level ":"Уровень ","to Level ":"до уровня ","Rename":"Переименовать","Player One":"Игрок",
    "First Certification":"Первая сертификация","Certification / Course":"Сертификация / курс","Language Learning":"Изучение языков","Reading List":"Список для чтения","Skill Practice":"Практика навыков",
    "Make the bed":"Заправить кровать","Drink water":"Выпить воды","Stay hydrated":"Пить достаточно воды","Move your body (walk or workout)":"Двигаться (прогулка или тренировка)",
    "Eat something healthy":"Съесть что-нибудь полезное","Read or learn for 20 min":"Читать или учиться 20 минут","Study or read for 20 minutes":"Учиться или читать 20 минут",
    "Tidy one thing":"Навести порядок в одной вещи","Plan tomorrow":"Спланировать завтрашний день","Lights out on time":"Лечь спать вовремя",
    "Eat a healthy breakfast":"Съесть полезный завтрак","Hit your protein target":"Выполнить норму белка","Eat fruit or vegetables":"Съесть фрукты или овощи",
    "Cook instead of takeout":"Приготовить еду вместо заказа доставки","Plan tomorrow's meals":"Спланировать питание на завтра",
    "Made progress on a project":"Продвинуться в проекте","Documented what you did":"Записать, что было сделано","Decided the next step":"Определить следующий шаг",
    "Wins this week":"Победы за неделю","Missed habits / friction":"Пропущенные привычки и трудности","What needs to change next week?":"Что нужно изменить на следующей неделе?","One thing I refuse to drop":"От чего я не готов отказаться",
    "Optional Cardio / Recovery":"Дополнительное кардио / восстановление","Upper Body / Push-Pull":"Верх тела / жим и тяга","Lower Body + Core":"Низ тела и мышцы кора",
    "Lower Body + Full Body":"Низ тела и всё тело","Cardio + Mobility":"Кардио и подвижность","Upper Body":"Верх тела",
    "First steps":"Первые шаги","No single stat":"Нет отдельной характеристики","The fire you started with":"Огонь, с которого всё началось",
    "True Black":"Абсолютный чёрный","Nothing but the work":"Только работа","Grey, and honest about it":"Серый — без прикрас","The hours nobody sees":"Часы, которых никто не видит",
    "Cold light off still water":"Холодный свет над тихой водой","Deep Forest":"Глубокий лес","Somewhere older than you":"Место старше тебя","The colour of effort":"Цвет усилий",
    "Warm Ember":"Тёплый уголёк","What the forge leaves behind":"То, что остаётся после работы горна","Royal Purple":"Королевский пурпур","Earned, not inherited":"Заслужено, а не унаследовано",
    "The sky doing it for free":"Небо, которое дарит это бесплатно","Steel straight out of the water":"Сталь прямо из воды","Copper left out in the weather":"Медь, оставленная под открытым небом",
    "Blood Iron":"Кровавое железо","Iron that remembers what it was for":"Железо, помнящее своё предназначение",
    "Show the forge":"Показать горн","Hide the forge":"Скрыть горн","NOTHING ON THE RACK":"НА ПОЛКЕ ПУСТО","THE ANVIL IS EMPTY":"НАКОВАЛЬНЯ ПУСТА","THE DAY IS CLEARED":"ДЕНЬ ЗАКРЫТ",
    "HEATING…":"РАЗОГРЕВ…","FINISHED ·":"ЗАВЕРШЕНО ·","WAITING":"ОЖИДАНИЕ","STRIKE LEFT":"УДАРОВ ОСТАЛОСЬ","BLOWS":"УДАРЫ","BLOW":"УДАР","NOW ·":"СЕЙЧАС ·","SOON ·":"СКОРО ·",
    "Soul Evolution":"Эволюция души","Begin your journey":"Начни свой путь","Balanced across all":"Гармоничное развитие","Reach level":"Достигни уровня",
    "All attributes level 3+":"Уровень 3 или выше по всем характеристикам","All attributes level 5+":"Уровень 5 или выше по всем характеристикам",
    "All attributes level 10+":"Уровень 10 или выше по всем характеристикам","Mission Cleared":"Миссия выполнена","Taskmaster":"Повелитель заданий",
    "Flawless Week":"Безупречная неделя","Hit a 100% week":"Выполни все задания за неделю на 100%","Eternal Flame":"Вечное пламя",
    "Defeat a weekly boss":"Победи еженедельного босса","Bestiary Complete":"Бестиарий заполнен","Defeat all bosses at least once":"Победи каждого босса хотя бы один раз",
    "Apprentice Scholar":"Ученик","Master Scholar":"Мастер знаний","Living Library":"Живая библиотека","Log study hours":"Записывай часы обучения",
    "The Machine":"Машина","quests completed":"заданий выполнено","First Record":"Первая запись","Record Keeper":"Хранитель записей",
    "Iron PR":"Железный рекорд","Log a fitness record":"Добавь спортивный рекорд","Lifelong Learner":"Учись всю жизнь",
    "Balanced Forge":"Сбалансированный горн","Perfect Workout Week":"Идеальная неделя тренировок","Living Legend":"Живая легенда",
    "Unbroken Year":"Год без перерывов","True Polymath":"Истинный полимат","Fitness PR":"Спортивный рекорд","Personal best":"Личный рекорд",
    "A certification":"Сертификация","A lift PR":"Рекорд в силовом упражнении","A race or distance":"Забег или дистанция","Something you shipped":"Завершённый проект",
    "A course finished":"Завершённый курс","A savings milestone":"Финансовая цель","Bench press 100kg":"Жим лёжа 100 кг","Marathon 2026":"Марафон 2026",
    "Attribute shape":"Профиль характеристик","Top attribute":"Главная характеристика","XP earned":"Получено опыта","Total XP":"Всего опыта","Active months":"Активные месяцы",
    "Best month":"Лучший месяц","Best week":"Лучшая неделя","Goals achieved: ":"Достигнутые цели: ","Goals achieved":"Достигнутые цели",
    "Could not import backup":"Не удалось импортировать резервную копию","Character data isn't ready yet.":"Данные персонажа ещё не готовы.",
    "Season data isn't ready yet.":"Данные сезона ещё не готовы.","Year data isn't ready yet.":"Данные года ещё не готовы.",
    "My Forge character.":"Мой персонаж The Forge.","My Forge season recap.":"Мои итоги сезона The Forge.","My Forge year in review.":"Мои итоги года в The Forge."
    // Additional dynamic screens, onboarding, weekly states, boss arena and themes.
    "Choose at least one day for this weekly routine.":"Выбери хотя бы один день для этой еженедельной привычки.",
    "Daily task":"Ежедневное задание",
    "weekly routine":"еженедельная привычка",
    "one-time task":"разовое задание",
    "One-off task":"Разовое задание",
    "One-off — happens once, not part of a weekly routine":"Разовое — выполняется один раз и не входит в еженедельную привычку",
    "Not started yet.":"Ещё не начато.",
    "A fresh week. Nothing is owed yet.":"Новая неделя. Пока ничего не нужно наверстывать.",
    "Nothing logged yet. One ritual gets it moving.":"Пока ничего не записано. Начни с одного небольшого ритуала.",
    "Strong week. Maintain pressure.":"Сильная неделя. Продолжай в том же темпе.",
    "On pace. Tighten execution.":"Идёшь по плану. Повышай точность выполнения.",
    "Behind pace. Protect the basics first.":"Отстаёшь от плана. Сначала удели внимание основам.",
    "Structure is weak":"План пока недостаточно устойчив",
    "No streak yet":"Серия ещё не началась",
    "Grace day spent":"День запаса использован",
    "Character sheet":"Лист персонажа",
    "No run yet — clear today":"Серия ещё не началась — выполни задания сегодня",
    "Nothing scheduled":"Ничего не запланировано",
    "Nothing scheduled this week":"На этой неделе ничего не запланировано",
    "cooling — a grace day is in use":"Пауза — используется запасной день",
    "cold — clear today to light it":"Серия прервана — выполни задания сегодня, чтобы зажечь огонь",
    "Tick the focused task":"Отметить выбранное задание",
    "Keyboard shortcuts":"Горячие клавиши",
    "Notifications were not allowed.":"Уведомления не разрешены.",
    "Could not enable reminders:":"Не удалось включить напоминания:",
    "Generate a new sync token? Any existing sync scripts will need the new token.":"Создать новый токен синхронизации? Все существующие сценарии синхронизации нужно будет обновить.",
    "Failed to generate token.":"Не удалось создать токен.",
    "Generate a token first.":"Сначала создай токен.",
    "Copied!":"Скопировано!",
    "Not generated yet":"Ещё не создано",
    "No quests planned":"Задания не запланированы",
    "No quests scheduled this week.":"На этой неделе задания не запланированы.",
    "The week has not started":"Неделя ещё не началась",
    "This week is over.":"Эта неделя завершилась.",
    "Last day.":"Последний день.",
    "Defeated. Next week, a new challenger.":"Победа! На следующей неделе появится новый соперник.",
    "Earn XP":"Получай опыт",
    "Active weeks":"Активные недели",
    "Reach attribute Lv":"Достигни уровня характеристики",
    "Day streak":"Серия дней",
    "Weekly completion · last 12 weeks":"Выполнение заданий за последние 12 недель",
    "XP earned · last 12 weeks":"Опыт за последние 12 недель",
    "Completion by weekday":"Выполнение заданий по дням недели",
    "Project work":"Работа над проектом",
    "Open the full editor":"Открыть полный редактор",
    "Add a task":"Добавить задание",
    "Add the whole line as the title":"Добавить всю строку как название",
    "Add a task — “gym 6pm 1h”":"Добавить задание — «зал 18:00, 1 ч»",
    "No record":"Нет записей",
    "No record yet":"Записей пока нет",
    "Also the Month room":"Также раздел «Месяц»",
    "Also Month → Trends":"Также «Месяц» → «Тенденции»",
    "Also Character → Cabinet":"Также «Персонаж» → «Зал достижений»",
    "Who you are":"Твой персонаж",
    "Name, rank, class and your run":"Имя, ранг, класс и серия",
    "The rooms":"Разделы",
    "Today, Week, Month, Character, Pursuits":"Сегодня, Неделя, Месяц, Персонаж, Направления",
    "Your pursuits":"Твои направления",
    "A jump to each one":"Быстрый переход к каждому",
    "The live block":"Текущий блок",
    "Whatever you pick below":"Всё, что выберешь ниже",
    "The next rung":"Следующая ступень",
    "What the next rank costs":"Сколько опыта нужно для следующего ранга",
    "One thing I refuse to drop":"Одна вещь, от которой я не откажусь",
    "Read assigned chapters":"Прочитать назначенные главы",
    "Review notes":"Повторить заметки",
    "Study Sessions":"Учебные занятия",
    "Training and nutrition front and center.":"В центре внимания — тренировки и питание.",
    "Built around books and reflection.":"В основе — чтение и размышления.",
    "Books Finished":"Прочитанные книги",
    "Reading Notes":"Заметки о прочитанном",
    "Ship things — deep work and output.":"Доводи дела до результата — глубокая работа и конкретный результат.",
    "Deep Work":"Глубокая работа",
    "Ship Log":"Журнал выполненного",
    "Just daily habits and a weekly review.":"Только ежедневные привычки и еженедельный разбор.",
    "The Procrastinator":"Прокрастинатор",
    "Brain Fog":"Туман в голове",
    "The Glutton":"Обжора",
    "The Drifter":"Бродяга",
    "Lord Snooze":"Повелитель кнопки «Отложить»",
    "Five more minutes. Every single morning.":"Ещё пять минут. Каждое утро.",
    "Doomscroll Hydra":"Гидра бесконечной ленты",
    "Just one more scroll…":"Ещё одна прокрутка…",
    "The Couch Wraith":"Дух дивана",
    "Skip the workout. Stay cozy.":"Пропусти тренировку. Оставайся в уюте.",
    "The Perfectionist":"Перфекционист",
    "The Grazer":"Любитель перекусов",
    "The Half-Finisher":"Мастер незавершённых дел",
    "Ninety percent is basically done.":"Девяносто процентов — почти готово.",
    "The Night Owl":"Ночная сова",
    "The Comparison":"Сравниватель",
    "Someone else already did it better.":"Кто-то уже сделал это лучше.",
    "The Excuse Engine":"Фабрика оправданий",
    "The Deadweight":"Балласт",
    "The Ledger Ghost":"Призрак журнала",
    "Finish unlocked":"Финиш открыт",
    "Theme unlocked":"Тема открыта",
    "First step":"Первый шаг",
    "Nothing above this":"Выше пока ничего нет",
    "Nothing has grown yet. Any work in a pursuit this week cuts its first notch.":"Пока ничего не выросло. Любая работа над направлением на этой неделе станет первым шагом.",
    "Season conquered":"Сезон пройден",
    "Bosses felled":"Побеждённые боссы",
    "Seasons conquered":"Пройденные сезоны",
    "Streak marks passed":"Достигнутые отметки серии",
    "This one is one blow":"Для этого достаточно одного удара",
    "NOTHING ON THE RACK":"НА ПОЛКЕ ПУСТО",
    "THE ANVIL IS EMPTY":"НАКОВАЛЬНЯ ПУСТА",
    "THE DAY IS CLEARED":"ДЕНЬ ЗАКРЫТ",
    "THE HOUR · 1 BLOW":"ЧАС · 1 УДАР",
    "THE FIRE":"ОГОНЬ",
    "STRIKES LEFT":"УДАРОВ ОСТАЛОСЬ",
    "LEFT · STRIKE NOW FOR 2":"ОСТАЛОСЬ · УДАРЬ СЕЙЧАС, ЧТОБЫ НАНЕСТИ 2 УДАРА",
    "just now":"только что",
    "days ago":"дн. назад",
    "rest day":"день отдыха",
    "No run yet":"Серия ещё не началась",
    "Not enough embers":"Недостаточно углей",
    "A mode, not a place":"Режим, а не раздел",
    "This dialog":"Это диалоговое окно",
    "Log out":"Выйти",
    "Import Backup":"Импортировать резервную копию",
    "Year in Review":"Итоги года",
    "The Long Dark":"Долгая тьма",
    "The Thaw":"Оттепель",
    "The First Green":"Первая зелень",
    "The Quickening":"Пробуждение",
    "The High Sun":"Высокое солнце",
    "The Dry Month":"Засушливый месяц",
    "The Swelter":"Зной",
    "The Long Heat":"Долгая жара",
    "The Turning":"Поворот",
    "The Rust":"Ржавчина",
    "The Grey":"Серость",
    "The Cold Forge":"Холодный горн",
  };
  const keys = Object.keys(phrases).sort((a,b)=>b.length-a.length);
  const rx = new RegExp(keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g");
  function translate(value) {
    if (!value || !/[A-Za-z]/.test(value)) return value;
    const trimmed=value.trim();
    if (Object.prototype.hasOwnProperty.call(phrases,trimmed)) return value.replace(trimmed,phrases[trimmed]);
    return value.replace(rx, hit=>phrases[hit] || hit);
  }
  function translateAttrs(el) {
    ["placeholder","title","aria-label","alt"].forEach(a=>{
      if(el.hasAttribute && el.hasAttribute(a)){const v=el.getAttribute(a),t=translate(v);if(t!==v)el.setAttribute(a,t);}
    });
    if(el.tagName==="INPUT" && /^(button|submit|reset)$/i.test(el.type)){const v=el.value,t=translate(v);if(t!==v)el.value=t;}
  }
  function visit(root) {
    if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(n=>{const v=translate(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
    if(root.nodeType===1){translateAttrs(root);root.querySelectorAll("[placeholder],[title],[aria-label],[alt],input[type=button],input[type=submit],input[type=reset]").forEach(translateAttrs);}
  }
  // Browser-native dialogs are not DOM nodes, so translate their messages here too.
  if (!window.__forgeRussianDialogs) {
    window.__forgeRussianDialogs = true;
    const nativeAlert=window.alert.bind(window);
    const nativeConfirm=window.confirm.bind(window);
    window.alert=(message)=>nativeAlert(translate(String(message)));
    window.confirm=(message)=>nativeConfirm(translate(String(message)));
  }
  // Use Russian month/day names wherever the app relies on the browser locale.
  if (!Date.prototype.__forgeRussianLocale) {
    const date=Date.prototype.toLocaleDateString;
    const time=Date.prototype.toLocaleTimeString;
    const both=Date.prototype.toLocaleString;
    Date.prototype.toLocaleDateString=function(locales,options){return date.call(this,locales==null?"ru-RU":locales,options);};
    Date.prototype.toLocaleTimeString=function(locales,options){return time.call(this,locales==null?"ru-RU":locales,options);};
    Date.prototype.toLocaleString=function(locales,options){return both.call(this,locales==null?"ru-RU":locales,options);};
    Object.defineProperty(Date.prototype,"__forgeRussianLocale",{value:true});
  }
  function boot(){
    document.documentElement.lang="ru";
    document.title="The Forge — прокачай свою жизнь";
    visit(document.body);
    const observer=new MutationObserver(records=>records.forEach(r=>{
      if(r.type==="childList")r.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)visit(n);});
      else if(r.type==="characterData"){const v=translate(r.target.nodeValue);if(v!==r.target.nodeValue)r.target.nodeValue=v;}
      else if(r.type==="attributes")translateAttrs(r.target);
    }));
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt","value"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();