import { HelpArticleFixture, HelpCategoryFixture } from '../dto/help-center-fixture.dto';

export const HELP_CATEGORY_FIXTURES: readonly HelpCategoryFixture[] = [
  {
    id: 'getting-started',
    parentId: null,
    icon: 'flag',
    title: { us: 'Getting started', ua: 'Початок роботи' },
  },
  {
    id: 'contacts',
    parentId: null,
    icon: 'address-book',
    title: { us: 'Contacts and companies', ua: 'Контакти й компанії' },
  },
  {
    id: 'contacts-import',
    parentId: 'contacts',
    icon: 'file-import',
    title: { us: 'Importing data', ua: 'Імпорт даних' },
  },
  {
    id: 'contacts-fields',
    parentId: 'contacts',
    icon: 'sliders-h',
    title: { us: 'Fields and views', ua: 'Поля й подання' },
  },
  {
    id: 'deals',
    parentId: null,
    icon: 'objects-column',
    title: { us: 'Deals and pipeline', ua: 'Угоди й воронка' },
  },
  {
    id: 'billing',
    parentId: null,
    icon: 'file',
    title: { us: 'Invoices and billing', ua: 'Рахунки й оплата' },
  },
  {
    id: 'billing-invoices',
    parentId: 'billing',
    icon: 'receipt',
    title: { us: 'Sending invoices', ua: 'Надсилання рахунків' },
  },
  {
    id: 'billing-plans',
    parentId: 'billing',
    icon: 'credit-card',
    title: { us: 'Plans and payments', ua: 'Тарифи й платежі' },
  },
  {
    id: 'account',
    parentId: null,
    icon: 'shield',
    title: { us: 'Account and security', ua: 'Акаунт і безпека' },
  },
  {
    id: 'integrations',
    parentId: null,
    icon: 'link',
    title: { us: 'Integrations', ua: 'Інтеграції' },
  },
];

export const HELP_ARTICLE_FIXTURES: readonly HelpArticleFixture[] = [
  {
    id: 'first-workspace',
    categoryId: 'getting-started',
    readMinutes: 3,
    updatedDaysAgo: 4,
    rating: null,
    text: {
      us: {
        title: 'Set up your workspace in ten minutes',
        summary:
          'Name the workspace, pick your currency and time zone, and invite the first teammates so everyone starts from the same place.',
        body: [
          'Open Settings, Workspace and give the workspace the name your customers know you by. The name shows on invoices and in emails you send from Moss.',
          'Pick the currency and time zone before you add deals or invoices. Amounts and due dates use them everywhere, and changing them later recalculates reports.',
          'Finish with the Getting started checklist: it links to every step and remembers what you have already done.',
        ],
      },
      ua: {
        title: 'Налаштуйте робочий простір за десять хвилин',
        summary:
          'Назвіть робочий простір, оберіть валюту й часовий пояс і запросіть перших колег, щоб усі починали з однакових налаштувань.',
        body: [
          'Відкрийте Налаштування, Робочий простір і дайте йому назву, під якою вас знають клієнти. Вона з’являється в рахунках і листах, які ви надсилаєте з Moss.',
          'Оберіть валюту й часовий пояс до того, як додавати угоди чи рахунки. Суми й терміни оплати всюди використовують їх, а зміна згодом перерахує звіти.',
          'Завершіть контрольним списком «Початок роботи»: він веде до кожного кроку й пам’ятає, що ви вже зробили.',
        ],
      },
    },
  },
  {
    id: 'navigate-moss',
    categoryId: 'getting-started',
    readMinutes: 2,
    updatedDaysAgo: 12,
    rating: 5,
    text: {
      us: {
        title: 'Find anything with the command palette',
        summary:
          'Press Ctrl K (or Cmd K on a Mac) to jump to any page, contact or deal without leaving the keyboard.',
        body: [
          'The command palette searches pages, recent records and actions at once. Type a few letters of a name and press Enter to open it.',
          'Actions such as New contact or New invoice are listed too, so you can create records from any page.',
        ],
      },
      ua: {
        title: 'Знаходьте все через палітру команд',
        summary:
          'Натисніть Ctrl K (або Cmd K на Mac), щоб перейти на будь-яку сторінку, до контакту чи угоди, не відриваючи рук від клавіатури.',
        body: [
          'Палітра команд одночасно шукає сторінки, недавні записи й дії. Введіть кілька літер назви й натисніть Enter, щоб відкрити її.',
          'Тут є й дії на кшталт «Новий контакт» чи «Новий рахунок», тож створювати записи можна з будь-якої сторінки.',
        ],
      },
    },
  },
  {
    id: 'import-csv',
    categoryId: 'contacts-import',
    readMinutes: 4,
    updatedDaysAgo: 2,
    rating: null,
    text: {
      us: {
        title: 'Import contacts from a CSV file',
        summary:
          'Upload a spreadsheet, match its columns to Moss fields and check the preview before a single contact is created.',
        body: [
          'Go to Contacts, Import and drop a CSV file exported from your spreadsheet or old CRM. The first row should hold the column names.',
          'Moss guesses which column is the name, email or company. Check each match and skip the columns you do not need.',
          'The preview shows rows that will be skipped, usually because the email is missing or already exists. Fix them in the file or import the rest right away.',
        ],
      },
      ua: {
        title: 'Імпортуйте контакти з файлу CSV',
        summary:
          'Завантажте таблицю, зіставте її стовпці з полями Moss і перегляньте результат, перш ніж буде створено хоч один контакт.',
        body: [
          'Перейдіть у Контакти, Імпорт і перетягніть файл CSV, експортований із таблиці чи старої CRM. У першому рядку мають бути назви стовпців.',
          'Moss сам припускає, де ім’я, пошта чи компанія. Перевірте кожну відповідність і пропустіть непотрібні стовпці.',
          'У попередньому перегляді видно рядки, які буде пропущено, найчастіше через відсутню або вже наявну пошту. Виправте їх у файлі або імпортуйте решту одразу.',
        ],
      },
    },
  },
  {
    id: 'import-duplicates',
    categoryId: 'contacts-import',
    readMinutes: 3,
    updatedDaysAgo: 20,
    rating: 4,
    text: {
      us: {
        title: 'How Moss handles duplicate contacts',
        summary:
          'Contacts are matched by email. A row with an email that already exists is skipped, so importing the same file twice is safe.',
        body: [
          'Moss treats the email address as the unique key of a contact. Letter case and spaces around the address are ignored.',
          'To update existing contacts, export them, change the file and import it with Update existing records switched on.',
        ],
      },
      ua: {
        title: 'Як Moss обробляє дублікати контактів',
        summary:
          'Контакти зіставляються за поштою. Рядок із поштою, яка вже є, пропускається, тож повторний імпорт того самого файлу безпечний.',
        body: [
          'Moss вважає адресу пошти унікальним ключем контакту. Регістр літер і пробіли навколо адреси не враховуються.',
          'Щоб оновити наявні контакти, експортуйте їх, змініть файл та імпортуйте з увімкненим параметром «Оновлювати наявні записи».',
        ],
      },
    },
  },
  {
    id: 'saved-views',
    categoryId: 'contacts-fields',
    readMinutes: 2,
    updatedDaysAgo: 9,
    rating: null,
    text: {
      us: {
        title: 'Save filters as a view for the whole team',
        summary:
          'Combine filters, columns and sorting once, save them as a view and share it so every teammate sees the same list.',
        body: [
          'Set up the list the way you need it: filters on top, the columns you care about and the sort order.',
          'Choose Save view, give it a name and decide whether it is just for you or for the whole team. Shared views appear in everyone’s sidebar.',
        ],
      },
      ua: {
        title: 'Збережіть фільтри як подання для всієї команди',
        summary:
          'Один раз налаштуйте фільтри, стовпці й сортування, збережіть їх як подання й поділіться, щоб усі колеги бачили той самий список.',
        body: [
          'Налаштуйте список так, як вам потрібно: фільтри зверху, потрібні стовпці й порядок сортування.',
          'Оберіть «Зберегти подання», дайте йому назву й вирішіть, чи воно лише для вас, чи для всієї команди. Спільні подання з’являються в бічній панелі в усіх.',
        ],
      },
    },
  },
  {
    id: 'custom-fields',
    categoryId: 'contacts-fields',
    readMinutes: 3,
    updatedDaysAgo: 31,
    rating: null,
    text: {
      us: {
        title: 'Add custom fields to contacts and deals',
        summary:
          'Track what matters to your business, such as lead source or contract length, and use those fields in filters and reports.',
        body: [
          'Open Settings, Workspace, Fields and add a field to contacts, companies or deals. Pick the type: text, number, date or a list of options.',
          'Custom fields show up in forms, table columns, filters, exports and the report builder as soon as you save them.',
        ],
      },
      ua: {
        title: 'Додайте власні поля до контактів і угод',
        summary:
          'Відстежуйте те, що важливо для вашого бізнесу, як-от джерело ліда чи строк договору, і використовуйте ці поля у фільтрах та звітах.',
        body: [
          'Відкрийте Налаштування, Робочий простір, Поля й додайте поле до контактів, компаній чи угод. Оберіть тип: текст, число, дата або список варіантів.',
          'Власні поля з’являються у формах, стовпцях таблиць, фільтрах, експорті й конструкторі звітів одразу після збереження.',
        ],
      },
    },
  },
  {
    id: 'pipeline-stages',
    categoryId: 'deals',
    readMinutes: 4,
    updatedDaysAgo: 6,
    rating: 5,
    text: {
      us: {
        title: 'Design pipeline stages that match how you sell',
        summary:
          'Keep five to seven stages, give each one a clear exit rule and set a win probability so the forecast stays honest.',
        body: [
          'Each stage should describe something the customer did, not something you did: Demo booked rather than Sent email.',
          'Give every stage a probability. Moss multiplies it by the deal amount to build the weighted forecast on the dashboard.',
          'Drag deals between columns on the board, or change the stage on the deal itself. Both are logged in the deal history.',
        ],
      },
      ua: {
        title: 'Налаштуйте етапи воронки під свій процес продажу',
        summary:
          'Тримайте п’ять-сім етапів, дайте кожному чітку умову переходу й задайте ймовірність виграшу, щоб прогноз був чесним.',
        body: [
          'Кожен етап має описувати дію клієнта, а не вашу: «Демо заплановано», а не «Лист надіслано».',
          'Задайте кожному етапу ймовірність. Moss множить її на суму угоди й будує зважений прогноз на панелі.',
          'Перетягуйте угоди між стовпцями дошки або змінюйте етап у самій угоді. Обидві дії записуються в історію угоди.',
        ],
      },
    },
  },
  {
    id: 'lost-reasons',
    categoryId: 'deals',
    readMinutes: 2,
    updatedDaysAgo: 15,
    rating: null,
    text: {
      us: {
        title: 'Record why deals are lost',
        summary:
          'Ask for a reason every time a deal is marked lost, then see the most common reasons in the pipeline report.',
        body: [
          'Switch on Require a lost reason in the pipeline settings and list the reasons your team picks from.',
          'The pipeline report groups lost deals by reason, so you can see whether price, timing or a competitor costs you the most.',
        ],
      },
      ua: {
        title: 'Фіксуйте, чому угоди програно',
        summary:
          'Просіть указати причину щоразу, коли угоду позначають програною, а потім дивіться найчастіші причини у звіті воронки.',
        body: [
          'Увімкніть «Вимагати причину програшу» в налаштуваннях воронки й перелічіть причини, з яких обиратиме команда.',
          'Звіт воронки групує програні угоди за причинами, тож видно, що коштує найдорожче: ціна, терміни чи конкурент.',
        ],
      },
    },
  },
  {
    id: 'send-invoice',
    categoryId: 'billing-invoices',
    readMinutes: 3,
    updatedDaysAgo: 3,
    rating: null,
    text: {
      us: {
        title: 'Send your first invoice',
        summary:
          'Create an invoice from a won deal, add products and taxes, and email it with a payment link in one step.',
        body: [
          'Open a won deal and choose Create invoice. The customer, amount and products are copied from the deal.',
          'Check the due date and taxes, then choose Send. The customer gets an email with a PDF and a link to pay online.',
          'Paid invoices are marked automatically when the payment arrives; overdue ones show up on the Invoices page.',
        ],
      },
      ua: {
        title: 'Надішліть перший рахунок',
        summary:
          'Створіть рахунок із виграної угоди, додайте товари й податки та надішліть його з посиланням на оплату за один крок.',
        body: [
          'Відкрийте виграну угоду й оберіть «Створити рахунок». Клієнт, сума й товари копіюються з угоди.',
          'Перевірте термін оплати й податки, тоді натисніть «Надіслати». Клієнт отримає лист із PDF і посиланням на онлайн-оплату.',
          'Оплачені рахунки позначаються автоматично, щойно надходить платіж; прострочені видно на сторінці «Рахунки».',
        ],
      },
    },
  },
  {
    id: 'invoice-reminders',
    categoryId: 'billing-invoices',
    readMinutes: 2,
    updatedDaysAgo: 24,
    rating: 3,
    text: {
      us: {
        title: 'Remind customers about unpaid invoices',
        summary:
          'Turn on automatic reminders three days before and seven days after the due date, with your own wording.',
        body: [
          'In Settings, Notifications, switch on invoice reminders and pick when they go out.',
          'Reminders stop as soon as an invoice is paid or voided, so nobody gets a reminder for a bill they already settled.',
        ],
      },
      ua: {
        title: 'Нагадуйте клієнтам про неоплачені рахунки',
        summary:
          'Увімкніть автоматичні нагадування за три дні до терміну оплати й через сім днів після нього, з власним текстом.',
        body: [
          'У Налаштуваннях, Сповіщеннях увімкніть нагадування про рахунки й оберіть, коли їх надсилати.',
          'Нагадування припиняються, щойно рахунок оплачено чи анульовано, тож ніхто не отримає нагадування про вже сплачений рахунок.',
        ],
      },
    },
  },
  {
    id: 'change-plan',
    categoryId: 'billing-plans',
    readMinutes: 2,
    updatedDaysAgo: 40,
    rating: null,
    text: {
      us: {
        title: 'Change your plan or number of seats',
        summary:
          'Upgrade, downgrade or add seats at any time. You only pay the difference for the days left in the billing period.',
        body: [
          'Open Settings, Workspace, Plan and choose the plan or seat count you need. The new price applies right away.',
          'Unused days are credited to the next invoice. Moving to annual billing works the same way.',
        ],
      },
      ua: {
        title: 'Змініть тариф або кількість місць',
        summary:
          'Підвищуйте чи знижуйте тариф або додавайте місця будь-коли. Ви доплачуєте лише різницю за дні, що лишилися в розрахунковому періоді.',
        body: [
          'Відкрийте Налаштування, Робочий простір, Тариф і оберіть потрібний тариф або кількість місць. Нова ціна діє одразу.',
          'Невикористані дні зараховуються в наступний рахунок. Перехід на річну оплату працює так само.',
        ],
      },
    },
  },
  {
    id: 'two-factor',
    categoryId: 'account',
    readMinutes: 3,
    updatedDaysAgo: 8,
    rating: null,
    text: {
      us: {
        title: 'Protect your account with two-step sign-in',
        summary:
          'Add a second step with an authenticator app so a stolen password alone is not enough to get into your workspace.',
        body: [
          'Open your profile, Security and choose Turn on two-step sign-in. Scan the QR code with an authenticator app and enter the six-digit code.',
          'Save the backup codes somewhere safe. Each one works once if you lose access to your phone.',
        ],
      },
      ua: {
        title: 'Захистіть акаунт двоетапним входом',
        summary:
          'Додайте другий крок через застосунок-автентифікатор, щоб одного вкраденого пароля не вистачило для входу в робочий простір.',
        body: [
          'Відкрийте профіль, Безпека й оберіть «Увімкнути двоетапний вхід». Відскануйте QR-код застосунком-автентифікатором і введіть шестизначний код.',
          'Збережіть резервні коди в надійному місці. Кожен спрацьовує один раз, якщо ви втратите доступ до телефону.',
        ],
      },
    },
  },
  {
    id: 'invite-team',
    categoryId: 'account',
    readMinutes: 2,
    updatedDaysAgo: 5,
    rating: null,
    text: {
      us: {
        title: 'Invite teammates and choose their roles',
        summary:
          'Send invites by email and pick a role for each person: admins manage settings, members work with records, viewers only read.',
        body: [
          'Go to Users and choose Invite. Add one or more emails and pick a role. Invites stay valid for seven days.',
          'You can change a role or remove a teammate at any time. Their records stay in the workspace and can be reassigned.',
        ],
      },
      ua: {
        title: 'Запросіть колег і оберіть їхні ролі',
        summary:
          'Надішліть запрошення поштою й оберіть роль для кожного: адміністратори керують налаштуваннями, учасники працюють із записами, глядачі лише читають.',
        body: [
          'Перейдіть у Користувачі й оберіть «Запросити». Додайте одну чи кілька адрес і виберіть роль. Запрошення дійсні сім днів.',
          'Змінити роль чи видалити колегу можна будь-коли. Їхні записи лишаються в робочому просторі, і їх можна передати іншим.',
        ],
      },
    },
  },
  {
    id: 'connect-mailbox',
    categoryId: 'integrations',
    readMinutes: 3,
    updatedDaysAgo: 1,
    rating: null,
    text: {
      us: {
        title: 'Connect your mailbox to the inbox',
        summary:
          'Link a work mailbox so customer emails land in the Moss inbox and every reply is saved on the contact.',
        body: [
          'Open Settings, Integrations and choose Connect mailbox. Sign in with your mail provider and allow Moss to read and send mail.',
          'Emails from the last 90 days are synced, and new ones arrive within a minute. Only conversations with your contacts are shown.',
        ],
      },
      ua: {
        title: 'Підключіть поштову скриньку до вхідних',
        summary:
          'Під’єднайте робочу скриньку, щоб листи клієнтів потрапляли у вхідні Moss, а кожна відповідь зберігалася в контакті.',
        body: [
          'Відкрийте Налаштування, Інтеграції й оберіть «Підключити скриньку». Увійдіть через свого поштового провайдера й дозвольте Moss читати та надсилати листи.',
          'Листи за останні 90 днів синхронізуються, а нові надходять протягом хвилини. Показуються лише розмови з вашими контактами.',
        ],
      },
    },
  },
  {
    id: 'calendar-sync',
    categoryId: 'integrations',
    readMinutes: 2,
    updatedDaysAgo: 18,
    rating: 4,
    text: {
      us: {
        title: 'Sync meetings with your calendar',
        summary:
          'Meetings you book in Moss appear in your calendar, and calendar events with contacts show up on their timeline.',
        body: [
          'Connect your calendar in Settings, Integrations. Choose which calendars Moss may read and which one it writes new meetings to.',
          'Changes go both ways: move a meeting in your calendar and the time updates in Moss too.',
        ],
      },
      ua: {
        title: 'Синхронізуйте зустрічі з календарем',
        summary:
          'Зустрічі, заплановані в Moss, з’являються у вашому календарі, а події з контактами — на їхній стрічці.',
        body: [
          'Підключіть календар у Налаштуваннях, Інтеграціях. Оберіть, які календарі Moss може читати й у який записувати нові зустрічі.',
          'Зміни працюють в обидва боки: перенесіть зустріч у календарі, і час оновиться в Moss.',
        ],
      },
    },
  },
];
