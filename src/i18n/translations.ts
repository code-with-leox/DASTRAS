export type Language = 'en' | 'ru' | 'tg' | 'uz';

export interface Translations {
  common: {
    appName: string;
    tagline: string;
    loading: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    close: string;
    back: string;
    next: string;
    submit: string;
    confirm: string;
    done: string;
    search: string;
    viewAll: string;
    currency: string;
    asap: string;
    selectCity: string;
    error: string;
    success: string;
    somoni: string;
    active: string;
    completed: string;
    cancelled: string;
  };
  nav: {
    home: string;
    search: string;
    add: string;
    account: string;
  };
  home: {
    greeting: string;
    greetingMorning: string;
    greetingDay: string;
    greetingEvening: string;
    searchPlaceholder: string;
    popularCategories: string;
    popularNearYou: string;
    howItWorks: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    recommendedServices: string;
    fromPrice: string;
    quickBook: string;
    verifiedProviders: string;
    fastResponse: string;
  };
  search: {
    title: string;
    placeholder: string;
    filterCategory: string;
    filterCity: string;
    allCategories: string;
    allCities: string;
    noResults: string;
    noResultsHint: string;
    servicesFound: string;
    startingFrom: string;
  };
  addRequest: {
    heading: string;
    stepOf: string;
    step1Category: string;
    step1CategorySub: string;
    step2Title: string;
    step2TitleSub: string;
    step2Placeholder: string;
    step3Desc: string;
    step3DescSub: string;
    step3Placeholder: string;
    step4Photos: string;
    step4PhotosSub: string;
    step4UploadHint: string;
    step5Location: string;
    step5LocationSub: string;
    useCurrentLocation: string;
    manualAddress: string;
    city: string;
    district: string;
    street: string;
    house: string;
    apartment: string;
    directions: string;
    step6Schedule: string;
    step6ScheduleSub: string;
    asap: string;
    asapDesc: string;
    scheduleLater: string;
    scheduleLaterDesc: string;
    selectDate: string;
    selectTime: string;
    step7Budget: string;
    step7BudgetSub: string;
    noBudget: string;
    customBudget: string;
    minBudget: string;
    maxBudget: string;
    step8Contact: string;
    step8ContactSub: string;
    fullName: string;
    phone: string;
    step9Review: string;
    step9ReviewSub: string;
    submitButton: string;
    successTitle: string;
    successDesc: string;
    requestNumber: string;
    viewRequestBtn: string;
    backHomeBtn: string;
  };
  requests: {
    myRequests: string;
    activeTab: string;
    completedTab: string;
    cancelledTab: string;
    emptyTitle: string;
    emptyDesc: string;
    createFirst: string;
    details: string;
    status: string;
    timeline: string;
    location: string;
    schedule: string;
    budget: string;
    contact: string;
    cancelRequest: string;
    cancelConfirmTitle: string;
    cancelConfirmDesc: string;
    simulateProgress: string;
    simulateProgressHint: string;
    rateService: string;
  };
  statusTimeline: {
    submitted: string;
    submittedDesc: string;
    searching: string;
    searchingDesc: string;
    matched: string;
    matchedDesc: string;
    inProgress: string;
    inProgressDesc: string;
    completed: string;
    completedDesc: string;
    cancelled: string;
    cancelledDesc: string;
  };
  reviews: {
    title: string;
    ratingPrompt: string;
    commentPlaceholder: string;
    submitReview: string;
    reviewedSuccess: string;
    alreadyReviewed: string;
  };
  account: {
    title: string;
    myRequests: string;
    savedServices: string;
    savedAddresses: string;
    settings: string;
    helpSupport: string;
    termsOfService: string;
    privacyPolicy: string;
    switchDemoUser: string;
    userRoleBadge: string;
    activeCount: string;
    completedCount: string;
    savedCount: string;
  };
  addresses: {
    title: string;
    addNew: string;
    emptyTitle: string;
    emptyDesc: string;
    defaultBadge: string;
    setAsDefault: string;
    addressName: string;
    saveAddress: string;
  };
  favorites: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreBtn: string;
  };
  settings: {
    title: string;
    language: string;
    notifications: string;
    notificationsDesc: string;
    cityPref: string;
    theme: string;
  };
  help: {
    title: string;
    faq1Q: string;
    faq1A: string;
    faq2Q: string;
    faq2A: string;
    faq3Q: string;
    faq3A: string;
    faq4Q: string;
    faq4A: string;
    contactSupport: string;
    telegramSupport: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    common: {
      appName: 'Dastras',
      tagline: 'Local Services in Tajikistan',
      loading: 'Loading...',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      submit: 'Submit',
      confirm: 'Confirm',
      done: 'Done',
      search: 'Search',
      viewAll: 'View All',
      currency: 'TJS',
      asap: 'As soon as possible',
      selectCity: 'Select City',
      error: 'An error occurred',
      success: 'Success',
      somoni: 'somoni',
      active: 'Active',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },
    nav: {
      home: 'Home',
      search: 'Search',
      add: 'Add',
      account: 'Account',
    },
    home: {
      greeting: 'Hello',
      greetingMorning: 'Good morning',
      greetingDay: 'Good day',
      greetingEvening: 'Good evening',
      searchPlaceholder: 'What do you need help with?',
      popularCategories: 'Popular Services',
      popularNearYou: 'Popular Near You',
      howItWorks: 'How It Works',
      step1Title: '1. Choose a Service',
      step1Desc: 'Select category or search for what you need fixed or done.',
      step2Title: '2. Describe Your Request',
      step2Desc: 'Add photos, specify your location in Tajikistan and set your budget.',
      step3Title: '3. Get It Done',
      step3Desc: 'Receive updates in Telegram, track progress and leave a review.',
      recommendedServices: 'Recommended Services',
      fromPrice: 'from',
      quickBook: 'Book Service',
      verifiedProviders: 'Verified Masters',
      fastResponse: 'Fast matching in your city',
    },
    search: {
      title: 'Search Services',
      placeholder: 'e.g. plumber, cleaning, AC repair...',
      filterCategory: 'Category',
      filterCity: 'City',
      allCategories: 'All Categories',
      allCities: 'All Cities',
      noResults: 'No services found',
      noResultsHint: 'Try searching for a different keyword or change city filter.',
      servicesFound: 'services found',
      startingFrom: 'Starting from',
    },
    addRequest: {
      heading: 'New Service Request',
      stepOf: 'Step',
      step1Category: 'Select Category',
      step1CategorySub: 'What type of service do you need help with?',
      step2Title: 'Request Title',
      step2TitleSub: 'Give a brief summary of what needs to be done',
      step2Placeholder: 'e.g. Fix leaking pipe under kitchen sink',
      step3Desc: 'Detailed Description',
      step3DescSub: 'Provide details so master knows what tools or parts are required',
      step3Placeholder: 'Describe the problem, dimensions, specific requirements, or access details...',
      step4Photos: 'Add Photos',
      step4PhotosSub: 'Optional photos help masters understand the work faster',
      step4UploadHint: 'Upload photos (JPEG, PNG, WebP up to 10MB)',
      step5Location: 'Service Location',
      step5LocationSub: 'Where should the master come to?',
      useCurrentLocation: 'Use my current location',
      manualAddress: 'Manual Address in Tajikistan',
      city: 'City',
      district: 'District / Microdistrict',
      street: 'Street name',
      house: 'House / Building #',
      apartment: 'Apt / Office #',
      directions: 'Landmark / directions for master',
      step6Schedule: 'When do you need it?',
      step6ScheduleSub: 'Choose urgency or schedule for a specific date and time',
      asap: 'As soon as possible',
      asapDesc: 'Master will be dispatched right away',
      scheduleLater: 'Schedule for later',
      scheduleLaterDesc: 'Choose a specific date and convenient time window',
      selectDate: 'Select Date',
      selectTime: 'Select Time Window',
      step7Budget: 'Your Budget (Optional)',
      step7BudgetSub: 'Specify estimated budget in Tajik Somoni (TJS) or negotiate with master',
      noBudget: 'No budget specified (Negotiable)',
      customBudget: 'Set expected price range',
      minBudget: 'Min (TJS)',
      maxBudget: 'Max (TJS)',
      step8Contact: 'Contact Details',
      step8ContactSub: 'Master will contact you via Telegram or phone call',
      fullName: 'Your Name',
      phone: 'Phone Number (+992 ...)',
      step9Review: 'Review & Submit',
      step9ReviewSub: 'Please check your request details before submitting',
      submitButton: 'Submit Request',
      successTitle: 'REQUEST SUBMITTED!',
      successDesc: 'Your request has been successfully created and sent to masters in your area.',
      requestNumber: 'Request #',
      viewRequestBtn: 'View Request Details',
      backHomeBtn: 'Back to Home',
    },
    requests: {
      myRequests: 'My Requests',
      activeTab: 'Active',
      completedTab: 'Completed',
      cancelledTab: 'Cancelled',
      emptyTitle: 'No requests yet',
      emptyDesc: 'When you create a service request, you will be able to track status here.',
      createFirst: 'Create Request',
      details: 'Request Details',
      status: 'Current Status',
      timeline: 'Order Timeline',
      location: 'Location',
      schedule: 'Scheduled Time',
      budget: 'Budget',
      contact: 'Contact Info',
      cancelRequest: 'Cancel Request',
      cancelConfirmTitle: 'Cancel this request?',
      cancelConfirmDesc: 'Are you sure you want to cancel this request? Masters will be notified.',
      simulateProgress: 'Simulate Status Step',
      simulateProgressHint: 'Demo control: advance request lifecycle',
      rateService: 'Rate & Review Master',
    },
    statusTimeline: {
      submitted: 'Submitted',
      submittedDesc: 'Request created and received by the system',
      searching: 'Searching Master',
      searchingDesc: 'Notifying certified masters in your city',
      matched: 'Master Matched',
      matchedDesc: 'A qualified master accepted your request',
      inProgress: 'In Progress',
      inProgressDesc: 'Work is currently being performed',
      completed: 'Completed',
      completedDesc: 'Job finished successfully. Ready for review!',
      cancelled: 'Cancelled',
      cancelledDesc: 'Request was cancelled by user',
    },
    reviews: {
      title: 'Review Service',
      ratingPrompt: 'How satisfied are you with the service?',
      commentPlaceholder: 'Write a few words about the quality, punctuality and master...',
      submitReview: 'Submit Review',
      reviewedSuccess: 'Thank you! Your review has been saved.',
      alreadyReviewed: 'You have already reviewed this service.',
    },
    account: {
      title: 'Account',
      myRequests: 'My Requests',
      savedServices: 'Saved Services',
      savedAddresses: 'Saved Addresses',
      settings: 'Settings',
      helpSupport: 'Help & FAQ',
      termsOfService: 'Terms of Service',
      privacyPolicy: 'Privacy Policy',
      switchDemoUser: 'Switch Test Profile (User A / B)',
      userRoleBadge: 'Customer (User)',
      activeCount: 'Active',
      completedCount: 'Done',
      savedCount: 'Saved',
    },
    addresses: {
      title: 'Saved Addresses',
      addNew: 'Add New Address',
      emptyTitle: 'No saved addresses',
      emptyDesc: 'Save addresses for Home, Work or Parents for 1-click booking.',
      defaultBadge: 'Default',
      setAsDefault: 'Set as default',
      addressName: 'Address Label (e.g. Home, Office, Parents)',
      saveAddress: 'Save Address',
    },
    favorites: {
      title: 'Saved Services',
      emptyTitle: 'No saved services yet',
      emptyDesc: 'Tap the bookmark icon on any service card to save it here for fast access.',
      exploreBtn: 'Explore Services',
    },
    settings: {
      title: 'Settings',
      language: 'App Language',
      notifications: 'Telegram & Push Notifications',
      notificationsDesc: 'Get alerts when master accepts or completes your request',
      cityPref: 'Default City',
      theme: 'Theme',
    },
    help: {
      title: 'Help & Support',
      faq1Q: 'How do I request a service in Tajikistan?',
      faq1A: 'Choose a category or search for what you need, fill out the simple request form with your address and time, and masters in Dushanbe, Khujand or other cities will be notified immediately.',
      faq2Q: 'How do I pay for the work?',
      faq2A: 'Payment is made directly to the master in cash or via local mobile wallets (Korti Milli, DC, Alif Mobi) upon job completion.',
      faq3Q: 'Can I cancel my request?',
      faq3A: 'Yes, you can cancel an active request anytime before the master starts work from the Request Details screen.',
      faq4Q: 'Which cities are supported in Tajikistan?',
      faq4A: 'Currently Dushanbe, Khujand, Kulob, Bokhtar, Istaravshan, and Tursunzoda are supported, with more cities coming soon.',
      contactSupport: 'Customer Support',
      telegramSupport: 'Telegram Support Bot',
    }
  },
  ru: {
    common: {
      appName: 'Dastras',
      tagline: 'Бытовые услуги в Таджикистане',
      loading: 'Загрузка...',
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      edit: 'Изменить',
      close: 'Закрыть',
      back: 'Назад',
      next: 'Далее',
      submit: 'Отправить',
      confirm: 'Подтвердить',
      done: 'Готово',
      search: 'Поиск',
      viewAll: 'Все',
      currency: 'TJS',
      asap: 'Как можно скорее',
      selectCity: 'Выберите город',
      error: 'Произошла ошибка',
      success: 'Успешно',
      somoni: 'сомони',
      active: 'Активные',
      completed: 'Завершенные',
      cancelled: 'Отмененные',
    },
    nav: {
      home: 'Главная',
      search: 'Поиск',
      add: 'Создать',
      account: 'Профиль',
    },
    home: {
      greeting: 'Здравствуйте',
      greetingMorning: 'Доброе утро',
      greetingDay: 'Добрый день',
      greetingEvening: 'Добрый вечер',
      searchPlaceholder: 'С чем вам помочь?',
      popularCategories: 'Популярные услуги',
      popularNearYou: 'Популярно рядом с вами',
      howItWorks: 'Как это работает',
      step1Title: '1. Выберите услугу',
      step1Desc: 'Выберите категорию или введите в поиске нужную задачу.',
      step2Title: '2. Опишите заявку',
      step2Desc: 'Добавьте фото, укажите адрес в Таджикистане и желаемое время.',
      step3Title: '3. Примите работу',
      step3Desc: 'Следите за статусом в Telegram, встречайте мастера и оцените результат.',
      recommendedServices: 'Рекомендуемые услуги',
      fromPrice: 'от',
      quickBook: 'Заказать',
      verifiedProviders: 'Проверенные мастера',
      fastResponse: 'Быстрый отклик в вашем городе',
    },
    search: {
      title: 'Поиск услуг',
      placeholder: 'сантехник, уборка, ремонт кондиционера...',
      filterCategory: 'Категория',
      filterCity: 'Город',
      allCategories: 'Все категории',
      allCities: 'Все города',
      noResults: 'Услуги не найдены',
      noResultsHint: 'Попробуйте изменить запрос или выбрать другой город.',
      servicesFound: 'услуг найдено',
      startingFrom: 'Стоимость от',
    },
    addRequest: {
      heading: 'Новая заявка',
      stepOf: 'Шаг',
      step1Category: 'Выберите категорию',
      step1CategorySub: 'Какая именно помощь вам требуется?',
      step2Title: 'Название заявки',
      step2TitleSub: 'Кратко опишите задачу в одном предложении',
      step2Placeholder: 'например: Замена смесителя на кухне',
      step3Desc: 'Подробное описание',
      step3DescSub: 'Укажите детали, чтобы мастер взял нужные инструменты',
      step3Placeholder: 'Опишите проблему, размеры, материалы или особенности...',
      step4Photos: 'Фотографии',
      step4PhotosSub: 'Фото помогут мастеру точнее оценить сложность работы',
      step4UploadHint: 'Загрузите фото (JPEG, PNG, WebP до 10 МБ)',
      step5Location: 'Адрес выполнения',
      step5LocationSub: 'Куда должен приехать специалист?',
      useCurrentLocation: 'Определить текущее местоположение',
      manualAddress: 'Адрес в Таджикистане',
      city: 'Город',
      district: 'Район / Микрорайон',
      street: 'Улица',
      house: 'Дом',
      apartment: 'Квартира / Офис',
      directions: 'Ориентир для мастера',
      step6Schedule: 'Когда выполнить?',
      step6ScheduleSub: 'Срочно или к определенной дате и времени',
      asap: 'Как можно скорее',
      asapDesc: 'Мастер приедет в кратчайшие сроки',
      scheduleLater: 'Запланировать на дату',
      scheduleLaterDesc: 'Выберите удобный день и временной интервал',
      selectDate: 'Выберите дату',
      selectTime: 'Выберите время',
      step7Budget: 'Бюджет (необязательно)',
      step7BudgetSub: 'Укажите планируемый бюджет в сомони (TJS)',
      noBudget: 'По договоренности с мастером',
      customBudget: 'Указать желаемую сумму',
      minBudget: 'Мин (сомони)',
      maxBudget: 'Макс (сомони)',
      step8Contact: 'Контактные данные',
      step8ContactSub: 'Мастер свяжется с вами через Telegram или по телефону',
      fullName: 'Ваше имя',
      phone: 'Номер телефона (+992 ...)',
      step9Review: 'Проверка и подтверждение',
      step9ReviewSub: 'Пожалуйста, проверьте параметры заявки перед отправкой',
      submitButton: 'Отправить заявку',
      successTitle: 'ЗАЯВКА СОЗДАНА!',
      successDesc: 'Ваша заявка успешно зарегистрирована и направлена мастерам вашего города.',
      requestNumber: 'Заявка №',
      viewRequestBtn: 'Посмотреть статус заявки',
      backHomeBtn: 'На главную',
    },
    requests: {
      myRequests: 'Мои заявки',
      activeTab: 'Активные',
      completedTab: 'Завершенные',
      cancelledTab: 'Отмененные',
      emptyTitle: 'Заявок пока нет',
      emptyDesc: 'Создайте первую заявку на услугу, и она появится здесь.',
      createFirst: 'Создать заявку',
      details: 'Детали заявки',
      status: 'Текущий статус',
      timeline: 'История выполнения',
      location: 'Адрес',
      schedule: 'Время',
      budget: 'Бюджет',
      contact: 'Контакты',
      cancelRequest: 'Отменить заявку',
      cancelConfirmTitle: 'Отменить эту заявку?',
      cancelConfirmDesc: 'Вы уверены, что хотите отменить заявку? Мастера будут уведомлены.',
      simulateProgress: 'Симулировать статус',
      simulateProgressHint: 'Демо-режим: продвинуть статус заявки',
      rateService: 'Оценить работу мастера',
    },
    statusTimeline: {
      submitted: 'Заявка создана',
      submittedDesc: 'Заявка принята в систему',
      searching: 'Поиск мастера',
      searchingDesc: 'Оповещаем свободных мастеров в вашем городе',
      matched: 'Мастер назначен',
      matchedDesc: 'Специалист принял вашу заявку и готовится к выезду',
      inProgress: 'В работе',
      inProgressDesc: 'Мастер выполняет работу',
      completed: 'Завершено',
      completedDesc: 'Работа выполнена. Вы можете оставить отзыв!',
      cancelled: 'Отменено',
      cancelledDesc: 'Заявка была отменена клиентом',
    },
    reviews: {
      title: 'Отзыв о работе',
      ratingPrompt: 'Как вы оцениваете качество выполненной работы?',
      commentPlaceholder: 'Напишите пару слов о пунктуальности и качестве работы...',
      submitReview: 'Отправить отзыв',
      reviewedSuccess: 'Спасибо! Ваш отзыв сохранен.',
      alreadyReviewed: 'Вы уже оставили отзыв по этой заявке.',
    },
    account: {
      title: 'Профиль',
      myRequests: 'Мои заявки',
      savedServices: 'Избранные услуги',
      savedAddresses: 'Мои адреса',
      settings: 'Настройки',
      helpSupport: 'Помощь и FAQ',
      termsOfService: 'Пользовательское соглашение',
      privacyPolicy: 'Политика конфиденциальности',
      switchDemoUser: 'Сменить тестовый профиль (User A / B)',
      userRoleBadge: 'Клиент (User)',
      activeCount: 'Активных',
      completedCount: 'Готово',
      savedCount: 'Избранное',
    },
    addresses: {
      title: 'Мои адреса',
      addNew: 'Добавить адрес',
      emptyTitle: 'Нет сохраненных адресов',
      emptyDesc: 'Сохраните адреса дома, работы или родителей для быстрого заказа.',
      defaultBadge: 'Основной',
      setAsDefault: 'Сделать основным',
      addressName: 'Название (например: Дом, Работа, Родители)',
      saveAddress: 'Сохранить адрес',
    },
    favorites: {
      title: 'Избранное',
      emptyTitle: 'Список избранного пуст',
      emptyDesc: 'Нажимайте на значок закладки на карточках услуг, чтобы быстро находить их.',
      exploreBtn: 'Перейти в каталог',
    },
    settings: {
      title: 'Настройки',
      language: 'Язык приложения',
      notifications: 'Уведомления в Telegram',
      notificationsDesc: 'Получать оповещения о смене статуса заявки',
      cityPref: 'Город по умолчанию',
      theme: 'Тема оформления',
    },
    help: {
      title: 'Помощь и поддержка',
      faq1Q: 'Как вызвать мастера в Таджикистане?',
      faq1A: 'Выберите категорию или найдите услугу через поиск, заполните форму с адресом и временем. Мастера в Душанбе, Худжанде и других городах получат оповещение.',
      faq2Q: 'Как оплачивать услугу?',
      faq2A: 'Оплата происходит напрямую мастеру после завершения работы: наличными или переводом через Korti Milli / Алиф Моби / Душанбе Сити.',
      faq3Q: 'Можно ли отменить заявку?',
      faq3A: 'Да, в любой момент до начала выполнения работ через экран деталей заявки.',
      faq4Q: 'В каких городах работает сервис?',
      faq4A: 'Сервис доступен в Душанбе, Худжанде, Кулябе, Бохтаре, Истаравшане и Турсунзаде.',
      contactSupport: 'Служба заботы',
      telegramSupport: 'Бот техподдержки',
    }
  },
  tg: {
    common: {
      appName: 'Dastras',
      tagline: 'Хизматрасониҳои маишӣ дар Тоҷикистон',
      loading: 'Боргирӣ...',
      save: 'Сабт кардан',
      cancel: 'Бекор кардан',
      delete: 'Нест кардан',
      edit: 'Таҳрир',
      close: 'Маҳкам кардан',
      back: 'Бозгашт',
      next: 'Оянда',
      submit: 'Фиристодан',
      confirm: 'Тасдиқ кардан',
      done: 'Тайёр',
      search: 'Ҷустуҷӯ',
      viewAll: 'Ҳама',
      currency: 'TJS',
      asap: 'Ҳарчи зудтар',
      selectCity: 'Интихоби шаҳр',
      error: 'Хатогӣ рӯй дод',
      success: 'Муваффақият',
      somoni: 'сомонӣ',
      active: 'Фаъол',
      completed: 'Иҷрошуда',
      cancelled: 'Бекоршуда',
    },
    nav: {
      home: 'Асосӣ',
      search: 'Ҷустуҷӯ',
      add: 'Эҷод',
      account: 'Ҳисоб',
    },
    home: {
      greeting: 'Салом',
      greetingMorning: 'Субҳ ба хайр',
      greetingDay: 'Рӯз ба хайр',
      greetingEvening: 'Шом ба хайр',
      searchPlaceholder: 'Ба шумо чӣ кӯмак лозим аст?',
      popularCategories: 'Хизматрасониҳои маъмул',
      popularNearYou: 'Дар наздикии шумо',
      howItWorks: 'Чӣ гуна кор мекунад',
      step1Title: '1. Хизматрасониро интихоб кунед',
      step1Desc: 'Категорияро интихоб кунед ё корро ҷустуҷӯ намоед.',
      step2Title: '2. Дархостро тавсиф диҳед',
      step2Desc: 'Акс илова кунед, суроға ва вақти мувофиқро нишон диҳед.',
      step3Title: '3. Корро қабул кунед',
      step3Desc: 'Ҳолати дархостро дар Telegram пайгирӣ кунед ва ба усто баҳо диҳед.',
      recommendedServices: 'Хизматрасониҳои тавсияшаванда',
      fromPrice: 'аз',
      quickBook: 'Дархост кардан',
      verifiedProviders: 'Устоҳои ботаҷриба',
      fastResponse: 'Ҷавоби зуд дар шаҳри шумо',
    },
    search: {
      title: 'Ҷустуҷӯи хизматрасонӣ',
      placeholder: 'сантехник, тозакунӣ, таъмири кондитсионер...',
      filterCategory: 'Категория',
      filterCity: 'Шаҳр',
      allCategories: 'Ҳама категорияҳо',
      allCities: 'Ҳама шаҳрҳо',
      noResults: 'Хизматрасонӣ ёфт нашуд',
      noResultsHint: 'Калимаи дигарро санҷед ё шаҳрро иваз кунед.',
      servicesFound: 'хизматрасонӣ ёфт шуд',
      startingFrom: 'Нарх аз',
    },
    addRequest: {
      heading: 'Дархости нав',
      stepOf: 'Қадам',
      step1Category: 'Категорияро интихоб кунед',
      step1CategorySub: 'Ба шумо кадом намуди хизмат лозим аст?',
      step2Title: 'Номи дархост',
      step2TitleSub: 'Кори лозимаро бо як ҷумла мухтасар нависед',
      step2Placeholder: 'масалан: Таъмири қубури об дар ошхона',
      step3Desc: 'Тавсифи муфассал',
      step3DescSub: 'Ҷузъиётро шарҳ диҳед, то усто асбоби лозимаро биёрад',
      step3Placeholder: 'Мушкилот, андоза ва талаботи махсусро нависед...',
      step4Photos: 'Аксҳо',
      step4PhotosSub: 'Аксҳо ба усто барои зудтар фаҳмидани кор кӯмак мекунанд',
      step4UploadHint: 'Аксро бор кунед (JPEG, PNG, WebP то 10 МБ)',
      step5Location: 'Суроғаи иҷрои кор',
      step5LocationSub: 'Усто ба куҷо биёяд?',
      useCurrentLocation: 'Муайянкунии макони ҳозира',
      manualAddress: 'Суроға дар Тоҷикистон',
      city: 'Шаҳр',
      district: 'Ноҳия / Маҳалла',
      street: 'Кӯча',
      house: 'Хона',
      apartment: 'Ҳуҷра / Офис',
      directions: 'Нишона барои усто',
      step6Schedule: 'Кай иҷро карда шавад?',
      step6ScheduleSub: 'Ҳарчи зудтар ё дар вақти муайян',
      asap: 'Ҳарчи зудтар',
      asapDesc: 'Усто дар фурсати кӯтоҳтарин меояд',
      scheduleLater: 'Барои рӯзи муайян',
      scheduleLaterDesc: 'Рӯз ва соати мувофиқро интихоб намоед',
      selectDate: 'Интихоби рӯз',
      selectTime: 'Интихоби вақт',
      step7Budget: 'Буҷаи шумо (ихтиёрӣ)',
      step7BudgetSub: 'Маблағи пешбинишударо бо сомонӣ (TJS) ворид кунед',
      noBudget: 'Бо маслиҳати усто',
      customBudget: 'Нишон додани маблағ',
      minBudget: 'Мин (сомонӣ)',
      maxBudget: 'Макс (сомонӣ)',
      step8Contact: 'Маълумоти тамос',
      step8ContactSub: 'Усто бо шумо тавассути Telegram ё занг тамос мегирад',
      fullName: 'Номи шумо',
      phone: 'Рақами телефон (+992 ...)',
      step9Review: 'Санҷиш ва тасдиқ',
      step9ReviewSub: 'Лутфан пеш аз фиристодан маълумотро санҷед',
      submitButton: 'Фиристодани дархост',
      successTitle: 'ДАРХОСТ ЭҶОД ШУД!',
      successDesc: 'Дархости шумо бо муваффақият сабт гардид ва ба устоҳои шаҳратон фиристода шуд.',
      requestNumber: 'Дархости №',
      viewRequestBtn: 'Дидани ҳолати дархост',
      backHomeBtn: 'Ба саҳифаи асосӣ',
    },
    requests: {
      myRequests: 'Дархостҳои ман',
      activeTab: 'Фаъол',
      completedTab: 'Иҷрошуда',
      cancelledTab: 'Бекоршуда',
      emptyTitle: 'Ҳоло дархосте нест',
      emptyDesc: 'Вақте ки шумо дархост эҷод мекунед, ҳолати он дар ин ҷо намоён мешавад.',
      createFirst: 'Эҷоди дархост',
      details: 'Ҷузъиёти дархост',
      status: 'Ҳолати ҷорӣ',
      timeline: 'Марҳилаҳои иҷро',
      location: 'Суроға',
      schedule: 'Вақти таъиншуда',
      budget: 'Буҷа',
      contact: 'Тамос',
      cancelRequest: 'Бекор кардани дархост',
      cancelConfirmTitle: 'Дархостро бекор мекунед?',
      cancelConfirmDesc: 'Оё шумо мутмаин ҳастед? Ба устоҳо хабар дода мешавад.',
      simulateProgress: 'Тағйири ҳолат (Демо)',
      simulateProgressHint: 'Барои санҷиши марҳилаҳои кори дархост',
      rateService: 'Баҳо додан ба кори усто',
    },
    statusTimeline: {
      submitted: 'Дархост фиристода шуд',
      submittedDesc: 'Дархост ба система ворид шуд',
      searching: 'Ҷустуҷӯи усто',
      searchingDesc: 'Ба устоҳои озод дар шаҳри шумо хабар фиристода мешавад',
      matched: 'Усто ёфт шуд',
      matchedDesc: 'Усто дархостро қабул кард ва омода мешавад',
      inProgress: 'Дар раванди кор',
      inProgressDesc: 'Усто корро иҷро карда истодааст',
      completed: 'Ба охир расид',
      completedDesc: 'Кор бомуваффақият анҷом ёфт. Метавонед баҳо диҳед!',
      cancelled: 'Бекор карда шуд',
      cancelledDesc: 'Дархост аз ҷониби корбар бекор шуд',
    },
    reviews: {
      title: 'Фикру мулоҳиза',
      ratingPrompt: 'Сифати хизматрасониро чӣ гуна баҳо медиҳед?',
      commentPlaceholder: 'Дар бораи сифати кор ва муомилаи усто нависед...',
      submitReview: 'Фиристодани баҳо',
      reviewedSuccess: 'Ташаккур! Баҳои шумо сабт шуд.',
      alreadyReviewed: 'Шумо аллакай ба ин хизматрасонӣ баҳо додаед.',
    },
    account: {
      title: 'Ҳисоби ман',
      myRequests: 'Дархостҳои ман',
      savedServices: 'Хизматҳои захирашуда',
      savedAddresses: 'Суроғаҳои ман',
      settings: 'Танзимот',
      helpSupport: 'Кӯмак ва Саволҳо',
      termsOfService: 'Шартҳои истифода',
      privacyPolicy: 'Сиёсати махфият',
      switchDemoUser: 'Ивази профили санҷишӣ (User A / B)',
      userRoleBadge: 'Муштарӣ (User)',
      activeCount: 'Фаъол',
      completedCount: 'Тайёр',
      savedCount: 'Захира',
    },
    addresses: {
      title: 'Суроғаҳои ман',
      addNew: 'Иловаи суроғаи нав',
      emptyTitle: 'Суроғае нест',
      emptyDesc: 'Суроғаҳои хона, кор ё волидонро барои фармоиши зуд сабт кунед.',
      defaultBadge: 'Асосӣ',
      setAsDefault: 'Асосӣ кардан',
      addressName: 'Номи суроға (масалан: Хона, Кор, Волидон)',
      saveAddress: 'Сабти суроға',
    },
    favorites: {
      title: 'Хизматҳои захирашуда',
      emptyTitle: 'Ҳоло хизмате захира нашудааст',
      emptyDesc: 'Ба нишони хатчӯб дар кортҳо пахш кунед, то ба зудӣ пайдо намоед.',
      exploreBtn: 'Кушодани каталог',
    },
    settings: {
      title: 'Танзимот',
      language: 'Забони барнома',
      notifications: 'Огоҳиномаҳо дар Telegram',
      notificationsDesc: 'Огоҳ шудан аз тағйири ҳолати дархост',
      cityPref: 'Шаҳри асосӣ',
      theme: 'Намуди зоҳирӣ',
    },
    help: {
      title: 'Кӯмак ва дастгирӣ',
      faq1Q: 'Чӣ тавр усторо дар Тоҷикистон даъват кунам?',
      faq1A: 'Категорияро интихоб кунед ё тавассути ҷустуҷӯ ёбед, шаклро бо суроға пур кунед. Устоҳо дар Душанбе, Хуҷанд ва дигар шаҳрҳо фавран огоҳ мешаванд.',
      faq2Q: 'Пардохт чӣ гуна сурат мегирад?',
      faq2A: 'Пардохт мустақиман ба худи усто пас аз анҷоми кор ба таври нақдӣ ё тавассути Корти Миллӣ / Алиф Моби / Душанбе Сити анҷом меёбад.',
      faq3Q: 'Оё дархостро бекор кардан мумкин аст?',
      faq3A: 'Бале, то сар шудани кори усто метавонед дархостро дар саҳифаи он бекор кунед.',
      faq4Q: 'Сервис дар кадом шаҳрҳо кор мекунад?',
      faq4A: 'Дар айни ҳол дар Душанбе, Хуҷанд, Кӯлоб, Бохтар, Истаравшан ва Турсунзода дастрас аст.',
      contactSupport: 'Хадамоти дастгирӣ',
      telegramSupport: 'Боти дастгирӣ дар Telegram',
    }
  },
  uz: {
    common: {
      appName: 'Dastras',
      tagline: 'Tojikistonda maishiy xizmatlar',
      loading: 'Yuklanmoqda...',
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      delete: 'O\'chirish',
      edit: 'Tahrirlash',
      close: 'Yopish',
      back: 'Orqaga',
      next: 'Keyingi',
      submit: 'Yuborish',
      confirm: 'Tasdiqlash',
      done: 'Tayyor',
      search: 'Qidiruv',
      viewAll: 'Hammasi',
      currency: 'TJS',
      asap: 'Imkon qadar tezroq',
      selectCity: 'Shaharni tanlang',
      error: 'Xatolik yuz berdi',
      success: 'Muvaffaqiyatli',
      somoni: 'somoni',
      active: 'Faol',
      completed: 'Bajarildi',
      cancelled: 'Bekor qilindi',
    },
    nav: {
      home: 'Bosh sahifa',
      search: 'Qidiruv',
      add: 'Yaratish',
      account: 'Profil',
    },
    home: {
      greeting: 'Assalomu alaykum',
      greetingMorning: 'Xayrli tong',
      greetingDay: 'Xayrli kun',
      greetingEvening: 'Xayrli kech',
      searchPlaceholder: 'Sizga qanday xizmat kerak?',
      popularCategories: 'Ommabop xizmatlar',
      popularNearYou: 'Yaqin-atrofdagi xizmatlar',
      howItWorks: 'Qanday ishlaydi',
      step1Title: '1. Xizmatni tanlang',
      step1Desc: 'Kategoriya yoki qidiruv orqali kerakli vazifani belgilang.',
      step2Title: '2. Buyurtmani tavsiflang',
      step2Desc: 'Rasm qo\'shing, Tojikistondagi manzil va vaqtni ko\'rsating.',
      step3Title: '3. Ishni qabul qiling',
      step3Desc: 'Telegram orqali holatni kuzatib boring va ustaga baho bering.',
      recommendedServices: 'Tavsiya etilgan xizmatlar',
      fromPrice: 'boshlab',
      quickBook: 'Buyurtma berish',
      verifiedProviders: 'Tajribali ustalar',
      fastResponse: 'Shahringizda tezkor javob',
    },
    search: {
      title: 'Xizmatlarni qidirish',
      placeholder: 'santexnik, tozalash, konditsioner ta\'mirlash...',
      filterCategory: 'Kategoriya',
      filterCity: 'Shahar',
      allCategories: 'Barcha kategoriyalar',
      allCities: 'Barcha shaharlar',
      noResults: 'Hech qanday xizmat topilmadi',
      noResultsHint: 'Boshqa kalit so\'zni qidiring yoki shaharni almashtiring.',
      servicesFound: 'ta xizmat topildi',
      startingFrom: 'Narxi',
    },
    addRequest: {
      heading: 'Yangi buyurtma',
      stepOf: 'Qadam',
      step1Category: 'Kategoriyani tanlang',
      step1CategorySub: 'Sizga qanday xizmat turi kerak?',
      step2Title: 'Buyurtma sarlavhasi',
      step2TitleSub: 'Kerakli ishni bitta jumla bilan qisqacha yozing',
      step2Placeholder: 'masalan: Oshxonadagi quvurni tuzatish',
      step3Desc: 'Batafsil tavsif',
      step3DescSub: 'Usta kerakli asboblarni olishi uchun tafsilotlarni yozing',
      step3Placeholder: 'Muammo, o\'lchamlar va maxsus talablarni kiriting...',
      step4Photos: 'Rasmlar',
      step4PhotosSub: 'Rasmlar ustaga ishni tezroq tushunishga yordam beradi',
      step4UploadHint: 'Rasm yuklang (JPEG, PNG, WebP 10MB gacha)',
      step5Location: 'Bajarilish manzili',
      step5LocationSub: 'Usta qayerga borishi kerak?',
      useCurrentLocation: 'Hozirgi joylashuvni aniqlash',
      manualAddress: 'Tojikistondagi manzil',
      city: 'Shahar',
      district: 'Tuman / Mahalla',
      street: 'Ko\'cha',
      house: 'Uy',
      apartment: 'Xonadon / Ofis',
      directions: 'Usta uchun mo\'ljal',
      step6Schedule: 'Qachon bajarilsin?',
      step6ScheduleSub: 'Shoshilinch yoki belgilangan vaqtda',
      asap: 'Imkon qadar tezroq',
      asapDesc: 'Usta eng qisqa vaqtda yetib boradi',
      scheduleLater: 'Belgilangan kunga',
      scheduleLaterDesc: 'Qulay kun va vaqt oralig\'ini tanlang',
      selectDate: 'Sanani tanlang',
      selectTime: 'Vaqtni tanlang',
      step7Budget: 'Byudjetingiz (ixtiyoriy)',
      step7BudgetSub: 'Mo\'ljallangan summani somoni (TJS) da kiriting',
      noBudget: 'Usta bilan kelishilgan holda',
      customBudget: 'Summani ko\'rsatish',
      minBudget: 'Min (somoni)',
      maxBudget: 'Maks (somoni)',
      step8Contact: 'Aloqa ma\'lumotlari',
      step8ContactSub: 'Usta siz bilan Telegram yoki telefon orqali bog\'lanadi',
      fullName: 'Ismingiz',
      phone: 'Telefon raqam (+992 ...)',
      step9Review: 'Tekshirish va tasdiqlash',
      step9ReviewSub: 'Yuborishdan oldin ma\'lumotlarni tekshiring',
      submitButton: 'Buyurtmani yuborish',
      successTitle: 'BUYURTMA QABUL QILINDI!',
      successDesc: 'Buyurtmangiz muvaffaqiyatli yaratildi va shahringizdagi ustalarga yuborildi.',
      requestNumber: 'Buyurtma №',
      viewRequestBtn: 'Holatni ko\'rish',
      backHomeBtn: 'Bosh sahifaga',
    },
    requests: {
      myRequests: 'Mening buyurtmalarim',
      activeTab: 'Faol',
      completedTab: 'Bajarilgan',
      cancelledTab: 'Bekor qilingan',
      emptyTitle: 'Hozircha buyurtmalar yo\'q',
      emptyDesc: 'Xizmatga buyurtma berganingizda, uning holati shu yerda ko\'rinadi.',
      createFirst: 'Buyurtma yaratish',
      details: 'Buyurtma tafsilotlari',
      status: 'Joriy holat',
      timeline: 'Bajarilish bosqichlari',
      location: 'Manzil',
      schedule: 'Belgilangan vaqt',
      budget: 'Byudjet',
      contact: 'Aloqa',
      cancelRequest: 'Buyurtmani bekor qilish',
      cancelConfirmTitle: 'Buyurtmani bekor qilasizmi?',
      cancelConfirmDesc: 'Haqiqatan ham bekor qilmoqchimisiz? Ustalarga xabar beriladi.',
      simulateProgress: 'Holatni o\'zgartirish (Demo)',
      simulateProgressHint: 'Bosqichlarni sinash uchun demo boshqaruv',
      rateService: 'Ustaga baho berish',
    },
    statusTimeline: {
      submitted: 'Buyurtma yuborildi',
      submittedDesc: 'Buyurtma tizimga qabul qilindi',
      searching: 'Usta qidirilmoqda',
      searchingDesc: 'Shahringizdagi bo\'sh ustalarga xabar berilmoqda',
      matched: 'Usta tayinlandi',
      matchedDesc: 'Usta buyurtmani qabul qildi va yo\'lga chiqmoqda',
      inProgress: 'Bajarilmoqda',
      inProgressDesc: 'Usta ishni bajarmoqda',
      completed: 'Bajarildi',
      completedDesc: 'Ish muvaffaqiyatli yakunlandi. Baho qoldirishingiz mumkin!',
      cancelled: 'Bekor qilindi',
      cancelledDesc: 'Buyurtma mijoz tomonidan bekor qilindi',
    },
    reviews: {
      title: 'Fikr bildirish',
      ratingPrompt: 'Xizmat sifatini qanday baholaysiz?',
      commentPlaceholder: 'Usta va ish sifati haqida bir necha so\'z yozing...',
      submitReview: 'Bahoni yuborish',
      reviewedSuccess: 'Rahmat! Sizning bahoyingiz saqlandi.',
      alreadyReviewed: 'Siz allaqachon ushbu xizmatga baho bergansiz.',
    },
    account: {
      title: 'Profil',
      myRequests: 'Mening buyurtmalarim',
      savedServices: 'Saqlangan xizmatlar',
      savedAddresses: 'Mening manzillarim',
      settings: 'Sozlamalar',
      helpSupport: 'Yordam va Savollar',
      termsOfService: 'Foydalanish shartlari',
      privacyPolicy: 'Maxfiylik siyosati',
      switchDemoUser: 'Sinov profilini almashtirish (User A / B)',
      userRoleBadge: 'Mijoz (User)',
      activeCount: 'Faol',
      completedCount: 'Tayyor',
      savedCount: 'Saqlangan',
    },
    addresses: {
      title: 'Mening manzillarim',
      addNew: 'Yangi manzil qo\'shish',
      emptyTitle: 'Saqlangan manzillar yo\'q',
      emptyDesc: 'Tezkor buyurtma uchun uy, ish yoki ota-onangiz manzilini saqlang.',
      defaultBadge: 'Asosiy',
      setAsDefault: 'Asosiy qilish',
      addressName: 'Manzil nomi (masalan: Uy, Ish, Ota-onam)',
      saveAddress: 'Manzilni saqlash',
    },
    favorites: {
      title: 'Saqlangan xizmatlar',
      emptyTitle: 'Hozircha saqlangan xizmatlar yo\'q',
      emptyDesc: 'Xizmatlarni tez topish uchun kartalardagi xatcho\'p belgisini bosing.',
      exploreBtn: 'Katalogga o\'tish',
    },
    settings: {
      title: 'Sozlamalar',
      language: 'Ilova tili',
      notifications: 'Telegram bildirishnomalari',
      notificationsDesc: 'Buyurtma holati o\'zgarganda xabardor bo\'lish',
      cityPref: 'Asosiy shahar',
      theme: 'Mavzu',
    },
    help: {
      title: 'Yordam va qo\'llab-quvvatlash',
      faq1Q: 'Tojikistonda ustani qanday chaqirish mumkin?',
      faq1A: 'Kategoriyani tanlang yoki qidiruv orqali toping, manzil va vaqt bilan shaklni to\'ldiring. Dushanbe, Xo\'jand va boshqa shaharlardagi ustalar darhol xabardor bo\'ladilar.',
      faq2Q: 'To\'lov qanday amalga oshiriladi?',
      faq2A: 'To\'lov ish bajarilgandan so\'ng bevosita ustaga naqd pulda yoki Korti Milli / Alif Mobi / Dushanbe City orqali to\'lanadi.',
      faq3Q: 'Buyurtmani bekor qilsa bo\'ladimi?',
      faq3A: 'Ha, usta ishni boshlashidan oldin buyurtma sahifasida bekor qilishingiz mumkin.',
      faq4Q: 'Xizmat qaysi shaharlarda ishlaydi?',
      faq4A: 'Hozirda Dushanbe, Xo\'jand, Ko\'lob, Boxtar, Istaravshan va Tursunzodada mavjud.',
      contactSupport: 'Qo\'llab-quvvatlash xizmati',
      telegramSupport: 'Telegram qo\'llab-quvvatlash boti',
    }
  }
};
