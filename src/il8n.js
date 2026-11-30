import { createI18n } from 'vue-i18n';

export const RTL_LOCALES = ['ar'];

export function applyDirection(lang) {
  const normalized = (lang || 'en').toLowerCase();
  const isRtl = RTL_LOCALES.includes(normalized);
  if (typeof document !== 'undefined') {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = normalized;
  }
}

export const messages = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      portfolio: 'Portfolio',
      contact: 'Contact',
      cta: 'Contact Me',
      admin_tooltip: 'Admin Access Control',
      admin_hub: 'Admin Control Hub',
      select_language: 'Select Language'
    },
    hero: {
      hello: 'Hello, I am',
      roles: ['Full Stack Developer', 'Machine Learning Engineer'],
      desc: 'I am an Android, Web, and Machine Learning developer focused on building smart applications with clean code.',
      projects_btn: 'View Projects',
      cv_btn: 'Download CV',
      scroll: 'Scroll',
      cv_updating_title: 'Currently Updating',
      cv_updating_text: 'The CV document is currently being updated. Please check back in a little while!',
      cv_updating_btn: 'Got it'
    },
    about: {
      eyebrow: 'About Me',
      title_part1: 'About',
      title_part2: 'Me',
      subtitle: 'Fullstack Developer & JavaScript Specialist',
      desc_1: 'I am a Fullstack Developer with 5 years of experience in building dynamic and scalable web applications. My primary focus is on the JavaScript ecosystem, spanning from frontend to backend.',
      desc_2: 'I am highly enthusiastic about writing efficient code using modern frameworks. To me, JavaScript is not just a programming language, but a core tool for turning complex ideas into real digital solutions.',
      stats: {
        exp: '5 Years Experience',
        projects: '20+ Projects Completed'
      },
      read_more: 'Read Full Profile',
      features: [
        {
          title: 'Clean Architecture',
          description: 'Writing modular, maintainable, and scalable code for long-term reliability.'
        },
        {
          title: 'Modern UI/UX',
          description: 'Crafting responsive, intuitive interfaces with smooth interactions and dark mode.'
        },
        {
          title: 'Fast Performance',
          description: 'Optimizing load times, state management, and backend queries for peak speed.'
        },
        {
          title: 'Team Collaboration',
          description: 'Communicating clearly with designers, engineers, and stakeholders to ship fast.'
        }
      ]
    },
    portfolio: {
      eyebrow: 'Selected Work',
      title_part1: 'My',
      title_part2: 'Portfolio',
      tabs: {
        projects: 'Projects',
        certificates: 'Certificates',
        tech: 'Technologies'
      },
      progress: 'Progress',
      recent_activity: 'Recent Activity',
      details: 'Details',
      verify: 'Verify Certificate',
      stats: {
        repos: 'Repositories',
        followers: 'Followers',
        following: 'Following',
        gists: 'Gists'
      },
      projects_tab: {
        empty: 'No public repositories found on GitHub.',
        timeline: 'Timeline',
        view_repo: 'View Repository'
      },
      certificates_tab: {
        search_placeholder: 'Search certificate or issuer...',
        sort_newest: 'Newest first',
        sort_oldest: 'Oldest first',
        empty: 'No public certificates available yet.',
        no_match_prefix: 'No certificates match',
        clear_search: 'Clear search',
        pdf_doc: 'PDF Document'
      },
      tech_tab: {
        source_note: 'Language data is calculated directly from public repositories',
        empty: 'No language data found.',
        footer_note: 'Percentages are calculated from total code bytes per language across all public repositories.'
      }
    },
    skills: {
      title_part1: 'My',
      title_part2: 'Skills',
      subtitle: 'Technologies and tools I use to build smart and scalable applications.',
      learning_label: 'Currently Researching & Learning:'
    },
    contact: {
      eyebrow: 'Contact',
      title_part1: 'Contact',
      title_part2: 'Me',
      subtitle: 'Have an interesting project or idea? Let\'s discuss and bring it to life!',
      connect_title: 'Let\'s Connect',
      connect_desc: 'I am always open to discussing new projects, creative opportunities, or collaborations as a Fullstack Developer.',
      send_btn: 'Send Message',
      info: {
        email: 'Email',
        whatsapp: 'WhatsApp',
        location: 'Location'
      },
      form: {
        name_label: 'Name',
        name_placeholder: 'Your name',
        email_label: 'Email',
        email_placeholder: 'name@email.com',
        message_label: 'Message',
        message_placeholder: 'Tell me about your project, collaboration, or just say hello...',
        error_empty: 'Please fill in all fields first.',
        success_wa: 'Success — opening WhatsApp...',
        submitting: 'Processing...',
        wa_note: 'Messages will be redirected to WhatsApp — replies are usually quick.',
        wa_greeting: 'Hello Abidzar, I am'
      }
    },
    footer: {
      navigation: 'Navigation',
      follow_me: 'Follow Me',
      rights: 'ALL RIGHTS RESERVED.',
      privacy: 'Privacy',
      terms: 'Terms'
    }
  },

  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      portfolio: 'Portofolio',
      contact: 'Kontak',
      cta: 'Hubungi Saya',
      admin_tooltip: 'Kontrol Akses Admin',
      admin_hub: 'Admin Control Hub',
      select_language: 'Pilih Bahasa'
    },
    hero: {
      hello: 'Halo, Saya',
      roles: ['Pengembang Full Stack', 'Insinyur Machine Learning'],
      desc: 'Saya pengembang Android, Web, dan Machine Learning yang fokus pada aplikasi cerdas dengan kode bersih.',
      projects_btn: 'Lihat Proyek',
      cv_btn: 'Unduh CV',
      scroll: 'Gulir',
      cv_updating_title: 'Sedang Diperbarui',
      cv_updating_text: 'Dokumen CV saat ini sedang dalam tahap pembaruan. Silakan periksa kembali beberapa saat lagi!',
      cv_updating_btn: 'Mengerti'
    },
    about: {
      eyebrow: 'Tentang Saya',
      title_part1: 'Tentang',
      title_part2: 'Saya',
      subtitle: 'Fullstack Developer & JavaScript Specialist',
      desc_1: 'Saya adalah seorang Fullstack Developer dengan 5 tahun pengalaman dalam membangun aplikasi web yang dinamis dan skalabel. Fokus utama saya adalah pada ekosistem JavaScript, mulai dari frontend hingga backend.',
      desc_2: 'Saya sangat antusias dalam menulis kode yang efisien menggunakan framework modern. Bagi saya, JavaScript bukan sekadar bahasa pemrograman, melainkan alat utama untuk mengubah ide kompleks menjadi solusi digital yang nyata.',
      stats: {
        exp: '5 Tahun Pengalaman',
        projects: '20+ Proyek Selesai'
      },
      read_more: 'Baca Profil Lengkap',
      features: [
        {
          title: 'Arsitektur Bersih',
          description: 'Menulis kode yang modular, mudah dipelihara, dan skalabel untuk keandalan jangka panjang.'
        },
        {
          title: 'UI/UX Modern',
          description: 'Merancang antarmuka responsif dan intuitif dengan interaksi halus serta dukungan dark mode.'
        },
        {
          title: 'Performa Cepat',
          description: 'Mengoptimalkan kecepatan muat, manajemen state, dan kueri backend untuk performa maksimal.'
        },
        {
          title: 'Kolaborasi Tim',
          description: 'Berkomunikasi jelas bersama desainer, engineer, dan pemangku kepentingan untuk rilis cepat.'
        }
      ]
    },
    portfolio: {
      eyebrow: 'Karya Pilihan',
      title_part1: 'Portofolio',
      title_part2: 'Saya',
      tabs: {
        projects: 'Proyek',
        certificates: 'Sertifikat',
        tech: 'Teknologi'
      },
      progress: 'Progres',
      recent_activity: 'Aktivitas Terbaru',
      details: 'Detail',
      verify: 'Verifikasi Sertifikat',
      stats: {
        repos: 'Repositori',
        followers: 'Pengikut',
        following: 'Mengikuti',
        gists: 'Gists'
      },
      projects_tab: {
        empty: 'Belum ada repositori publik di GitHub.',
        timeline: 'Linimasa',
        view_repo: 'Lihat Repositori'
      },
      certificates_tab: {
        search_placeholder: 'Cari sertifikat atau issuer...',
        sort_newest: 'Terbaru dulu',
        sort_oldest: 'Terlama dulu',
        empty: 'Belum ada sertifikat publik yang ditampilkan.',
        no_match_prefix: 'Tidak ada sertifikat yang cocok dengan',
        clear_search: 'Hapus pencarian',
        pdf_doc: 'Dokumen PDF'
      },
      tech_tab: {
        source_note: 'Data bahasa dihitung langsung dari repositori publik',
        empty: 'Tidak ada data bahasa yang ditemukan.',
        footer_note: 'Persentase dihitung dari jumlah byte kode per bahasa di seluruh repositori publik.'
      }
    },
    skills: {
      title_part1: 'Keahlian',
      title_part2: 'Saya',
      subtitle: 'Teknologi dan tools yang saya gunakan untuk membangun aplikasi cerdas dan skalabel.',
      learning_label: 'Sedang Mendalami Riset & Teknologi Baru:'
    },
    contact: {
      eyebrow: 'Kontak',
      title_part1: 'Hubungi',
      title_part2: 'Saya',
      subtitle: 'Punya project atau ide menarik? Mari diskusi dan wujudkan bersama!',
      connect_title: 'Mari Terhubung',
      connect_desc: 'Saya selalu terbuka untuk diskusi tentang proyek baru, peluang kreatif, atau kerjasama sebagai Fullstack Developer.',
      send_btn: 'Kirim Pesan',
      info: {
        email: 'Email',
        whatsapp: 'WhatsApp',
        location: 'Lokasi'
      },
      form: {
        name_label: 'Nama',
        name_placeholder: 'Nama kamu',
        email_label: 'Email',
        email_placeholder: 'nama@email.com',
        message_label: 'Pesan',
        message_placeholder: 'Ceritakan project, kolaborasi, atau sekadar menyapa...',
        error_empty: 'Lengkapi semua kolom dulu ya.',
        success_wa: 'Berhasil — membuka WhatsApp...',
        submitting: 'Memproses...',
        wa_note: 'Pesan akan diarahkan ke WhatsApp — balasan biasanya cepat.',
        wa_greeting: 'Halo Abidzar, saya'
      }
    },
    footer: {
      navigation: 'Navigasi',
      follow_me: 'Ikuti Saya',
      rights: 'HAK CIPTA DILINDUNGI.',
      privacy: 'Privasi',
      terms: 'Ketentuan'
    }
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من أنا',
      portfolio: 'المعرض',
      contact: 'اتصل بي',
      cta: 'تواصل معي',
      admin_tooltip: 'لوحة تحكم المسؤول',
      admin_hub: 'مركز تحكم المسؤول',
      select_language: 'اختر اللغة'
    },
    hero: {
      hello: 'مرحباً، أنا',
      roles: ['مطور ويب شامل', 'مهندس تعلم الآلة'],
      desc: 'أنا مطور تطبيقات أندرويد، ويب، وتعلّم الآلة، أركز على بناء تطبيقات ذكية باستخدام كود نظيف.',
      projects_btn: 'عرض المشاريع',
      cv_btn: 'تحميل السيرة الذاتية',
      scroll: 'تصفح',
      cv_updating_title: 'جاري التحديث',
      cv_updating_text: 'يتم تحديث ملف السيرة الذاتية حالياً. يرجى التحقق مرة أخرى بعد قليل!',
      cv_updating_btn: 'حسناً'
    },
    about: {
      eyebrow: 'نبذة عني',
      title_part1: 'نبذة',
      title_part2: 'عني',
      subtitle: 'مطور ويب شامل ومختص في جافا سكريبت',
      desc_1: 'أنا مطور ويب شامل (Fullstack) أمتلك 5 سنوات من الخبرة في بناء تطبيقات ويب ديناميكية وقابلة للتطوير. ينصب تركيزي الأساسي على بيئة عمل جافا سكريبت، بدءاً من الواجهات الأمامية وحتى الخلفية.',
      desc_2: 'لدي شغف كبير بكتابة أكواد برمجية فعالة باستخدام الأطر الحديثة. بالنسبة لي، جافا سكريبت ليست مجرد لغة برمجة، بل هي الأداة الأساسية لتحويل الأفكار المعقدة إلى حلول رقمية ملموسة.',
      stats: {
        exp: 'خبرة 5 سنوات',
        projects: 'إنجاز +20 مشروعاً'
      },
      read_more: 'اقرأ الملف الشخصي الكامل',
      features: [
        {
          title: 'هندسة برمجية نظيفة',
          description: 'كتابة أكواد منظمة وقابلة للصيانة والتوسع لضمان الاعتمادية على المدى الطويل.'
        },
        {
          title: 'تصميم واجهات حديث',
          description: 'ابتكار واجهات متجاوبة وسهلة الاستخدام مع تفاعلات سلسة ودعم الوضع الليلي.'
        },
        {
          title: 'أداء فائق السرعة',
          description: 'تحسين سرعة التحميل وإدارة الحالة واستعلامات الخادم لتحقيق أفضل أداء.'
        },
        {
          title: 'العمل الجماعي',
          description: 'التواصل بوضوح مع المصممين والمطورين لإنجاز المشاريع بكفاءة وسرعة.'
        }
      ]
    },
    portfolio: {
      eyebrow: 'أعمال مختارة',
      title_part1: 'معرض',
      title_part2: 'أعمالي',
      tabs: {
        projects: 'المشاريع',
        certificates: 'الشهادات',
        tech: 'التقنيات'
      },
      progress: 'التقدم',
      recent_activity: 'آخر الأنشطة',
      details: 'التفاصيل',
      verify: 'التحقق من الشهادة',
      stats: {
        repos: 'المستودعات',
        followers: 'المتابعون',
        following: 'أتابعهم',
        gists: 'المقتطفات'
      },
      projects_tab: {
        empty: 'لا توجد مستودعات عامة على GitHub حتى الآن.',
        timeline: 'الجدول الزمني',
        view_repo: 'عرض المستودع'
      },
      certificates_tab: {
        search_placeholder: 'ابحث عن شهادة أو جهة مانحة...',
        sort_newest: 'الأحدث أولاً',
        sort_oldest: 'الأقدم أولاً',
        empty: 'لا توجد شهادات عامة معروضة حالياً.',
        no_match_prefix: 'لا توجد شهادات تطابق',
        clear_search: 'مسح البحث',
        pdf_doc: 'مستند PDF'
      },
      tech_tab: {
        source_note: 'يتم احتساب بيانات اللغات مباشرة من المستودعات العامة',
        empty: 'لم يتم العثور على بيانات لغات.',
        footer_note: 'تُحسب النسب المئوية من إجمالي حجم الكود لكل لغة عبر جميع المستودعات العامة.'
      }
    },
    skills: {
      title_part1: 'مهاراتي',
      title_part2: 'البرمجية',
      subtitle: 'التقنيات والأدوات التي أستخدمها لبناء تطبيقات ذكية وقابلة للتطوير.',
      learning_label: 'أقوم حالياً بالبحث وتعلّم تقنيات جديدة:'
    },
    contact: {
      eyebrow: 'تواصل',
      title_part1: 'تواصل',
      title_part2: 'معي',
      subtitle: 'هل لديك مشروع أو فكرة مثيرة للاهتمام؟ دعنا نناقشها ونحولها إلى واقع!',
      connect_title: 'دعنا نتواصل',
      connect_desc: 'أنا منفتح دائماً لمناقشة المشاريع الجديدة، الفرص الإبداعية، أو التعاون بصفتي مطور ويب شامل.',
      send_btn: 'إرسال الرسالة',
      info: {
        email: 'البريد الإلكتروني',
        whatsapp: 'واتساب',
        location: 'الموقع'
      },
      form: {
        name_label: 'الاسم',
        name_placeholder: 'اسمك',
        email_label: 'البريد الإلكتروني',
        email_placeholder: 'name@email.com',
        message_label: 'الرسالة',
        message_placeholder: 'أخبرني عن مشروعك أو التعاون أو ألقِ التحية فقط...',
        error_empty: 'يرجى تعبئة جميع الحقول أولاً.',
        success_wa: 'تم بنجاح — جاري فتح واتساب...',
        submitting: 'جاري المعالجة...',
        wa_note: 'سيتم توجيه الرسالة إلى واتساب — عادةً ما يكون الرد سريعاً.',
        wa_greeting: 'مرحباً أبيدزار، أنا'
      }
    },
    footer: {
      navigation: 'التنقل',
      follow_me: 'تابعني',
      rights: 'جميع الحقوق محفوظة.',
      privacy: 'الخصوصية',
      terms: 'الشروط'
    }
  },

  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      portfolio: 'Portafolio',
      contact: 'Contacto',
      cta: 'Contáctame',
      admin_tooltip: 'Control de Acceso Admin',
      admin_hub: 'Panel de Control Admin',
      select_language: 'Seleccionar Idioma'
    },
    hero: {
      hello: 'Hola, soy',
      roles: ['Desarrollador Full Stack', 'Ingeniero de Machine Learning'],
      desc: 'Soy un desarrollador de Android, Web y Machine Learning enfocado en crear aplicaciones inteligentes con código limpio.',
      projects_btn: 'Ver Proyectos',
      cv_btn: 'Descargar CV',
      scroll: 'Desplazar',
      cv_updating_title: 'Actualizando',
      cv_updating_text: 'El documento del CV se está actualizando en este momento. ¡Por favor, vuelve a intentarlo pronto!',
      cv_updating_btn: 'Entendido'
    },
    about: {
      eyebrow: 'Sobre Mí',
      title_part1: 'Sobre',
      title_part2: 'Mí',
      subtitle: 'Desarrollador Fullstack y Especialista en JavaScript',
      desc_1: 'Soy un Desarrollador Fullstack con 5 años de experiencia en la creación de aplicaciones web dinámicas y escalables. Mi enfoque principal está en el ecosistema de JavaScript, abarcando desde el frontend hasta el backend.',
      desc_2: 'Me entusiasma mucho escribir código eficiente utilizando frameworks modernos. Para mí, JavaScript no es solo un lenguaje de programación, sino una herramienta fundamental para transformar ideas complejas en soluciones digitales reales.',
      stats: {
        exp: '5 Años de Experiencia',
        projects: '20+ Proyectos Completados'
      },
      read_more: 'Leer Perfil Completo',
      features: [
        {
          title: 'Arquitectura Limpia',
          description: 'Código modular, mantenible y escalable para garantizar fiabilidad a largo plazo.'
        },
        {
          title: 'UI/UX Moderno',
          description: 'Interfaces responsivas e intuitivas con interacciones fluidas y modo oscuro.'
        },
        {
          title: 'Alto Rendimiento',
          description: 'Optimización de tiempos de carga, gestión de estado y consultas al servidor.'
        },
        {
          title: 'Colaboración',
          description: 'Comunicación clara con diseñadores e ingenieros para entregas ágiles.'
        }
      ]
    },
    portfolio: {
      eyebrow: 'Trabajo Seleccionado',
      title_part1: 'Mi',
      title_part2: 'Portafolio',
      tabs: {
        projects: 'Proyectos',
        certificates: 'Certificados',
        tech: 'Tecnología'
      },
      progress: 'Progreso',
      recent_activity: 'Actividad Reciente',
      details: 'Detalles',
      verify: 'Verificar Certificado',
      stats: {
        repos: 'Repositorios',
        followers: 'Seguidores',
        following: 'Siguiendo',
        gists: 'Gists'
      },
      projects_tab: {
        empty: 'No hay repositorios públicos en GitHub.',
        timeline: 'Cronología',
        view_repo: 'Ver Repositorio'
      },
      certificates_tab: {
        search_placeholder: 'Buscar certificado o emisor...',
        sort_newest: 'Más recientes',
        sort_oldest: 'Más antiguos',
        empty: 'Aún no hay certificados públicos disponibles.',
        no_match_prefix: 'No hay certificados que coincidan con',
        clear_search: 'Borrar búsqueda',
        pdf_doc: 'Documento PDF'
      },
      tech_tab: {
        source_note: 'Los datos de lenguajes se calculan directamente desde repositorios públicos',
        empty: 'No se encontraron datos de lenguajes.',
        footer_note: 'Los porcentajes se calculan a partir de los bytes de código por lenguaje en todos los repositorios públicos.'
      }
    },
    skills: {
      title_part1: 'Mis',
      title_part2: 'Habilidades',
      subtitle: 'Tecnologías y herramientas que utilizo para construir aplicaciones inteligentes y escalables.',
      learning_label: 'Investigando y Aprendiendo Actualmente:'
    },
    contact: {
      eyebrow: 'Contacto',
      title_part1: 'Contactar',
      title_part2: 'Conmigo',
      subtitle: '¿Tienes un proyecto o idea interesante? ¡Hablemos y hagámoslo realidad!',
      connect_title: 'Conectemos',
      connect_desc: 'Siempre estoy abierto a discutir nuevos proyectos, oportunidades creativas o colaboraciones como Desarrollador Fullstack.',
      send_btn: 'Enviar Mensaje',
      info: {
        email: 'Correo',
        whatsapp: 'WhatsApp',
        location: 'Ubicación'
      },
      form: {
        name_label: 'Nombre',
        name_placeholder: 'Tu nombre',
        email_label: 'Correo electrónico',
        email_placeholder: 'nombre@email.com',
        message_label: 'Mensaje',
        message_placeholder: 'Cuéntame sobre tu proyecto, colaboración o simplemente saluda...',
        error_empty: 'Por favor, completa todos los campos primero.',
        success_wa: 'Éxito — abriendo WhatsApp...',
        submitting: 'Procesando...',
        wa_note: 'Los mensajes se redirigirán a WhatsApp — las respuestas suelen ser rápidas.',
        wa_greeting: 'Hola Abidzar, soy'
      }
    },
    footer: {
      navigation: 'Navegación',
      follow_me: 'Sígueme',
      rights: 'TODOS LOS DERECHOS RESERVADOS.',
      privacy: 'Privacidad',
      terms: 'Términos'
    }
  },

  jp: {
    nav: {
      home: 'ホーム',
      about: '自己紹介',
      portfolio: 'ポートフォリオ',
      contact: 'お問い合わせ',
      cta: '連絡する',
      admin_tooltip: '管理者アクセス制御',
      admin_hub: '管理コントロールハブ',
      select_language: '言語を選択'
    },
    hero: {
      hello: 'こんにちは、私は',
      roles: ['フルスタック開発者', '機械学習エンジニア'],
      desc: 'クリーンなコードでスマートなアプリケーションを構築することに注力している、Android、Web、および機械学習の開発者です。',
      projects_btn: 'プロジェクトを見る',
      cv_btn: 'CVをダウンロード',
      scroll: 'スクロール',
      cv_updating_title: '更新中',
      cv_updating_text: '現在CVドキュメントを更新しています。しばらくしてからもう一度ご確認ください！',
      cv_updating_btn: '了解'
    },
    about: {
      eyebrow: '自己紹介',
      title_part1: '私に',
      title_part2: 'ついて',
      subtitle: 'フルスタック開発者＆JavaScriptスペシャリスト',
      desc_1: '私は動的でスケーラブルなWebアプリケーションの構築において5年の経験を持つフルスタック開発者です。主な専門は、フロントエンドからバックエンドに及ぶJavaScriptのエコシステムです。',
      desc_2: 'モダンなフレームワークを使用して効率的なコードを書くことに非常に熱心です。私にとってJavaScriptは単なるプログラミング言語ではなく、複雑なアイデアを具体的なデジタルソリューションに変えるためのコアツールです。',
      stats: {
        exp: '5年の経験',
        projects: '20以上のプロジェクト完了'
      },
      read_more: '詳細プロフィールを読む',
      features: [
        {
          title: 'クリーンアーキテクチャ',
          description: '長期的な信頼性のために、モジュール式で保守性と拡張性の高いコードを記述します。'
        },
        {
          title: 'モダンUI/UX',
          description: '滑らかなインタラクションとダークモードを備えた直感的でレスポンシブなUIを設計します。'
        },
        {
          title: '高速パフォーマンス',
          description: '読み込み速度、状態管理、バックエンドクエリを最適化し、最高の速度を引き出します。'
        },
        {
          title: 'チーム連携',
          description: 'デザイナーやエンジニアと円滑に連携し、迅速なリリースを実現します。'
        }
      ]
    },
    portfolio: {
      eyebrow: '厳選された作品',
      title_part1: 'マイ',
      title_part2: 'ポートフォリオ',
      tabs: {
        projects: 'プロジェクト',
        certificates: '証明書',
        tech: '技術スタック'
      },
      progress: '進捗状況',
      recent_activity: '最近の活動',
      details: '詳細',
      verify: '証明書を検証',
      stats: {
        repos: 'リポジトリ',
        followers: 'フォロワー',
        following: 'フォロー中',
        gists: 'Gist'
      },
      projects_tab: {
        empty: 'GitHubに公開リポジトリがありません。',
        timeline: 'タイムライン',
        view_repo: 'リポジトリを見る'
      },
      certificates_tab: {
        search_placeholder: '証明書または発行元を検索...',
        sort_newest: '新しい順',
        sort_oldest: '古い順',
        empty: '公開されている証明書はまだありません。',
        no_match_prefix: '一致する証明書が見つかりません：',
        clear_search: '検索をクリア',
        pdf_doc: 'PDFドキュメント'
      },
      tech_tab: {
        source_note: '言語データは公開リポジトリから直接集計されています',
        empty: '言語データが見つかりません。',
        footer_note: '割合はすべての公開リポジトリにおける言語ごとのコードバイト数から計算されています。'
      }
    },
    skills: {
      title_part1: '私の',
      title_part2: 'スキル',
      subtitle: 'スマートでスケーラブルなアプリケーションを構築するために使用しているテクノロジーとツール。',
      learning_label: '現在研究・学習中の技術:'
    },
    contact: {
      eyebrow: 'お問い合わせ',
      title_part1: 'お問い',
      title_part2: '合わせ',
      subtitle: '面白いプロジェクトやアイデアをお持ちですか？一緒に話し合って形にしましょう！',
      connect_title: 'つながる',
      connect_desc: 'フルスタック開発者として、新しいプロジェクト、クリエイティブな機会、またはコラボレーションについての話し合いをいつでも歓迎します。',
      send_btn: 'メッセージを送信',
      info: {
        email: 'メール',
        whatsapp: 'WhatsApp',
        location: '所在地'
      },
      form: {
        name_label: 'お名前',
        name_placeholder: 'あなたのお名前',
        email_label: 'メールアドレス',
        email_placeholder: 'name@email.com',
        message_label: 'メッセージ',
        message_placeholder: 'プロジェクトやコラボレーションについてお聞かせください...',
        error_empty: 'すべての項目を入力してください。',
        success_wa: '送信完了 — WhatsAppを開いています...',
        submitting: '処理中...',
        wa_note: 'メッセージはWhatsAppに転送されます — 通常すぐに返信します。',
        wa_greeting: 'こんにちはAbidzarさん、私は'
      }
    },
    footer: {
      navigation: 'ナビゲーション',
      follow_me: 'フォローする',
      rights: 'ALL RIGHTS RESERVED.',
      privacy: 'プライバシー',
      terms: '利用規約'
    }
  },

  kr: {
    nav: {
      home: '홈',
      about: '소개',
      portfolio: '포트폴리오',
      contact: '연락처',
      cta: '문의하기',
      admin_tooltip: '관리자 접근 제어',
      admin_hub: '관리자 제어 허브',
      select_language: '언어 선택'
    },
    hero: {
      hello: '안녕하세요, 저는',
      roles: ['풀스택 개발자', '머신러닝 엔지니어'],
      desc: '클린 코드로 스마트한 애플리케이션을 구축하는 데 집중하는 Android, 웹 및 머신러닝 개발자입니다.',
      projects_btn: '프로젝트 보기',
      cv_btn: '이력서 다운로드',
      scroll: '스크롤',
      cv_updating_title: '업데이트 중',
      cv_updating_text: '이력서 문서가 현재 업데이트 중입니다. 잠시 후 다시 확인해 주세요!',
      cv_updating_btn: '확인'
    },
    about: {
      eyebrow: '소개',
      title_part1: '나에',
      title_part2: '대하여',
      subtitle: '풀스택 개발자 & JavaScript 전문가',
      desc_1: '저는 동적이고 확장 가능한 웹 애플리케이션을 구축한 5년의 경험을 가진 풀스택 개발자입니다. 주력 분야는 프론트엔드부터 백엔드까지 아우르는 JavaScript 생태계입니다.',
      desc_2: '현대적인 프레임워크를 사용하여 효율적인 코드를 작성하는 것에 큰 열정을 가지고 있습니다. 저에게 JavaScript는 단순한 프로그래밍 언어가 아니라, 복잡한 아이디어를 실질적인 디지털 솔루션으로 전환하는 핵심 도구입니다.',
      stats: {
        exp: '5년 경력',
        projects: '20+ 프로젝트 완료'
      },
      read_more: '전체 프로필 읽기',
      features: [
        {
          title: '클린 아키텍처',
          description: '장기적인 안정성을 위해 모듈식이고 유지보수 및 확장이 쉬운 코드를 작성합니다.'
        },
        {
          title: '모던 UI/UX',
          description: '부드러운 인터랙션과 다크 모드를 지원하는 반응형·직관적 인터페이스를 설계합니다.'
        },
        {
          title: '빠른 성능',
          description: '로딩 속도, 상태 관리, 백엔드 쿼리를 최적화하여 최상의 성능을 제공합니다.'
        },
        {
          title: '팀 협업',
          description: '디자이너 및 엔지니어와 명확하게 소통하며 빠른 출시를 이끌어냅니다.'
        }
      ]
    },
    portfolio: {
      eyebrow: '주요 작업',
      title_part1: '나의',
      title_part2: '포트폴리오',
      tabs: {
        projects: '프로젝트',
        certificates: '자격증',
        tech: '기술 스택'
      },
      progress: '진행률',
      recent_activity: '최근 활동',
      details: '상세 보기',
      verify: '자격증 검증',
      stats: {
        repos: '저장소',
        followers: '팔로워',
        following: '팔로잉',
        gists: 'Gist'
      },
      projects_tab: {
        empty: 'GitHub에 공개 저장소가 없습니다.',
        timeline: '타임라인',
        view_repo: '저장소 보기'
      },
      certificates_tab: {
        search_placeholder: '자격증 또는 발급기관 검색...',
        sort_newest: '최신순',
        sort_oldest: '오래된순',
        empty: '표시할 공개 자격증이 아직 없습니다.',
        no_match_prefix: '일치하는 자격증이 없습니다:',
        clear_search: '검색 지우기',
        pdf_doc: 'PDF 문서'
      },
      tech_tab: {
        source_note: '언어 데이터는 공개 저장소에서 직접 계산됩니다',
        empty: '언어 데이터를 찾을 수 없습니다.',
        footer_note: '비율은 모든 공개 저장소의 언어별 코드 바이트 수를 기준으로 계산됩니다.'
      }
    },
    skills: {
      title_part1: '나의',
      title_part2: '기술',
      subtitle: '스마트하고 확장 가능한 애플리케이션을 구축하기 위해 사용하는 기술과 도구들입니다.',
      learning_label: '현재 연구 및 학습 중인 기술:'
    },
    contact: {
      eyebrow: '연락처',
      title_part1: '나에게',
      title_part2: '연락하기',
      subtitle: '흥미로운 프로젝트나 아이디어가 있으신가요? 함께 논의하여 실현해 봅시다!',
      connect_title: '소통하기',
      connect_desc: '풀스택 개발자로서 새로운 프로젝트, 창의적인 기회 또는 협업에 대해 논의하는 것은 언제나 환영합니다.',
      send_btn: '메시지 보내기',
      info: {
        email: '이메일',
        whatsapp: 'WhatsApp',
        location: '위치'
      },
      form: {
        name_label: '이름',
        name_placeholder: '이름을 입력하세요',
        email_label: '이메일',
        email_placeholder: 'name@email.com',
        message_label: '메시지',
        message_placeholder: '프로젝트나 협업에 대해 이야기하거나 인사를 남겨주세요...',
        error_empty: '모든 항목을 먼저 입력해 주세요.',
        success_wa: '완료 — WhatsApp을 여는 중...',
        submitting: '처리 중...',
        wa_note: '메시지는 WhatsApp으로 연결되며 보통 빠르게 답변드립니다.',
        wa_greeting: '안녕하세요 Abidzar님, 저는'
      }
    },
    footer: {
      navigation: '내비게이션',
      follow_me: '팔로우하기',
      rights: 'ALL RIGHTS RESERVED.',
      privacy: '개인정보처리방침',
      terms: '이용약관'
    }
  },

  zh: {
    nav: {
      home: '首页',
      about: '关于我',
      portfolio: '作品集',
      contact: '联系我',
      cta: '取得联系',
      admin_tooltip: '管理员访问控制',
      admin_hub: '管理控制中心',
      select_language: '选择语言'
    },
    hero: {
      hello: '你好，我是',
      roles: ['全栈开发人员', '机器学习工程师'],
      desc: '我是一名专注于用整洁代码构建智能应用程序的 Android、Web 和机器学习开发人员。',
      projects_btn: '查看项目',
      cv_btn: '下载简历',
      scroll: '向下滚动',
      cv_updating_title: '正在更新',
      cv_updating_text: '简历文件目前正在更新中，请稍后再来查看！',
      cv_updating_btn: '知道了'
    },
    about: {
      eyebrow: '关于我',
      title_part1: '关于',
      title_part2: '自我',
      subtitle: '全栈开发人员 & JavaScript 专家',
      desc_1: '我是一名拥有5年经验的全栈开发人员，专注于构建动态且可扩展的Web应用程序。我的核心重点是JavaScript生态系统，涵盖从前端到后端的各个领域。',
      desc_2: '我对使用现代框架编写高效代码充满热情。对我而言，JavaScript不仅是一门编程语言，更是将复杂的想法转化为现实数字化解决方案的核心工具。',
      stats: {
        exp: '5年经验',
        projects: '完成20+个项目'
      },
      read_more: '阅读完整简介',
      features: [
        {
          title: '整洁架构',
          description: '编写模块化、易维护且可扩展的代码，确保系统的长期可靠性。'
        },
        {
          title: '现代 UI/UX',
          description: '打造响应式且直观的用户界面，兼具流畅交互体验与深色模式。'
        },
        {
          title: '卓越性能',
          description: '优化加载速度、状态管理及后端查询，实现极致运行表现。'
        },
        {
          title: '团队协作',
          description: '与设计师、工程师及利益相关者高效沟通，推动项目快速上线。'
        }
      ]
    },
    portfolio: {
      eyebrow: '精选作品',
      title_part1: '我的',
      title_part2: '作品集',
      tabs: {
        projects: '项目',
        certificates: '证书',
        tech: '技术栈'
      },
      progress: '进度',
      recent_activity: '最新动态',
      details: '详情',
      verify: '验证证书',
      stats: {
        repos: '代码仓库',
        followers: '关注者',
        following: '正在关注',
        gists: '代码片段'
      },
      projects_tab: {
        empty: 'GitHub 上暂无公开仓库。',
        timeline: '时间线',
        view_repo: '查看仓库'
      },
      certificates_tab: {
        search_placeholder: '搜索证书或颁发机构...',
        sort_newest: '最新优先',
        sort_oldest: '最早优先',
        empty: '暂无公开展示的证书。',
        no_match_prefix: '没有找到匹配的证书：',
        clear_search: '清除搜索',
        pdf_doc: 'PDF 文档'
      },
      tech_tab: {
        source_note: '语言数据直接统计自公开代码仓库',
        empty: '未找到语言数据。',
        footer_note: '百分比根据所有公开仓库中各语言的代码字节数计算得出。'
      }
    },
    skills: {
      title_part1: '我的',
      title_part2: '技能',
      subtitle: '我用于构建智能和可扩展应用程序的技术和工具。',
      learning_label: '当前正在研究和学习的新技术:'
    },
    contact: {
      eyebrow: '联系',
      title_part1: '联系',
      title_part2: '我',
      subtitle: '有一个有趣的项目或想法吗？让我们一起讨论并将其付诸实现！',
      connect_title: '保持联系',
      connect_desc: '作为一名全栈开发人员，我始终乐意探讨新项目、创意机会或团队合作。',
      send_btn: '发送消息',
      info: {
        email: '邮箱',
        whatsapp: 'WhatsApp',
        location: '地点'
      },
      form: {
        name_label: '姓名',
        name_placeholder: '你的名字',
        email_label: '邮箱',
        email_placeholder: 'name@email.com',
        message_label: '留言',
        message_placeholder: '聊聊你的项目、合作意向，或打个招呼...',
        error_empty: '请先填写所有必填项。',
        success_wa: '成功 — 正在打开 WhatsApp...',
        submitting: '处理中...',
        wa_note: '消息将跳转至 WhatsApp 发送 — 通常会很快回复。',
        wa_greeting: '你好 Abidzar，我是'
      }
    },
    footer: {
      navigation: '导航',
      follow_me: '关注我',
      rights: '保留所有权利。',
      privacy: '隐私政策',
      terms: '使用条款'
    }
  }
};

const savedLocale = (typeof localStorage !== 'undefined' ? localStorage.getItem('user_lang') : 'en')?.toLowerCase() || 'en';
const initialLocale = Object.prototype.hasOwnProperty.call(messages, savedLocale) ? savedLocale : 'en';

applyDirection(initialLocale);

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages
});

export default i18n;
