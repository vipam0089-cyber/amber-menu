/* =====================================================================
   بيانات المحل — عدّل من هنا وبس.
   كل حاجة على الصفحة بتتقرأ من الملف ده: الاسم، اللوجو، الأقسام،
   الأصناف والأحجام، رقم الواتساب، وإظهار الأسعار أو إخفاؤها.
   ===================================================================== */
window.SHOP = {
  id: 'royal-amber',
  name: 'عطور العنبر الملكي',
  eyebrow: 'منيو العطور',
  tagline: 'عطور شرقية وخلطات بتتعمل بالإيد في مصر — تختار اللي يعجبك وتطلبه على واتساب.',
  theme: 'gold',                                 // هوية أسود وذهبي
  logo: 'logo',
  cover: 'hero',
  openNow: true,
  openLabel: 'الطلب على واتساب',
  closedLabel: 'الطلب على واتساب',
  chips: ['توصيل لكل مصر', 'أحجام ٣٠ و٥٠ و١٠٠ مل', 'الطلب على واتساب'],

  /* ---------- الأسعار ---------- */
  showPrices: false,                             // false = الأسعار مخفية (وضع البراند الحالي)
                                                 // true  = تظهر الأسعار والإجمالي في الصفحة ورسالة الواتساب
  priceNote: 'الأسعار والتوصيل بالاتفاق على واتساب. ابعت طلبك وهنرد عليك بالسعر وميعاد التوصيل.',
  currency: 'ج.م',

  whatsapp: '201015633099',                      // رقم واتساب المحل بالكود الدولي، من غير + ولا مسافات
  phone: '01015633099',
  address: '',
  hours: '',
  deliveryNote: 'توصيل لكل محافظات مصر — التفاصيل بالاتفاق على واتساب',
  deliveryFee: 0,
  minOrder: 0,
  orderTypes: ['delivery'],                      // توصيل بس
  layout: 'rows',                                // 'rows' = صفوف مضغوطة بسعرين/تلاتة جانب بعض
                                                 // 'cards' = كروت كبيرة بالصور

  categories: [
    {
      id: 'him',
      name: 'عطور رجالي',
      icon: 'bottle',
      hero: 'hero',
      note: 'عطور رجالي — كل عطر بأحجام ٣٠ و٥٠ و١٠٠ مل.',
      items: [
        {
          id: 'khamra',
          name: 'خمرة',
          price: 220,
          desc: 'قرفة وجوزة الطيب وحبوب التونكا والعنبر — دافئ وجاذب.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 430 }] }
          ]
        },
        {
          id: 'sauvage',
          name: 'سوفاج',
          price: 230,
          desc: 'منعش وحاد، فوحانه قوي، يصلح لكل يوم.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 430 }] }
          ]
        },
        {
          id: 'invictus',
          name: 'إنفكتوس الكسير',
          price: 230,
          desc: 'حلو ومنعش، شبابي، مناسب للصيف والجيم.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 430 }] }
          ]
        },
        {
          id: 'stronger',
          name: 'سترونجر ويديو',
          price: 240,
          desc: 'فانيلا وتوابل، دافئ وثقيل للشتا.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 440 }] }
          ]
        },
        {
          id: 'black-xs',
          name: 'بلاك ليكسز',
          price: 250,
          desc: 'ليمون ولافندر فوق قلب جرجير ونسمات بحرية، وينتهي بعنبر وبتشولي.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 170 }, { label: '100 مل', delta: 450 }] }
          ]
        },
        {
          id: 'one-million',
          name: 'ون مليون',
          price: 240,
          desc: 'توابل ذهبية وحلاوة خفيفة، كلاسيكي للخروجات.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 440 }] }
          ]
        },
      ]
    },
    {
      id: 'her',
      name: 'عطور حريمي',
      icon: 'flower',
      hero: 'oud',
      note: 'عطور حريمي — كل عطر بأحجام ٣٠ و٥٠ و١٠٠ مل.',
      items: [
        {
          id: 'good-girl',
          name: 'جود جيرل',
          price: 250,
          desc: 'لوز وقهوة في الافتتاحية، قلب من الياسمين والورد، وقاعدة تونكا وكاكاو وصندل.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 170 }, { label: '100 مل', delta: 450 }] }
          ]
        },
        {
          id: 'libre',
          name: 'ليبر',
          price: 240,
          desc: 'لافندر وورد، حلو وأنيق وهادي.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 440 }] }
          ]
        },
        {
          id: 'si-blanc',
          name: 'سي بيانك',
          price: 240,
          desc: 'فانيلا ناعمة ومسك أبيض، نظيف وراقي.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 440 }] }
          ]
        },
        {
          id: 'shock',
          name: 'شوك شوجر',
          price: 230,
          desc: 'حلو جدًا، فانيليا وكراميل، للبنات اللي بتحب الحلاوة.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 430 }] }
          ]
        },
        {
          id: 'mancera-rose',
          name: 'مانسيرا روز فانيلا',
          price: 280,
          desc: 'ورد وفانيلا شرقي فخم، ثبات عالي.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 170 }, { label: '100 مل', delta: 500 }] }
          ]
        },
        {
          id: 'black-opium',
          name: 'بلاك أوبيوم',
          price: 260,
          desc: 'قهوة وفانيلا، ليلي وجاذب.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 170 }, { label: '100 مل', delta: 460 }] }
          ]
        },
      ]
    },
    {
      id: 'eastern',
      name: 'شرقي وخليجي',
      icon: 'flame',
      hero: 'tools',
      note: 'عطور شرقية ثابتة، مناسبة للسهرات والمناسبات.',
      items: [
        {
          id: 'oud-abyad',
          name: 'عود أبيض',
          price: 250,
          desc: 'عود أبيض ناعم، دفء شرقي وثبات يدوم طول اليوم.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 150 }, { label: '100 مل', delta: 450 }] }
          ]
        },
        {
          id: 'sultan',
          name: 'سلطان العطور',
          price: 280,
          desc: 'خلطة سلطانية غنية، للي بيحب العطر الثقيل اللي بيفضل معاه.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 170 }, { label: '100 مل', delta: 500 }] }
          ]
        },
        {
          id: 'black-oud',
          name: 'بلاك عود',
          price: 260,
          desc: 'عود غامق بلمسة دخانية، للسهرات والمناسبات.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 470 }] }
          ]
        },
        {
          id: 'imperial',
          name: 'امبريال فالي',
          price: 240,
          desc: 'شرقي كلاسيكي هادي، راقي ومش مزعج.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 150 }, { label: '100 مل', delta: 440 }] }
          ]
        },
        {
          id: 'torab',
          name: 'تراب الذهب',
          price: 250,
          desc: 'عود ومسك دافئ، ثباته عالي على الهدوم.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 160 }, { label: '100 مل', delta: 470 }] }
          ]
        },
        {
          id: 'oud-bouquet',
          name: 'عود بوكيه',
          price: 240,
          desc: 'بوكيه عود متوازن، حلو وخفيف نسبيًا.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 150 }, { label: '100 مل', delta: 440 }] }
          ]
        },
      ]
    },
    {
      id: 'niche',
      name: 'نيتش وفخم',
      icon: 'star',
      hero: 'hero',
      note: 'خلطات مركّزة وفخمة، لفوحان أطول وطابع مميز.',
      items: [
        {
          id: 'baccarat',
          name: 'بكرات روج',
          price: 320,
          desc: 'حلو زجاجي، فوحانه عالي، والأكثر طلبًا عندنا.',
          badge: 'الأكثر طلبًا',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 560 }] }
          ]
        },
        {
          id: 'black-afgano',
          name: 'بلاك أفغانو',
          price: 320,
          desc: 'تبغ وعود وحشيش، ثقيل ومميز.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 560 }] }
          ]
        },
        {
          id: 'tobacco-vanilla',
          name: 'توباكو فانيلا',
          price: 340,
          desc: 'تبغ وفانيلا، دافئ وفخم للشتا.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 580 }] }
          ]
        },
        {
          id: 'afternoon-swim',
          name: 'أفتر نون سويم',
          price: 320,
          desc: 'حمضيات وبحر، صيفي ومنعش.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 560 }] }
          ]
        },
        {
          id: 'imagination',
          name: 'إمجيشنس',
          price: 340,
          desc: 'شاي وليمون وفانيلا، نضيف ومميز.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 580 }] }
          ]
        },
        {
          id: 'black-orchid',
          name: 'بلاك أوركيد',
          price: 300,
          desc: 'زهور داكنة وفواكه، غامق وجاذب.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: '30 مل', delta: 0 }, { label: '50 مل', delta: 200 }, { label: '100 مل', delta: 550 }] }
          ]
        },
      ]
    },
  ]
};
