// ====== بيانات التطبيق ======
const APP_DATA = {
    // أسئلة هولاند (30 سؤال)
    hollandQuestions: [
        { id: 1, text: "أستمتع بإصلاح الأجهزة أو الأدوات بنفسي في المنزل.", code: "واقعي", type: "holland" },
        { id: 2, text: "أحب تنفيذ الأعمال التي تتطلب جهداً عمليًا مثل التركيب أو البناء.", code: "واقعي", type: "holland" },
        { id: 3, text: "أفضل العمل في أماكن مفتوحة أو ورش عمل أكثر من المكاتب.", code: "واقعي", type: "holland" },
        { id: 4, text: "أشعر بالإنجاز عندما أرى نتيجة عملي المادي أمامي.", code: "واقعي", type: "holland" },
        { id: 5, text: "أفضّل التعامل مع الأدوات والآلات على التعامل مع الأوراق والمستندات.", code: "واقعي", type: "holland" },
        { id: 6, text: "أستمتع بالبحث عن أسباب الظواهر وتحليلها منطقيًا.", code: "بحثي", type: "holland" },
        { id: 7, text: "أحب قراءة المقالات أو المجلات العلمية.", code: "بحثي", type: "holland" },
        { id: 8, text: "أجد متعة في إجراء التجارب أو الدراسات الصغيرة لاكتشاف النتائج.", code: "بحثي", type: "holland" },
        { id: 9, text: "أفضل حل المشكلات الفكرية أو العلمية على المشكلات الاجتماعية.", code: "بحثي", type: "holland" },
        { id: 10, text: "أشعر بالرضا عندما أتوصل إلى تفسير أو اكتشاف جديد.", code: "بحثي", type: "holland" },
        { id: 11, text: "أعبّر عن نفسي بالرسم أو الكتابة أو التصميم أو التصوير.", code: "فني", type: "holland" },
        { id: 12, text: "أحب الأعمال التي تتيح لي حرية الإبداع دون قيود رسمية.", code: "فني", type: "holland" },
        { id: 13, text: "أستمتع بابتكار أفكار أو أشكال جديدة في عملي أو دراستي.", code: "فني", type: "holland" },
        { id: 14, text: "أنجذب إلى الجماليات في الصور والألوان والأصوات والتعبير الفني.", code: "فني", type: "holland" },
        { id: 15, text: "أفضل بيئة العمل المرنة التي تشجّع الخيال أكثر من الالتزام بالتعليمات.", code: "فني", type: "holland" },
        { id: 16, text: "أشعر بالراحة عند مساعدة الآخرين أو دعمهم نفسيًا أو اجتماعيًا.", code: "اجتماعي", type: "holland" },
        { id: 17, text: "أستمتع بالتدريس أو الشرح أو التدريب أو الإرشاد للآخرين.", code: "اجتماعي", type: "holland" },
        { id: 18, text: "أجد سعادتي في المشاركة في الأنشطة التطوعية أو الإنسانية.", code: "اجتماعي", type: "holland" },
        { id: 19, text: "أفضل العمل ضمن فريق يحقق هدفًا مشتركًا يخدم الناس.", code: "اجتماعي", type: "holland" },
        { id: 20, text: "يسعدني أن أكون سببًا في تحسن حياة شخص آخر.", code: "اجتماعي", type: "holland" },
        { id: 21, text: "أستمتع بإقناع الآخرين بأفكاري أو عرضها بطريقة مؤثرة.", code: "مقدام", type: "holland" },
        { id: 22, text: "أحبّ تنظيم المشاريع أو قيادة الفرق لتحقيق الأهداف.", code: "مقدام", type: "holland" },
        { id: 23, text: "أشعر بالتحفيز في بيئات المنافسة والتحدي.", code: "مقدام", type: "holland" },
        { id: 24, text: "أفضّل اتخاذ القرار أكثر من تنفيذ التعليمات.", code: "مقدام", type: "holland" },
        { id: 25, text: "أرى نفسي ناجحًا في الأعمال التجارية أو التسويقية أو الإدارية.", code: "مقدام", type: "holland" },
        { id: 26, text: "أستمتع بترتيب الملفات وتنظيم البيانات بدقة.", code: "تقليدي", type: "holland" },
        { id: 27, text: "أفضل تنفيذ التعليمات بوضوح على العمل غير المنظم.", code: "تقليدي", type: "holland" },
        { id: 28, text: "أجد متعة في مراجعة الحسابات أو الجداول أو التقارير.", code: "تقليدي", type: "holland" },
        { id: 29, text: "أحب الالتزام بالقوانين والإجراءات الرسمية في العمل.", code: "تقليدي", type: "holland" },
        { id: 30, text: "أشعر بالراحة في بيئة عمل منظمة ومستقرة وواضحة.", code: "تقليدي", type: "holland" }
    ],

    // أسئلة المواهب (21 سؤال)
    talentQuestions: [
        { id: 31, text: "أستمتع بحل الألغاز والمسائل التي تحتاج إلى تفكير وتحليل.", code: "ذهنية", type: "talent" },
        { id: 32, text: "عندما أرى شيئًا جديدًا، أسأل نفسي كيف يعمل ولماذا صُنع بهذه الطريقة.", code: "ذهنية", type: "talent" },
        { id: 33, text: "أحب مشاهدة البرامج العلمية أو قراءة القصص عن الاكتشافات والاختراعات.", code: "ذهنية", type: "talent" },
        { id: 34, text: "أعبّر عن أفكاري بالكلمات بسهولة سواء في الحديث أو الكتابة.", code: "لغوية", type: "talent" },
        { id: 35, text: "ألاحظ الأخطاء اللغوية في حديث الآخرين حتى دون قصد.", code: "لغوية", type: "talent" },
        { id: 36, text: "أستمتع بقراءة الكتب والمقالات أكثر من مشاهدة الفيديوهات.", code: "لغوية", type: "talent" },
        { id: 37, text: "أتخيل الأشياء في ذهني بوضوح وكأنني أراها أمامي.", code: "بصرية", type: "talent" },
        { id: 38, text: "أستمتع بالرسم، التصميم، أو ترتيب الأشياء بشكل جميل ومتناسق.", code: "بصرية", type: "talent" },
        { id: 39, text: "أتعلم بسرعة عندما أرى الصور أو الرسوم التوضيحية.", code: "بصرية", type: "talent" },
        { id: 40, text: "أُتقن المهام التي تتطلب استخدام اليدين أو الحركة الدقيقة.", code: "حركية", type: "talent" },
        { id: 41, text: "أعبّر عن مشاعري أحيانًا من خلال حركاتي أو وجهي دون كلام.", code: "حركية", type: "talent" },
        { id: 42, text: "أتعلم بسرعة عندما أمارس الشيء بيدي لا بمجرد قراءته.", code: "حركية", type: "talent" },
        { id: 43, text: "أستطيع فهم مشاعر الآخرين بسهولة والتعامل معها بلطف.", code: "اجتماعية", type: "talent" },
        { id: 44, text: "أستمتع بالعمل مع الآخرين أكثر من العمل وحدي.", code: "اجتماعية", type: "talent" },
        { id: 45, text: "أساعد زملائي عندما يواجهون صعوبات أو مشكلات.", code: "اجتماعية", type: "talent" },
        { id: 46, text: "أحب مراقبة الحيوانات أو النباتات والتفكير في سلوكها.", code: "طبيعية", type: "talent" },
        { id: 47, text: "أستمتع بالتواجد في الطبيعة والاهتمام بالبيئة من حولي.", code: "طبيعية", type: "talent" },
        { id: 48, text: "أتعرف بسهولة على أنواع الحيوانات أو النباتات المختلفة.", code: "طبيعية", type: "talent" },
        { id: 49, text: "أميز الإيقاع أو اللحن الصحيح عندما أسمع أغنية أو نشيدًا.", code: "موسيقية", type: "talent" },
        { id: 50, text: "أستمتع بسماع الأصوات الطبيعية مثل المطر أو زقزقة العصافير.", code: "موسيقية", type: "talent" },
        { id: 51, text: "أجد نفسي أحيانًا أنقر بإيقاع معين أو أُدندن لحنًا خاصًا بي.", code: "موسيقية", type: "talent" }
    ],

    // بيانات الشخصيات
    interests: {
        'واقعي': { title: 'الواقعي (Realistic)', code: 'R' },
        'بحثي': { title: 'الباحث (Investigative)', code: 'I' },
        'فني': { title: 'الفنان (Artistic)', code: 'A' },
        'اجتماعي': { title: 'الاجتماعي (Social)', code: 'S' },
        'مقدام': { title: 'المُقدام (Enterprising)', code: 'E' },
        'تقليدي': { title: 'التقليدي (Conventional)', code: 'C' }
    },

    talents: {
        'ذهنية': { title: 'الموهبة الذهنية' },
        'لغوية': { title: 'الموهبة اللغوية' },
        'بصرية': { title: 'الموهبة البصرية المكانية' },
        'حركية': { title: 'الموهبة الجسدية الحركية' },
        'اجتماعية': { title: 'الموهبة الاجتماعية' },
        'طبيعية': { title: 'الموهبة الطبيعية' },
        'موسيقية': { title: 'الموهبة الموسيقية' }
    },

    // التخصصات الجامعية المقترحة
    majorCombinations: {
        'IR': ['هندسة مدنية', 'هندسة ميكانيكية', 'هندسة كهربائية', 'هندسة البترول', 'هندسة كيميائية', 'هندسة مساحة', 'هندسة الاتصالات', 'هندسة الميكاترونيكس', 'هندسة نووية', 'هندسة أجهزة طبية', 'هندسة طيران وفضاء', 'الهندسة الإلكترونية', 'الهندسة المعمارية', 'هندسة بيئية', 'هندسة زراعية', 'هندسة الحاسب الآلي', 'الكيمياء', 'الكيمياء الحيوية', 'علم الأحياء', 'طب الأسنان', 'الطب البشري', 'علوم المختبرات الطبية', 'علم الأحياء الدقيقة', 'الفيزياء الطبية', 'علم الأرض', 'فيزياء الأرض', 'علوم البحار', 'علم النبات', 'علم الحيوان', 'انتاج حيواني', 'انتاج نبات', 'الجغرافيا', 'علوم البيئة', 'الطب البيطري'],
        'S': ['الطب البشري', 'صحة الأسنان', 'التمريض', 'العلاج التنفسي', 'الطوارئ والإسعاف', 'العلاج الوظيفي', 'التغذية السريرية', 'العلاج الطبيعي', 'الشريعة', 'أصول الدين', 'علم الاجتماع', 'خدمة اجتماعية', 'المكتبات والمعلومات', 'تخصصات كلية التربية', 'علم النفس', 'إدارة الموارد البشرية', 'تعليم طفولة مبكرة', 'علل النطق والسمع', 'تربية خاصة', 'العلوم الأمنية', 'اللغة العربية', 'اللغة الإنجليزية', 'اللغات الأجنبية الأخرى', 'دبلوم الإدارة الصحية', 'دبلوم القبالة', 'دبلوم طب الطوارئ', 'دبلوم إدارة علاقات النزلاء', 'دبلوم الفندقة', 'دبلوم اللغة الإنجليزية', 'دبلوم خدمة المشتركين أو العملاء'],
        'E': ['إدارة الأعمال', 'الإدارة الرياضية والترويحية', 'إدارة الموارد البشرية', 'علاقات عامة', 'التسويق', 'العلوم المالية', 'اقتصاد', 'إذاعة وتلفزيون', 'الصحافة', 'الملاحة البحرية', 'القانون', 'نظم معلومات إدارية', 'تقنية المعلومات', 'علم الاجتماع', 'شريعة', 'القانون', 'علوم أمنية وعسكرية', 'علوم سياسية', 'الفندقة والسياحة', 'دبلوم المبيعات', 'دبلوم التسويق', 'دبلوم التأمين', 'دبلوم اللغة الإنجليزية'],
        'A': ['عمارة', 'ديكور (تصميم داخلي)', 'تربية فنية', 'الفنون الجميلة', 'تصميم الجرافيكس', 'الإنتاج المرئي والرقمي', 'تصميم أزياء', 'عمارة البيئة', 'الاقتصاد المنزلي (تربية)', 'التسويق', 'الاتصال التسويقي', 'العلاقات العامة', 'إذاعة وتلفزيون', 'الاعلام والصحافة', 'اللغة العربية', 'اللغة الإنجليزية', 'الترجمة', 'اللغات الأجنبية', 'دبلوم العناية بالشعر', 'دبلوم التزيين النسائي (التجميل)', 'دبلوم العناية بالبشرة والمكياج', 'دبلوم فنون التصميم', 'دبلوم تصميم الأزياء', 'دبلوم تقنية التفصيل والخياطة', 'دبلوم هندسة الصوتيات', 'دبلوم تصميم الجرافيكس', 'دبلوم تصميم مواقع', 'دبلوم في التسويق', 'دبلوم إنتاج الطعام (الطهي)'],
        'C': ['إدارة الأعمال', 'إدارة المعلومات الصحية', 'علم الوبائيات', 'الإحصاء', 'المحاسبة', 'المالية', 'مصرفية وبنوك', 'الاقتصاد', 'الأمن الصناعي والسلامة المهنية', 'الجغرافيا', 'الرياضيات', 'فيزياء الأرض (جيوفيزياء)', 'هندسة المساحة', 'علوم الحاسب الآلي', 'تقنية المعلومات', 'أمن المعلومات', 'شبكات الحاسب', 'التغذية', 'مكتبات ومعلومات', 'العلوم الأمنية', 'العلوم العسكرية', 'دبلوم إدارة أعمال', 'دبلوم إدارة مكتبية', 'دبلوم إدارة الموارد البشرية', 'دبلوم إدارة الخدمات الصحية', 'دبلوم إدارة مستودعات', 'دبلوم في إدارة أنظمة الشبكات', 'دبلوم مساعد إخراج إذاعي وتلفزيوني', 'دبلوم الإرشاد البحري', 'تقنية الجيوماتيكس', 'دبلوم نظم المعلومات الجغرافية والخرائط', 'دبلوم المساحة', 'تقنية التصنيع الغذائي', 'دبلوم تقنية سلامة الأغذية', 'تقنية حماية البيئة', 'دبلوم في الإمداد والتموين', 'دبلوم في المحاسبة والإدارة المالية', 'دبلوم التأمين', 'دبلوم نظم المعلومات', 'تقنية المعلومات والحاسب الآلي', 'دبلوم برمجة الحاسب', 'دبلوم البرمجة وقواعد بيانات', 'دبلوم شبكات الحاسب', 'دبلوم أمن المعلومات', 'دبلوم تشغيل العمليات', 'دبلوم في سلاح الإشارة', 'دبلوم السجلات الطبية', 'دبلوم فني صيدلة', 'دبلوم في السلامة والصحة المهنية', 'المراقبة الجوية']
    },

    // بيانات التحليل (سيتم ملؤها لاحقًا)
    currentStudent: null,
    currentAnswers: {},
    currentQuestionIndex: 0,
    isAssessmentStarted: false,
    allQuestions: []
};

// ====== دوال المساعدة ======
const Utils = {
    // إظهار/إخفاء العناصر
    showElement: (element) => {
        if (typeof element === 'string') element = document.getElementById(element);
        if (element) element.style.display = 'block';
    },

    hideElement: (element) => {
        if (typeof element === 'string') element = document.getElementById(element);
        if (element) element.style.display = 'none';
    },

    // التبديل بين الشاشات
    showScreen: (screenId) => {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        Utils.showElement(screenId);
        document.getElementById(screenId).classList.add('active');
    },

    // تحديث شريط التقدم
    updateProgress: (current, total, progressId, textId) => {
        const percentage = Math.round((current / total) * 100);
        const progressFill = document.getElementById(progressId);
        const progressText = document.getElementById(textId);
        
        if (progressFill) progressFill.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${percentage}%`;
    },

    // إنشاء عنصر HTML
    createElement: (tag, className, innerHTML) => {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (innerHTML) element.innerHTML = innerHTML;
        return element;
    },

    // تنسيق التاريخ
    formatDate: (date) => {
        return new Date(date).toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    // حساب النسبة المئوية
    calculatePercentage: (value, total) => {
        return total > 0 ? Math.round((value / total) * 100) : 0;
    }
};

// ====== نظام الأسئلة ======
const QuestionManager = {
    init: () => {
        APP_DATA.allQuestions = [...APP_DATA.hollandQuestions, ...APP_DATA.talentQuestions];
    },

    getCurrentQuestion: () => {
        return APP_DATA.allQuestions[APP_DATA.currentQuestionIndex];
    },

    getQuestionNumber: () => {
        return APP_DATA.currentQuestionIndex + 1;
    },

    getTotalQuestions: () => {
        return APP_DATA.allQuestions.length;
    },

    moveToNextQuestion: () => {
        if (APP_DATA.currentQuestionIndex < APP_DATA.allQuestions.length - 1) {
            APP_DATA.currentQuestionIndex++;
            return true;
        }
        return false;
    },

    moveToPreviousQuestion: () => {
        if (APP_DATA.currentQuestionIndex > 0) {
            APP_DATA.currentQuestionIndex--;
            return true;
        }
        return false;
    },

    saveAnswer: (questionId, answer) => {
        APP_DATA.currentAnswers[questionId] = answer;
    },

    getAnswer: (questionId) => {
        return APP_DATA.currentAnswers[questionId] || null;
    },

    getUnansweredQuestions: () => {
        return APP_DATA.allQuestions.filter(q => 
            !APP_DATA.currentAnswers.hasOwnProperty(q.id)
        );
    }
};

// ====== نظام التحليل ======
const AnalysisEngine = {
    calculateScores: (answers, questions) => {
        const scores = {};
        
        // تهيئة النتائج
        questions.forEach(q => {
            if (!scores[q.code]) scores[q.code] = 0;
        });

        // حساب النقاط
        Object.entries(answers).forEach(([questionId, answer]) => {
            const question = questions.find(q => q.id == questionId);
            if (question) {
                // تحويل الدرجة من 1-5 إلى 0-4 ثم طرح 2 للحصول على نطاق -2 إلى +2
                const scoreValue = answer - 3;
                scores[question.code] += scoreValue;
            }
        });

        // تحويل النتائج السالبة إلى صفر وترتيبها
        const positiveScores = {};
        Object.entries(scores).forEach(([code, score]) => {
            positiveScores[code] = Math.max(0, score);
        });

        // ترتيب النتائج تنازليًا
        return Object.entries(positiveScores).sort(([, a], [, b]) => b - a);
    },

    getPersonalityCode: (hollandScores) => {
        if (hollandScores.length < 2) return 'RI';
        
        const interest1 = APP_DATA.interests[hollandScores[0][0]];
        const interest2 = APP_DATA.interests[hollandScores[1][0]];
        const sortedCodes = [interest1.code, interest2.code].sort();
        return sortedCodes.join('');
    },

    getRecommendedMajors: (personalityCode) => {
        const majors = APP_DATA.majorCombinations[personalityCode] || [];
        // إذا لم نجد تخصصات لهذا الرمز، نجمع من الميول المنفردة
        if (majors.length === 0 && personalityCode.length >= 2) {
            const code1 = personalityCode[0];
            const code2 = personalityCode[1];
            const majors1 = APP_DATA.majorCombinations[code1] || [];
            const majors2 = APP_DATA.majorCombinations[code2] || [];
            return [...new Set([...majors1, ...majors2])];
        }
        return [...new Set(majors)];
    },

    generateReport: (studentInfo, answers) => {
        const hollandScores = AnalysisEngine.calculateScores(answers, APP_DATA.hollandQuestions);
        const talentScores = AnalysisEngine.calculateScores(answers, APP_DATA.talentQuestions);
        const personalityCode = AnalysisEngine.getPersonalityCode(hollandScores);
        const recommendedMajors = AnalysisEngine.getRecommendedMajors(personalityCode);

        return {
            studentInfo,
            hollandScores,
            talentScores,
            personalityCode,
            recommendedMajors,
            generatedAt: new Date().toISOString()
        };
    }
};

// ====== نظام التخزين ======
const StorageManager = {
    // بيانات الطلاب
    saveStudent: (studentData) => {
        return StorageManager.saveToTable('students', studentData);
    },

    getStudents: async () => {
        return await StorageManager.getFromTable('students');
    },

    getStudentById: async (id) => {
        const students = await StorageManager.getFromTable('students');
        return students.find(student => student.id === id);
    },

    // نتائج التحليل
    saveResult: (result) => {
        return StorageManager.saveToTable('career_assessments', result);
    },

    getResults: async () => {
        return await StorageManager.getFromTable('career_assessments');
    },

    // نظام Table API
    saveToTable: async (tableName, data) => {
        try {
            // إضافة الحقول المطلوبة من Table API
            const recordData = {
                ...data,
                id: data.id || Date.now().toString(),
                gs_project_id: 'career_guidance_app',
                gs_table_name: tableName,
                created_at: Date.now(),
                updated_at: Date.now(),
                deleted: false
            };

            const response = await fetch(`tables/${tableName}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(recordData)
            });

            if (!response.ok) {
                throw new Error(`فشل حفظ البيانات: ${response.statusText}`);
            }

            const savedRecord = await response.json();
            console.log(`تم حفظ البيانات بنجاح في جدول ${tableName}`);
            return savedRecord.id;
        } catch (error) {
            console.error(`خطأ في حفظ البيانات في جدول ${tableName}:`, error);
            // في حال فشل Table API، استخدم localStorage كاحتياطي
            return StorageManager.saveToLocalStorage(tableName, data);
        }
    },

    getFromTable: async (tableName, page = 1, limit = 100) => {
        try {
            const response = await fetch(`tables/${tableName}?page=${page}&limit=${limit}&sort=created_at&order=desc`);
            
            if (!response.ok) {
                throw new Error(`فشل استرجاع البيانات: ${response.statusText}`);
            }

            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error(`خطأ في استرجاع البيانات من جدول ${tableName}:`, error);
            // في حال فشل Table API، استخدم localStorage كاحتياطي
            return StorageManager.getFromLocalStorage(tableName);
        }
    },

    // نظام احتياطي باستخدام localStorage
    saveToLocalStorage: (tableName, data) => {
        const storageKey = `career_guidance_${tableName}`;
        const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
        records.push(data);
        localStorage.setItem(storageKey, JSON.stringify(records));
        return data.id;
    },

    getFromLocalStorage: (tableName) => {
        const storageKey = `career_guidance_${tableName}`;
        return JSON.parse(localStorage.getItem(storageKey) || '[]');
    },

    // الإحصائيات
    updateStats: async () => {
        const students = await StorageManager.getStudents();
        const results = await StorageManager.getResults();
        
        const stats = {
            totalStudents: students.length,
            totalResults: results.length,
            completionRate: students.length > 0 ? Math.round((results.length / students.length) * 100) : 0
        };

        // تحديث واجهة المستخدم
        Utils.updateStatsDisplay(stats);
        return stats;
    },

    // تصدير البيانات
    exportToExcel: async () => {
        const results = await StorageManager.getResults();

        if (typeof XLSX !== 'undefined') {
            const data = results.map(result => ({
                'الاسم': result.studentInfo.name,
                'الصف': result.studentInfo.class || 'غير محدد',
                'الرمز المهني': result.personalityCode,
                'الميول الرئيسية': result.hollandScores.slice(0, 2).map(s => APP_DATA.interests[s[0]].title).join(' و'),
                'الميول الثانوية': result.hollandScores.slice(2).map(s => APP_DATA.interests[s[0]].title).join(', '),
                'المواهب الرئيسية': result.talentScores.slice(0, 2).map(s => APP_DATA.talents[s[0]].title).join(' و'),
                'عدد التخصصات المقترحة': result.recommendedMajors.length,
                'تاريخ التحليل': new Date(result.generatedAt).toLocaleDateString('ar-SA'),
                'الوقت': new Date(result.generatedAt).toLocaleTimeString('ar-SA')
            }));

            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'نتائج التحليل المهني');
            XLSX.writeFile(wb, `تحليل_الميول_المهنية_${new Date().toLocaleDateString('ar-SA')}.xlsx`);
        } else {
            // طريقة بديلة بدون مكتبة XLSX
            const csvContent = StorageManager.convertToCSV(results);
            const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `تحليل_الميول_المهنية_${new Date().toLocaleDateString('ar-SA')}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    },

    convertToCSV: (results) => {
        const headers = ['الاسم', 'الصف', 'الرمز المهني', 'الميول الرئيسية', 'الميول الثانوية', 'المواهب الرئيسية', 'عدد التخصصات', 'التاريخ', 'الوقت'];
        const rows = results.map(result => [
            `"${result.studentInfo.name}"`,
            `"${result.studentInfo.class || 'غير محدد'}"`,
            `"${result.personalityCode}"`,
            `"${result.hollandScores.slice(0, 2).map(s => APP_DATA.interests[s[0]].title).join(' و')}"`,
            `"${result.hollandScores.slice(2).map(s => APP_DATA.interests[s[0]].title).join(', ')}"`,
            `"${result.talentScores.slice(0, 2).map(s => APP_DATA.talents[s[0]].title).join(' و')}"`,
            `"${result.recommendedMajors.length}"`,
            `"${new Date(result.generatedAt).toLocaleDateString('ar-SA')}"`,
            `"${new Date(result.generatedAt).toLocaleTimeString('ar-SA')}"`
        ].join(','));

        return [headers.join(','), ...rows].join('\n');
    }
};

// ====== واجهة المستخدم ======
const UI = {
    // تهيئة الواجهة
    init: async () => {
        QuestionManager.init();
        UI.bindEvents();
        await UI.updateStats();
        Utils.hideElement('loading-screen');
        setTimeout(() => {
            document.getElementById('loading-screen').classList.add('hidden');
        }, 500);
    },

    // ربط الأحداث
    bindEvents: () => {
        // زر البدء
        document.getElementById('start-btn').addEventListener('click', UI.handleStart);
        
        // زر الرجوع
        document.getElementById('back-btn').addEventListener('click', UI.handleBack);
        
        // الأزرار السابقة/التالية في الاختبار
        document.getElementById('prev-btn').addEventListener('click', UI.handlePrevQuestion);
        
        // أزرار التقرير
        document.getElementById('restart-btn').addEventListener('click', UI.handleRestart);
        document.getElementById('export-btn').addEventListener('click', UI.handleExport);
        document.getElementById('share-btn').addEventListener('click', UI.handleShare);
        
        // لوحة التحكم
        document.getElementById('admin-toggle-btn').addEventListener('click', () => UI.showScreen('admin-screen'));
        document.getElementById('close-admin-btn').addEventListener('click', () => UI.showScreen('start-screen'));
        document.getElementById('export-excel-btn').addEventListener('click', StorageManager.exportToExcel);
        
        // النافذة المنبثقة
        document.getElementById('modal-close').addEventListener('click', UI.closeModal);
        document.getElementById('modal-overlay').addEventListener('click', (e) => {
            if (e.target.id === 'modal-overlay') UI.closeModal();
        });

        // التحقق من صحة الإدخالات
        document.getElementById('student-name').addEventListener('input', UI.validateStartForm);
    },

    // التحقق من صحة نموذج البدء
    validateStartForm: () => {
        const name = document.getElementById('student-name').value.trim();
        const startBtn = document.getElementById('start-btn');
        startBtn.disabled = !name;
    },

    // معالجة بدء الاختبار
    handleStart: async () => {
        const name = document.getElementById('student-name').value.trim();
        const studentClass = document.getElementById('student-class').value.trim();

        if (!name) {
            UI.showMessage('يرجى إدخال اسمك الكامل', 'error');
            return;
        }

        APP_DATA.currentStudent = {
            id: Date.now().toString(),
            name,
            class: studentClass,
            startedAt: new Date().toISOString()
        };

        // حفظ بيانات الطالب
        await StorageManager.saveStudent(APP_DATA.currentStudent);
        
        // إعادة تعيين الاختبار
        APP_DATA.currentQuestionIndex = 0;
        APP_DATA.currentAnswers = {};
        APP_DATA.isAssessmentStarted = true;

        // عرض شاشة الاختبار
        UI.showScreen('assessment-screen');
        UI.renderQuestion();
        UI.updateProgressBar();
    },

    // معالجة الرجوع
    handleBack: () => {
        if (APP_DATA.currentQuestionIndex > 0) {
            QuestionManager.moveToPreviousQuestion();
            UI.renderQuestion();
            UI.updateProgressBar();
        } else {
            UI.showScreen('start-screen');
        }
    },

    // معالجة السؤال السابق
    handlePrevQuestion: () => {
        if (QuestionManager.moveToPreviousQuestion()) {
            UI.renderQuestion();
            UI.updateProgressBar();
        } else {
            UI.handleBack();
        }
    },

    // عرض السؤال الحالي
    renderQuestion: () => {
        const question = QuestionManager.getCurrentQuestion();
        if (!question) return;

        const questionNumber = QuestionManager.getQuestionNumber();
        const totalQuestions = QuestionManager.getTotalQuestions();

        // تحديث عنوان السؤال
        document.getElementById('question-text').textContent = question.text;
        document.getElementById('question-counter').textContent = `السؤال ${questionNumber} من ${totalQuestions}`;

        // تحديث عنوان ووصف الاختبار
        if (questionNumber <= 30) {
            document.getElementById('assessment-title').textContent = questionNumber <= 25 ? 
                'الخطوة 1/2: استبيان الميول المهنية' : 
                'الخطوة 2/2: استبيان المواهب';
            document.getElementById('assessment-description').textContent = questionNumber <= 25 ?
                'لكل نشاط، حدد مدى استمتاعك به. كن صريحًا مع نفسك.' :
                'لكل عبارة، حدّد مدى استمتاعك بها أو توافقك معها.';
        }

        // عرض خيارات الإجابة
        UI.renderAnswerOptions(question);

        // تحديث حالة زر السابق
        document.getElementById('prev-btn').disabled = questionNumber === 1;
    },

    // عرض خيارات الإجابة
    renderAnswerOptions: (question) => {
        const answersGrid = document.getElementById('answers-grid');
        const currentAnswer = QuestionManager.getAnswer(question.id);

        const answerOptions = [
            { value: 5, label: 'أتفق بشدة', icon: 'fas fa-heart' },
            { value: 4, label: 'أتفق', icon: 'fas fa-thumbs-up' },
            { value: 3, label: 'محايد', icon: 'fas fa-minus' },
            { value: 2, label: 'لا أتفق', icon: 'fas fa-thumbs-down' },
            { value: 1, label: 'لا أتفق بشدة', icon: 'fas fa-times-circle' }
        ];

        answersGrid.innerHTML = '';

        answerOptions.forEach(option => {
            const answerElement = Utils.createElement('div', 'answer-option');
            if (currentAnswer === option.value) {
                answerElement.classList.add('selected');
            }

            answerElement.innerHTML = `
                <div class="answer-content">
                    <span class="answer-text">${option.label}</span>
                    <i class="answer-icon ${option.icon}"></i>
                </div>
            `;

            answerElement.addEventListener('click', () => {
                QuestionManager.saveAnswer(question.id, option.value);
                UI.selectAnswer(answerElement, answersGrid);
                
                // الانتقال للسؤال التالي بعد تأخير قصير
                setTimeout(() => {
                    if (QuestionManager.moveToNextQuestion()) {
                        UI.renderQuestion();
                        UI.updateProgressBar();
                    } else {
                        // نهاية الاختبار
                        UI.finishAssessment();
                    }
                }, 300);
            });

            answersGrid.appendChild(answerElement);
        });
    },

    // تحديد إجابة
    selectAnswer: (selectedElement, container) => {
        container.querySelectorAll('.answer-option').forEach(option => {
            option.classList.remove('selected');
        });
        selectedElement.classList.add('selected');
    },

    // تحديث شريط التقدم
    updateProgressBar: () => {
        const current = APP_DATA.currentQuestionIndex + 1;
        const total = QuestionManager.getTotalQuestions();
        Utils.updateProgress(current, total, 'assessment-progress-fill', 'assessment-progress-text');
    },

    // إنهاء الاختبار
    finishAssessment: async () => {
        const result = AnalysisEngine.generateReport(
            APP_DATA.currentStudent,
            APP_DATA.currentAnswers
        );

        // حفظ النتيجة
        await StorageManager.saveResult(result);
        
        // عرض التقرير
        UI.renderReport(result);
        UI.showScreen('report-screen');
        
        // تحديث الإحصائيات
        await StorageManager.updateStats();
    },

    // عرض التقرير
    renderReport: (reportData) => {
        const content = document.getElementById('report-content');
        
        // حساب النسب المئوية
        const totalHollandScore = reportData.hollandScores.reduce((sum, [, score]) => sum + score, 0);
        const personalityCode = reportData.personalityCode;
        const hollandScores = reportData.hollandScores;
        const talentScores = reportData.talentScores;

        // تحديث معلومات الطالب في التقرير
        document.getElementById('report-student-name').textContent = reportData.studentInfo.name;
        document.getElementById('report-student-class').textContent = reportData.studentInfo.class || 'غير محدد';

        content.innerHTML = `
            <div class="report-section">
                <h3>شخصيتك المهنية (نموذج هولاند)</h3>
                <div class="personality-code">
                    <div class="code-display">${personalityCode}</div>
                    <p>رمزك المهني الفريد</p>
                </div>
                <div class="personality-description">
                    <p><strong>ميولك الرئيسية:</strong> ${APP_DATA.interests[hollandScores[0][0]].title} و${APP_DATA.interests[hollandScores[1][0]].title}</p>
                    <p>هذا يعني أنك تميل إلى ${APP_DATA.interests[hollandScores[0][0]].title.toLowerCase()} و${APP_DATA.interests[hollandScores[1][0]].title.toLowerCase()} في بيئة العمل.</p>
                </div>
                <div class="skills-grid">
                    ${hollandScores.slice(0, 3).map(([code, score]) => {
                        const percentage = Utils.calculatePercentage(score, totalHollandScore);
                        return `
                            <div class="skill-card">
                                <div class="skill-icon">${APP_DATA.interests[code].code}</div>
                                <div class="skill-name">${APP_DATA.interests[code].title}</div>
                                <div class="progress-bar" style="margin: 0.5rem 0;">
                                    <div class="progress-fill" style="width: ${percentage}%"></div>
                                </div>
                                <small>${percentage}%</small>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="report-section">
                <h3>أبرز مواهبك</h3>
                <div class="skills-grid">
                    ${talentScores.slice(0, 3).map(([code, score]) => `
                        <div class="skill-card">
                            <div class="skill-icon">🌟</div>
                            <div class="skill-name">${APP_DATA.talents[code].title}</div>
                            <small>الدرجة: ${score}</small>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="report-section">
                <h3>التخصصات الجامعية المقترحة لك</h3>
                <p>بناءً على تحليل شخصيتك، إليك أبرز التخصصات التي تتناسب مع ميولك:</p>
                <div class="majors-grid">
                    ${reportData.recommendedMajors.slice(0, 12).map((major, index) => `
                        <div class="major-card">
                            <div class="major-header">
                                <div class="major-name">${major}</div>
                            </div>
                            <div class="major-actions">
                                <button class="btn btn-small btn-accent" onclick="UI.showMajorDetails('${major.replace(/'/g, "\\'")}')">
                                    <i class="fas fa-info-circle"></i> تفاصيل
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${reportData.recommendedMajors.length > 12 ? `
                    <div style="text-align: center; margin-top: 1rem;">
                        <small>والمزيد من التخصصات (${reportData.recommendedMajors.length - 12} تخصصات إضافية)</small>
                    </div>
                ` : ''}
            </div>

            <div class="report-section">
                <h3>نصائح مهمة</h3>
                <ul style="text-align: right; line-height: 1.8;">
                    <li>هذا التحليل هو نقطة بداية لمساعدتك في اختيار مسارك المهني</li>
                    <li>استشر مرشدك الأكاديمي أو المهني لمزيد من التوجيه</li>
                    <li>تذكر أن اختيار التخصص يعتمد أيضًا على قدراتك الأكاديمية والفرص المتاحة</li>
                    <li>كن منفتحًا على استكشاف مجالات جديدة قد تناسبك</li>
                </ul>
            </div>
        `;

        // عرض زر المشاركة إذا كان مدعومًا
        if (navigator.share) {
            Utils.showElement('share-btn');
        }
    },

    // عرض تفاصيل التخصص
    showMajorDetails: (major) => {
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        
        modalTitle.textContent = `نبذة عن تخصص ${major}`;
        modalBody.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-graduation-cap" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                <h4>تخصص ${major}</h4>
                <p>هذا التخصص يناسب ميولك المهنية ويمكنك من تطوير مهاراتك.</p>
                <div style="background: var(--gray-100); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <strong>نصيحة:</strong> استشر مرشدك الأكاديمي لمزيد من المعلومات حول هذا التخصص.
                </div>
            </div>
        `;
        
        UI.showModal();
    },

    // معالجة إعادة الاختبار
    handleRestart: () => {
        APP_DATA.currentStudent = null;
        APP_DATA.currentAnswers = {};
        APP_DATA.currentQuestionIndex = 0;
        APP_DATA.isAssessmentStarted = false;
        
        // إعادة تعيين النماذج
        document.getElementById('student-name').value = '';
        document.getElementById('student-class').value = '';
        document.getElementById('start-btn').disabled = true;
        
        UI.showScreen('start-screen');
    },

    // معالجة التصدير
    handleExport: () => {
        window.print();
    },

    // معالجة المشاركة
    handleShare: () => {
        if (navigator.share) {
            navigator.share({
                title: 'تقريري المهني من مرشدك المهني',
                text: `اكتشف ${APP_DATA.currentStudent.name} تقريره المهني! اكتشف تقريرك أنت أيضاً.`,
                url: window.location.href
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // نسخ الرابط إلى الحافظة
            navigator.clipboard.writeText(window.location.href).then(() => {
                UI.showMessage('تم نسخ الرابط إلى الحافظة!', 'success');
            });
        }
    },

    // عرض النافذة المنبثقة
    showModal: () => {
        Utils.showElement('modal-overlay');
        document.body.style.overflow = 'hidden';
    },

    // إخفاء النافذة المنبثقة
    closeModal: () => {
        Utils.hideElement('modal-overlay');
        document.body.style.overflow = '';
    },

    // عرض رسالة
    showMessage: (message, type = 'info') => {
        const messageDiv = Utils.createElement('div', `message message-${type}`);
        messageDiv.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    },

    // تحديث الإحصائيات
    updateStats: async () => {
        const stats = await StorageManager.updateStats();
        
        // تحديث الإحصائيات في واجهة المستخدم
        const usersCount = document.getElementById('users-count');
        const reportsCount = document.getElementById('reports-count');
        const adminUsersCount = document.getElementById('admin-users-count');
        const adminReportsCount = document.getElementById('admin-reports-count');
        const adminCompletionRate = document.getElementById('admin-completion-rate');

        if (usersCount) usersCount.textContent = stats.totalStudents;
        if (reportsCount) reportsCount.textContent = stats.totalResults;
        if (adminUsersCount) adminUsersCount.textContent = stats.totalStudents;
        if (adminReportsCount) adminReportsCount.textContent = stats.totalResults;
        if (adminCompletionRate) adminCompletionRate.textContent = `${stats.completionRate}%`;
    },

    // تحديث عرض الإحصائيات
    updateStatsDisplay: (stats) => {
        // يتم استدعاؤها من StorageManager
        console.log('Stats updated:', stats);
    }
};

// ====== لوحة التحكم الإدارية ======
const AdminPanel = {
    // تهيئة لوحة التحكم
    init: async () => {
        await AdminPanel.renderResultsTable();
    },

    // عرض جدول النتائج
    renderResultsTable: async () => {
        const tbody = document.getElementById('results-tbody');
        const results = await StorageManager.getResults();
        const students = await StorageManager.getStudents();

        tbody.innerHTML = '';

        if (results.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem; color: var(--gray-600);">
                        <i class="fas fa-inbox" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                        لا توجد نتائج حتى الآن
                    </td>
                </tr>
            `;
            return;
        }

        // عرض أحدث النتائج أولاً
        const sortedResults = results.sort((a, b) => new Date(b.generatedAt) - new Date(a.generatedAt));

        sortedResults.forEach((result, index) => {
            const row = Utils.createElement('tr');
            row.innerHTML = `
                <td>
                    <div style="font-weight: 600;">${result.studentInfo.name}</div>
                    <small style="color: var(--gray-600);">${result.studentInfo.class || 'غير محدد'}</small>
                </td>
                <td>
                    <div style="font-weight: 600;">${result.personalityCode}</div>
                    <small style="color: var(--gray-600);">
                        ${result.hollandScores.slice(0, 2).map(s => APP_DATA.interests[s[0]].title).join(' و')}
                    </small>
                </td>
                <td>
                    <div style="font-weight: 600;">${APP_DATA.interests[result.hollandScores[0][0]].title}</div>
                    <small style="color: var(--gray-600);">${result.hollandScores[0][1]} نقطة</small>
                </td>
                <td>
                    <div style="font-weight: 600;">${APP_DATA.talents[result.talentScores[0][0]].title}</div>
                    <small style="color: var(--gray-600);">${result.talentScores[0][1]} نقطة</small>
                </td>
                <td>
                    <div style="font-weight: 600;">${result.recommendedMajors.length} تخصص</div>
                    <small style="color: var(--gray-600);">${Utils.formatDate(result.generatedAt)}</small>
                </td>
                <td>
                    <button class="btn btn-small btn-primary" onclick="AdminPanel.viewResult('${result.id}')">
                        <i class="fas fa-eye"></i> عرض
                    </button>
                </td>
            `;
            tbody.appendChild(row);
        });
    },

    // عرض نتيجة محددة
    viewResult: async (resultId) => {
        const results = await StorageManager.getResults();
        const result = results.find(r => r.id === resultId);
        if (!result) return;

        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        
        modalTitle.textContent = `تقرير ${result.studentInfo.name}`;
        modalBody.innerHTML = `
            <div style="text-align: right; line-height: 1.8;">
                <p><strong>الاسم:</strong> ${result.studentInfo.name}</p>
                <p><strong>الصف:</strong> ${result.studentInfo.class || 'غير محدد'}</p>
                <p><strong>الرمز المهني:</strong> ${result.personalityCode}</p>
                <p><strong>تاريخ التحليل:</strong> ${Utils.formatDate(result.generatedAt)}</p>
                
                <hr style="margin: 1rem 0;">
                
                <h4>الميول المهنية:</h4>
                <ol>
                    ${result.hollandScores.map(([code, score]) => `
                        <li><strong>${APP_DATA.interests[code].title}:</strong> ${score} نقطة</li>
                    `).join('')}
                </ol>
                
                <h4>المواهب:</h4>
                <ol>
                    ${result.talentScores.map(([code, score]) => `
                        <li><strong>${APP_DATA.talents[code].title}:</strong> ${score} نقطة</li>
                    `).join('')}
                </ol>
                
                <h4>التخصصات المقترحة:</h4>
                <ul>
                    ${result.recommendedMajors.slice(0, 5).map(major => `
                        <li>${major}</li>
                    `).join('')}
                    ${result.recommendedMajors.length > 5 ? `<li><em>والمزيد...</em></li>` : ''}
                </ul>
            </div>
        `;
        
        UI.showModal();
    }
};

// ====== تهيئة التطبيق ======
document.addEventListener('DOMContentLoaded', async () => {
    await UI.init();
    await AdminPanel.init();
});

// ====== التعامل مع الأخطاء ======
window.addEventListener('error', (event) => {
    console.error('خطأ في التطبيق:', event.error);
    UI.showMessage('حدث خطأ في التطبيق. يرجى تحديث الصفحة والمحاولة مرة أخرى.', 'error');
});

// ====== دعم التحميل غير المتزامن للمكتبات ======
if (typeof XLSX === 'undefined') {
    console.warn('مكتبة XLSX غير متوفرة. سيتم استخدام CSV بدلاً من Excel.');
}