"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const courses = [
    {
        "level": "A1",
        "code": "ENG-A1-01",
        "title": "Everyday English Basics",
        "slug": "everyday-english-basics",
        "description": "Build a strong foundation in greetings, introductions, routines, family, and simple everyday communication.",
        "topic": "everyday English",
        "words": [
            [
                "greet",
                "/ɡriːt/",
                "chào hỏi"
            ],
            [
                "introduce",
                "/ˌɪntrəˈdjuːs/",
                "giới thiệu"
            ],
            [
                "name",
                "/neɪm/",
                "tên"
            ],
            [
                "country",
                "/ˈkʌntri/",
                "đất nước"
            ],
            [
                "student",
                "/ˈstjuːdənt/",
                "sinh viên"
            ],
            [
                "friend",
                "/frend/",
                "bạn"
            ],
            [
                "morning",
                "/ˈmɔːnɪŋ/",
                "buổi sáng"
            ],
            [
                "evening",
                "/ˈiːvnɪŋ/",
                "buổi tối"
            ],
            [
                "family",
                "/ˈfæməli/",
                "gia đình"
            ],
            [
                "hobby",
                "/ˈhɒbi/",
                "sở thích"
            ]
        ],
        "grammar": [
            "Verb to be",
            "Present simple",
            "Possessive adjectives"
        ]
    },
    {
        "level": "A1",
        "code": "ENG-A1-02",
        "title": "English for Campus Life",
        "slug": "english-for-campus-life",
        "description": "Learn practical English for classrooms, schedules, subjects, assignments, exams, and university life.",
        "topic": "campus life",
        "words": [
            [
                "classroom",
                "/ˈklɑːsruːm/",
                "phòng học"
            ],
            [
                "lecture",
                "/ˈlektʃə/",
                "bài giảng"
            ],
            [
                "schedule",
                "/ˈʃedjuːl/",
                "thời khóa biểu"
            ],
            [
                "library",
                "/ˈlaɪbrəri/",
                "thư viện"
            ],
            [
                "assignment",
                "/əˈsaɪnmənt/",
                "bài tập"
            ],
            [
                "exam",
                "/ɪɡˈzæm/",
                "kỳ thi"
            ],
            [
                "notebook",
                "/ˈnəʊtbʊk/",
                "vở ghi chép"
            ],
            [
                "professor",
                "/prəˈfesə/",
                "giảng viên"
            ],
            [
                "subject",
                "/ˈsʌbdʒɪkt/",
                "môn học"
            ],
            [
                "study",
                "/ˈstʌdi/",
                "học"
            ]
        ],
        "grammar": [
            "There is / There are",
            "Prepositions of time",
            "Can / Cannot"
        ]
    },
    {
        "level": "A1",
        "code": "ENG-A1-03",
        "title": "Food and Drinks",
        "slug": "food-and-drinks",
        "description": "Practice essential English for meals, ordering food, describing tastes, and expressing food preferences.",
        "topic": "food and drinks",
        "words": [
            [
                "breakfast",
                "/ˈbrekfəst/",
                "bữa sáng"
            ],
            [
                "lunch",
                "/lʌntʃ/",
                "bữa trưa"
            ],
            [
                "dinner",
                "/ˈdɪnə/",
                "bữa tối"
            ],
            [
                "menu",
                "/ˈmenjuː/",
                "thực đơn"
            ],
            [
                "order",
                "/ˈɔːdə/",
                "gọi món"
            ],
            [
                "rice",
                "/raɪs/",
                "cơm, gạo"
            ],
            [
                "vegetable",
                "/ˈvedʒtəbl/",
                "rau củ"
            ],
            [
                "delicious",
                "/dɪˈlɪʃəs/",
                "ngon"
            ],
            [
                "hungry",
                "/ˈhʌŋɡri/",
                "đói"
            ],
            [
                "thirsty",
                "/ˈθɜːsti/",
                "khát"
            ]
        ],
        "grammar": [
            "Countable and uncountable nouns",
            "Some / Any",
            "Would like"
        ]
    },
    {
        "level": "A2",
        "code": "ENG-A2-01",
        "title": "Travel and Transportation",
        "slug": "travel-and-transportation",
        "description": "Develop practical English for planning trips, transportation, directions, reservations, and hotels.",
        "topic": "travel and transportation",
        "words": [
            [
                "ticket",
                "/ˈtɪkɪt/",
                "vé"
            ],
            [
                "station",
                "/ˈsteɪʃən/",
                "nhà ga"
            ],
            [
                "airport",
                "/ˈeəpɔːt/",
                "sân bay"
            ],
            [
                "journey",
                "/ˈdʒɜːni/",
                "chuyến đi"
            ],
            [
                "luggage",
                "/ˈlʌɡɪdʒ/",
                "hành lý"
            ],
            [
                "hotel",
                "/həʊˈtel/",
                "khách sạn"
            ],
            [
                "reservation",
                "/ˌrezəˈveɪʃən/",
                "đặt chỗ"
            ],
            [
                "direction",
                "/dəˈrekʃən/",
                "phương hướng"
            ],
            [
                "departure",
                "/dɪˈpɑːtʃə/",
                "sự khởi hành"
            ],
            [
                "arrive",
                "/əˈraɪv/",
                "đến"
            ]
        ],
        "grammar": [
            "Past simple",
            "Be going to",
            "Comparatives"
        ]
    },
    {
        "level": "A2",
        "code": "ENG-A2-02",
        "title": "Shopping and Services",
        "slug": "shopping-and-services",
        "description": "Learn useful English for products, prices, sizes, payments, discounts, exchanges, and customer service.",
        "topic": "shopping and services",
        "words": [
            [
                "price",
                "/praɪs/",
                "giá"
            ],
            [
                "discount",
                "/ˈdɪskaʊnt/",
                "giảm giá"
            ],
            [
                "size",
                "/saɪz/",
                "kích cỡ"
            ],
            [
                "customer",
                "/ˈkʌstəmə/",
                "khách hàng"
            ],
            [
                "receipt",
                "/rɪˈsiːt/",
                "hóa đơn"
            ],
            [
                "cash",
                "/kæʃ/",
                "tiền mặt"
            ],
            [
                "card",
                "/kɑːd/",
                "thẻ"
            ],
            [
                "cheap",
                "/tʃiːp/",
                "rẻ"
            ],
            [
                "expensive",
                "/ɪkˈspensɪv/",
                "đắt"
            ],
            [
                "exchange",
                "/ɪksˈtʃeɪndʒ/",
                "đổi hàng"
            ]
        ],
        "grammar": [
            "Comparatives and superlatives",
            "Too / Enough",
            "First conditional"
        ]
    },
    {
        "level": "A2",
        "code": "ENG-A2-03",
        "title": "Health and Healthy Living",
        "slug": "health-and-healthy-living",
        "description": "Practice English for symptoms, medical visits, exercise, sleep, stress, and healthy habits.",
        "topic": "health and healthy living",
        "words": [
            [
                "symptom",
                "/ˈsɪmptəm/",
                "triệu chứng"
            ],
            [
                "headache",
                "/ˈhedeɪk/",
                "đau đầu"
            ],
            [
                "medicine",
                "/ˈmedɪsɪn/",
                "thuốc"
            ],
            [
                "appointment",
                "/əˈpɔɪntmənt/",
                "cuộc hẹn"
            ],
            [
                "exercise",
                "/ˈeksəsaɪz/",
                "tập thể dục"
            ],
            [
                "healthy",
                "/ˈhelθi/",
                "khỏe mạnh"
            ],
            [
                "habit",
                "/ˈhæbɪt/",
                "thói quen"
            ],
            [
                "sleep",
                "/sliːp/",
                "ngủ"
            ],
            [
                "stress",
                "/stres/",
                "căng thẳng"
            ],
            [
                "recover",
                "/rɪˈkʌvə/",
                "hồi phục"
            ]
        ],
        "grammar": [
            "Should / Should not",
            "Present perfect",
            "Adverbs of frequency"
        ]
    },
    {
        "level": "B1",
        "code": "ENG-B1-01",
        "title": "Workplace Communication",
        "slug": "workplace-communication",
        "description": "Improve English for professional introductions, meetings, tasks, deadlines, feedback, and reports.",
        "topic": "workplace communication",
        "words": [
            [
                "deadline",
                "/ˈdedlaɪn/",
                "hạn chót"
            ],
            [
                "meeting",
                "/ˈmiːtɪŋ/",
                "cuộc họp"
            ],
            [
                "colleague",
                "/ˈkɒliːɡ/",
                "đồng nghiệp"
            ],
            [
                "task",
                "/tɑːsk/",
                "nhiệm vụ"
            ],
            [
                "schedule",
                "/ˈʃedjuːl/",
                "lịch trình"
            ],
            [
                "project",
                "/ˈprɒdʒekt/",
                "dự án"
            ],
            [
                "feedback",
                "/ˈfiːdbæk/",
                "phản hồi"
            ],
            [
                "report",
                "/rɪˈpɔːt/",
                "báo cáo"
            ],
            [
                "efficient",
                "/ɪˈfɪʃənt/",
                "hiệu quả"
            ],
            [
                "responsibility",
                "/rɪˌspɒnsəˈbɪləti/",
                "trách nhiệm"
            ]
        ],
        "grammar": [
            "Present perfect vs past simple",
            "Modal verbs for obligation",
            "Reported speech"
        ]
    },
    {
        "level": "B1",
        "code": "ENG-B1-02",
        "title": "Technology in Daily Life",
        "slug": "technology-in-daily-life",
        "description": "Learn English for devices, applications, online accounts, privacy, security, and common technical problems.",
        "topic": "technology in daily life",
        "words": [
            [
                "device",
                "/dɪˈvaɪs/",
                "thiết bị"
            ],
            [
                "application",
                "/ˌæplɪˈkeɪʃən/",
                "ứng dụng"
            ],
            [
                "password",
                "/ˈpɑːswɜːd/",
                "mật khẩu"
            ],
            [
                "account",
                "/əˈkaʊnt/",
                "tài khoản"
            ],
            [
                "download",
                "/ˌdaʊnˈləʊd/",
                "tải xuống"
            ],
            [
                "upload",
                "/ˈʌpləʊd/",
                "tải lên"
            ],
            [
                "network",
                "/ˈnetwɜːk/",
                "mạng"
            ],
            [
                "privacy",
                "/ˈprɪvəsi/",
                "quyền riêng tư"
            ],
            [
                "update",
                "/ʌpˈdeɪt/",
                "cập nhật"
            ],
            [
                "secure",
                "/sɪˈkjʊə/",
                "an toàn, bảo mật"
            ]
        ],
        "grammar": [
            "Present perfect with for and since",
            "Passive voice",
            "Relative clauses"
        ]
    },
    {
        "level": "B1",
        "code": "ENG-B1-03",
        "title": "Environment and Sustainability",
        "slug": "environment-and-sustainability",
        "description": "Develop vocabulary and grammar for pollution, recycling, climate change, resources, and sustainable living.",
        "topic": "environment and sustainability",
        "words": [
            [
                "pollution",
                "/pəˈluːʃən/",
                "ô nhiễm"
            ],
            [
                "recycle",
                "/ˌriːˈsaɪkl/",
                "tái chế"
            ],
            [
                "waste",
                "/weɪst/",
                "rác thải"
            ],
            [
                "energy",
                "/ˈenədʒi/",
                "năng lượng"
            ],
            [
                "climate",
                "/ˈklaɪmət/",
                "khí hậu"
            ],
            [
                "emission",
                "/ɪˈmɪʃən/",
                "khí thải"
            ],
            [
                "sustainable",
                "/səˈsteɪnəbl/",
                "bền vững"
            ],
            [
                "resource",
                "/rɪˈsɔːs/",
                "tài nguyên"
            ],
            [
                "conserve",
                "/kənˈsɜːv/",
                "bảo tồn, tiết kiệm"
            ],
            [
                "environment",
                "/ɪnˈvaɪrənmənt/",
                "môi trường"
            ]
        ],
        "grammar": [
            "First conditional",
            "Second conditional",
            "Passive voice"
        ]
    },
    {
        "level": "B2",
        "code": "ENG-B2-01",
        "title": "Academic English Skills",
        "slug": "academic-english-skills",
        "description": "Develop English for academic discussion, research, evidence, argumentation, and presentations.",
        "topic": "academic English",
        "words": [
            [
                "evidence",
                "/ˈevɪdəns/",
                "bằng chứng"
            ],
            [
                "research",
                "/rɪˈsɜːtʃ/",
                "nghiên cứu"
            ],
            [
                "source",
                "/sɔːs/",
                "nguồn tài liệu"
            ],
            [
                "argument",
                "/ˈɑːɡjumənt/",
                "lập luận"
            ],
            [
                "analyze",
                "/ˈænəlaɪz/",
                "phân tích"
            ],
            [
                "cite",
                "/saɪt/",
                "trích dẫn"
            ],
            [
                "conclusion",
                "/kənˈkluːʒən/",
                "kết luận"
            ],
            [
                "hypothesis",
                "/haɪˈpɒθəsɪs/",
                "giả thuyết"
            ],
            [
                "academic",
                "/ˌækəˈdemɪk/",
                "thuộc học thuật"
            ],
            [
                "presentation",
                "/ˌprezənˈteɪʃən/",
                "bài thuyết trình"
            ]
        ],
        "grammar": [
            "Complex noun phrases",
            "Hedging",
            "Linking devices"
        ]
    },
    {
        "level": "B2",
        "code": "ENG-B2-02",
        "title": "Business and Professional English",
        "slug": "business-and-professional-english",
        "description": "Practice professional English for business communication, negotiation, contracts, strategies, and decisions.",
        "topic": "business English",
        "words": [
            [
                "negotiate",
                "/nɪˈɡəʊʃieɪt/",
                "đàm phán"
            ],
            [
                "contract",
                "/ˈkɒntrækt/",
                "hợp đồng"
            ],
            [
                "client",
                "/ˈklaɪənt/",
                "khách hàng"
            ],
            [
                "revenue",
                "/ˈrevənjuː/",
                "doanh thu"
            ],
            [
                "strategy",
                "/ˈstrætədʒi/",
                "chiến lược"
            ],
            [
                "proposal",
                "/prəˈpəʊzəl/",
                "đề xuất"
            ],
            [
                "profit",
                "/ˈprɒfɪt/",
                "lợi nhuận"
            ],
            [
                "deadline",
                "/ˈdedlaɪn/",
                "hạn chót"
            ],
            [
                "priority",
                "/praɪˈɒrəti/",
                "ưu tiên"
            ],
            [
                "supplier",
                "/səˈplaɪə/",
                "nhà cung cấp"
            ]
        ],
        "grammar": [
            "Conditionals for business decisions",
            "Modal verbs for deduction",
            "Passive reporting structures"
        ]
    },
    {
        "level": "C1",
        "code": "ENG-C1-01",
        "title": "Advanced Discussion and Critical Thinking",
        "slug": "advanced-discussion-critical-thinking",
        "description": "Develop advanced English for nuanced discussion, argumentation, evaluation of evidence, and critical thinking.",
        "topic": "critical thinking",
        "words": [
            [
                "nuance",
                "/ˈnjuːɑːns/",
                "sắc thái tinh tế"
            ],
            [
                "perspective",
                "/pəˈspektɪv/",
                "góc nhìn"
            ],
            [
                "assumption",
                "/əˈsʌmpʃən/",
                "giả định"
            ],
            [
                "bias",
                "/ˈbaɪəs/",
                "thiên kiến"
            ],
            [
                "coherent",
                "/kəʊˈhɪərənt/",
                "mạch lạc"
            ],
            [
                "evaluate",
                "/ɪˈvæljueɪt/",
                "đánh giá"
            ],
            [
                "implication",
                "/ˌɪmplɪˈkeɪʃən/",
                "hệ quả, hàm ý"
            ],
            [
                "counterargument",
                "/ˈkaʊntərˌɑːɡjumənt/",
                "lập luận phản biện"
            ],
            [
                "substantial",
                "/səbˈstænʃəl/",
                "đáng kể"
            ],
            [
                "justify",
                "/ˈdʒʌstɪfaɪ/",
                "chứng minh hợp lý"
            ]
        ],
        "grammar": [
            "Inversion for emphasis",
            "Concession clauses",
            "Mixed conditionals"
        ]
    }
];
function questionBank(course, lessonIndex) {
    const words = course.words.slice(lessonIndex * 3, lessonIndex * 3 + 3);
    const grammar = course.grammar[lessonIndex];
    return [
        { content: `What does “${words[0][0]}” mean?`, type: "SINGLE_CHOICE", explanation: `“${words[0][0]}” means ${words[0][2]}.`, answers: [words[0][2], words[1][2], words[2][2], "không biết"], correct: [0] },
        { content: `Which sentence correctly uses “${words[1][0]}”?`, type: "SINGLE_CHOICE", explanation: `The correct example uses the target word naturally.`, answers: [`I use ${words[1][0]} in this context.`, `I ${words[1][0]} yesterday tomorrow.`, `She ${words[1][0]} many water.`, `They ${words[1][0]} a country.`], correct: [0] },
        { content: "Which words belong to this lesson topic?", type: "MULTIPLE_CHOICE", explanation: "The first three options are key vocabulary for this lesson.", answers: [words[0][0], words[1][0], words[2][0], "banana"], correct: [0, 1, 2] },
        { content: "Which grammar point is practiced in this lesson?", type: "SINGLE_CHOICE", explanation: `The target grammar is ${grammar}.`, answers: [grammar, course.grammar[(lessonIndex + 1) % 3], "Past continuous", "Future perfect"], correct: [0] },
        { content: `Choose the correct statements about “${words[2][0]}”.`, type: "MULTIPLE_CHOICE", explanation: `The word means ${words[2][2]}.`, answers: [`It means ${words[2][2]}.`, `It is useful in ${course.topic}.`, "It means “yesterday”.", "It means “mountain”."], correct: [0, 1] }
    ];
}
async function main() {
    const lecturerEmail = process.env.SEED_LECTURER_EMAIL;
    const lecturer = lecturerEmail
        ? await prisma.user.findUnique({ where: { email: lecturerEmail } })
        : await prisma.user.findFirst({ where: { role: { name: "LECTURER" } } });
    if (!lecturer)
        throw new Error("No lecturer found. Set SEED_LECTURER_EMAIL.");
    const levels = await prisma.cEFRLevel.findMany();
    const levelMap = new Map(levels.map(level => [level.code, level.id]));
    for (const item of courses) {
        const levelId = levelMap.get(item.level);
        if (!levelId)
            throw new Error(`CEFR level ${item.level} not found.`);
        const course = await prisma.course.upsert({
            where: { code: item.code },
            update: { levelId, createdBy: lecturer.id, title: item.title, slug: item.slug, description: item.description, isPublished: true },
            create: { levelId, createdBy: lecturer.id, code: item.code, title: item.title, slug: item.slug, description: item.description, thumbnailId: null, isPublished: true }
        });
        const lessons = [];
        for (let i = 0; i < 3; i++) {
            const module = await prisma.module.upsert({
                where: { courseId_orderIndex: { courseId: course.id, orderIndex: i + 1 } },
                update: { title: `Module ${i + 1}: ${item.grammar[i]}`, description: `Module about ${item.topic}.`, isPublished: true },
                create: { courseId: course.id, title: `Module ${i + 1}: ${item.grammar[i]}`, description: `Module about ${item.topic}.`, orderIndex: i + 1, isPublished: true }
            });
            const lesson = await prisma.lesson.upsert({
                where: { moduleId_orderIndex: { moduleId: module.id, orderIndex: 1 } },
                update: { title: `${item.title} - Lesson ${i + 1}`, description: `Learn ${item.topic} through vocabulary and grammar.`, content: `This lesson focuses on ${item.topic}. Study the vocabulary, review the grammar point, and complete the quiz.`, isPublished: true },
                create: { moduleId: module.id, title: `${item.title} - Lesson ${i + 1}`, description: `Learn ${item.topic} through vocabulary and grammar.`, content: `This lesson focuses on ${item.topic}. Study the vocabulary, review the grammar point, and complete the quiz.`, orderIndex: 1, isPublished: true }
            });
            lessons.push(lesson);
        }
        for (let i = 0; i < item.words.length; i++) {
            const lesson = lessons[Math.min(Math.floor(i / 3), 2)];
            const w = item.words[i];
            const data = { lessonId: lesson.id, word: w[0], pronunciation: w[1], meaning: w[2], example: `I use the word "${w[0]}" when talking about ${item.topic}.`, audioUrl: null, imageId: null, difficulty: i < 3 ? 1 : i < 6 ? 2 : i < 8 ? 3 : 4 };
            const existing = await prisma.vocabulary.findFirst({ where: { lessonId: lesson.id, word: w[0] } });
            if (existing)
                await prisma.vocabulary.update({ where: { id: existing.id }, data });
            else
                await prisma.vocabulary.create({ data });
        }
        for (let i = 0; i < 3; i++) {
            const data = { lessonId: lessons[i].id, title: item.grammar[i], explanation: `Use ${item.grammar[i]} to communicate accurately about ${item.topic}.`, example: `This is an example sentence for ${item.grammar[i]}.`, imageId: null };
            const existing = await prisma.grammar.findFirst({ where: { lessonId: lessons[i].id, title: item.grammar[i] } });
            if (existing)
                await prisma.grammar.update({ where: { id: existing.id }, data });
            else
                await prisma.grammar.create({ data });
        }
        for (let i = 0; i < 3; i++) {
            const lesson = lessons[i];
            const title = i === 0 ? "Vocabulary Check" : i === 1 ? "Grammar Practice" : "Final Review";
            let quiz = await prisma.quiz.findFirst({ where: { lessonId: lesson.id, title } });
            if (quiz)
                quiz = await prisma.quiz.update({ where: { id: quiz.id }, data: { description: `Review ${item.topic}.`, passingScore: 70, isPublished: true } });
            else
                quiz = await prisma.quiz.create({ data: { lessonId: lesson.id, title, description: `Review ${item.topic}.`, passingScore: 70, isPublished: true } });
            await prisma.question.deleteMany({ where: { quizId: quiz.id } });
            const bank = questionBank(item, i);
            for (let q = 0; q < bank.length; q++) {
                const question = await prisma.question.create({ data: { quizId: quiz.id, content: bank[q].content, questionType: bank[q].type, explanation: bank[q].explanation, orderIndex: q + 1 } });
                for (let a = 0; a < bank[q].answers.length; a++) {
                    await prisma.answer.create({ data: { questionId: question.id, content: bank[q].answers[a], isCorrect: bank[q].correct.includes(a), orderIndex: a + 1 } });
                }
            }
        }
        console.log(`Seeded ${item.code}`);
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });
