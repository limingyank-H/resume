/**
 * 多语言支持模块 (i18n)
 * 支持中文 (zh) 和英文 (en) 切换
 */

// 翻译数据
const translations = {
    zh: {
        // 页面元信息
        'page.title': '严黎明 | 产品经理',
        'page.description': '严黎明（LeonYim）｜11 年互联网与项目管理经验，深耕 ToB SaaS，目前聚焦电商视频生产与短剧、漫剧 AI 剪辑。',

        // Hero 区域
        'hero.greeting': '你好，我是',
        'hero.name': '严黎明',
        'hero.title': '产品经理',
        'hero.desc': "11 年互联网经验，专注 ToB 产品设计与商业化。<br>在魔剪做 AI 视频：电商成片、短剧与漫剧剪辑。",
        'hero.pitch': "在魔剪做 <em>AI 视频产品</em>",
        'hero.pitchdesc': "帮商家剪商品视频，也帮剪辑师跨集找高光。",
        'hero.contact': '联系我',
        'hero.download': '下载简历',
        'hero.scroll': '向下滚动',
        'hsm.copyright': '软著',
        'hsm.pmp': 'PMP 认证',

        // 右侧信息卡片
        'aside.label': '工作方式',
        'aside.line1': '理解客户怎么做',
        'aside.line2': '用<em>交互原型</em>验证方案',
        'aside.line3': '看数据，也听反馈',
        'aside.desc': '把复杂的业务需求拆成可验证的产品方案，再判断下一版该改什么。',

        // 关于我
        'about.title': '关于我',
        'about.intro': '从 <span class="highlight">UBER</span> 的市场运营，到 <span class="highlight">TVCBOOK</span> 的影视创意平台，再到 <span class="highlight">阿里巴巴·灵犀互娱</span> 的用户运营系统，我做过不同类型的 ToB 产品。现在在 <span class="highlight">零一智合</span> 做魔剪，关注 AI 怎么融进客户实际的视频生产流程。',
        'about.detail': "做 ToB 产品，我会看客户在哪一步花时间、愿意为什么付费。用 Figma 理清交互，再用 Claude Code 和 VS Code 做出可操作的 HTML 原型，和客户验证后写成 PRD。持有 <span class=\"badge\">PMP 认证（5A）</span>。",
        'about.stat1': '年行业经验',
        'about.stat2': '项软件著作权',
        'about.stat3': "5 分钟回复率",
        'about.stat4': 'PMP 项目管理认证',
        'about.stat1.src': '2015 至今',
        'about.stat2.src': '@TVCBOOK',
        'about.stat3.src': '@阿里·灵犀',
        'about.stat4.src': 'PMI',

        // 工作经历
        'exp.title': '工作经历',
        'exp.showcase': '产品展示',
        'exp.videoCredit': '视频剪辑 by 严黎明',

        // 深圳市零一智合科技
        'exp.lyzh.name': "深圳市零一智合科技（创量广告）",
        'exp.lyzh.role': '产品经理（ToB）· 魔剪 AI 视频产品',
        'exp.lyzh.date': '2026.02 - 至今',
        'exp.lyzh.location': '深圳',
        'exp.lyzh.summary': "负责魔剪电商视频及短剧、漫剧剪辑产品。投放团队用爆款拆分提取镜头、用极速混剪重新组片，也用视频裂变制作不同版本。魔剪电商业务整体月均成片约 138 万条，最近一期单日峰值约 8.3 万条。",
        'exp.lyzh.ach1.title': "电商智能成片",
        'exp.lyzh.ach1.desc': "商家有口播脚本和实拍素材，剪辑师仍要逐句找画面。我主导设计按卖点选镜头的方案：AI 从实拍素材中找能说明这句卖点的画面，按配音节奏剪出初版，剪辑师再做取舍和精修。",
        'exp.lyzh.ach2.title': "数字人口播 · 商业化",
        'exp.lyzh.ach2.desc': "换一个商品或改一版文案，不必再请模特重拍。我推进数字人口播商业化，让商家复用模特形象和音色，换脚本就能制作新版本。30 天内，72 家企业通过该模块累计产出约 5.5 万条成片。",
        'exp.lyzh.ach3.title': "短剧、漫剧 · 高光智剪",
        'exp.lyzh.ach3.desc': "高光经常散在不同集，单剪冲突又容易让观众看不懂。我设计按故事线跨集选段的方案，把冲突和必要前情剪在一起，减少逐集找片、手工拼接的工作。",
        'exp.lyzh.ach4.title': "早期项目 · 创意云与达人二创",
        'exp.lyzh.ach4.desc': "主导创意云素材库规划：团队能从 9 个平台收藏参考视频，用自然语言找画面、按分镜拆解爆款。9 月共解析约 15 万条视频。在魔剪达人二创项目中，与种子客户打磨“一条原片、三种剪法”，促成该产品首笔付费订单。",

        // 阿里巴巴
        'exp.ali.name': '阿里巴巴·灵犀互娱',
        'exp.ali.role': '产品经理 (To B)',
        'exp.ali.date': "2022.02 - 2025.08",
        'exp.ali.location': '广州',
        'exp.ali.summary': '围绕VIP用户全生命周期，打造线上VIP用户运营系统',
        'exp.ali.ach1.title': 'VIP运营平台从0到1',
        'exp.ali.ach1.desc': '主导 ToB SaaS SCRM 系统规划与落地，实现核心业务流程线上化，策略优化周期从双周缩短至3天',
        'exp.ali.ach2.title': '服务效率与ROI显著提升',
        'exp.ali.ach2.desc': '用户维系ROI提升28%，消息处理ROI提升47%，5分钟回复率从85%提升至92%',
        'exp.ali.ach3.title': 'AI智能外呼系统',
        'exp.ali.ach3.desc': '触达能力提升百倍，成本降至0.23元/次(降幅98%)，周年庆触达460万用户',
        'exp.ali.ach4.title': '私域建联规模化',
        'exp.ali.ach4.desc': '建联用户量38万(增长196%)，服务成本降至0.19元/月(降幅89%)',

        // TVCBOOK
        'exp.tvc.name': 'TVCBOOK (优视云集)',
        'exp.tvc.role': '产品经理 (ToB & ToC)',
        'exp.tvc.date': '2016.08 - 2022.02',
        'exp.tvc.location': '广州',
        'exp.tvc.summary': '负责TVCBOOK平台及相关SaaS产品的规划与设计，推动产品从0到1的建设与迭代。',
        'exp.tvc.ach1.title': "智能创意搜索",
        'exp.tvc.ach1.desc': "让创作人按画面找参考、逐帧预览，查找参考视频的效率提升 35%。",
        'exp.tvc.ach2.title': "在线创意评审",
        'exp.tvc.ach2.desc': "把文件共享、项目评审和投票放到线上，评审效率提升 42%。",
        'exp.tvc.ach3.title': '商业化体系搭建',
        'exp.tvc.ach3.desc': "区分个人与企业会员的使用权限，设计从试用功能到购买会员的路径。",
        'exp.tvc.ach4.title': '高新技术企业认证',
        'exp.tvc.ach4.desc': '主导申请15项软件著作权，获得政府补贴80万元',
        'exp.tvc.ach5.title': '"金狮奖"线上报奖系统',
        'exp.tvc.ach5.desc': '实现大型活动全流程线上化（上传、编辑、报名、付款、评奖）',
        'exp.tvc.video1.name': '优视云集 - 产品演示',
        'exp.tvc.video1.tag': 'SaaS平台',
        'exp.tvc.video2.name': '易推 - APP演示',
        'exp.tvc.video2.tag': '移动端产品',

        // UBER
        'exp.uber.name': 'UBER 优步',
        'exp.uber.role': "市场运营专员",
        'exp.uber.date': '2015.04 - 2016.08',
        'exp.uber.location': '广州',
        'exp.uber.summary': '策划并落地10+创新营销活动，累计拉新用户超10万+',
        'exp.uber.tag1': '一键呼叫复仇者联盟',
        'exp.uber.tag2': 'UBER PUPPIES萌宠专车',
        'exp.uber.tag3': 'UBER OFFER面试车',
        'exp.uber.tag4': '万达5折狂欢',
        'exp.uber.ach1.title': '创新营销活动策划与执行',
        'exp.uber.ach1.desc': '策划并落地 10+ 创新营销活动（一键呼叫复仇者联盟、UBER PUPPIES 萌宠专车、UBER OFFER 面试车、万达 5 折狂欢等），将打车场景与热点 IP 跨界融合，引爆社交媒体传播。',
        'exp.uber.ach2.title': '活动全流程管理',
        'exp.uber.ach2.desc': '独立负责活动全流程：创意构思、宣传策划、视觉设计（部分）、跨部门协作执行，在资源有限的高压环境下确保每场活动高质量落地。',
        'exp.uber.ach3.title': '用户增长',
        'exp.uber.ach3.desc': '累计拉新超 10 万+（截至 2015 年 10 月），为广州市场 UBER 用户规模快速增长做出核心贡献。',
        'exp.uber.videoTitle': '活动视频',
        'exp.uber.video.name': 'UBER周年庆 - 活动回顾',
        'exp.uber.video.tag': '营销活动',

        // 技能
        'skills.title': '专业技能',
        'skills.product': '产品技能',
        'skills.product.s1': 'UI规范设计',
        'skills.product.s2.name': '需求分析与 PRD',
        'skills.product.s2.desc': '梳理业务需求 · 定义产品规则',
        'skills.product.s3.name': '跨部门协作',
        'skills.product.s3.desc': '资源整合推动',
        'skills.product.s4.name': 'Prompt 工程',
        'skills.product.s4.desc': '策略裂变 · 效果调优',
        'skills.product.s6.name': '客户验证与复盘',
        'skills.product.s6.desc': '客户反馈 · 使用数据分析',
        'skills.product.s5.name': 'AI 辅助开发（Vibe Coding）',
        'skills.product.s5': '将需求做成可运行原型与验证工具',
        'skills.tools': '工具技能',
        'skills.tools.s1.name': 'Office全系列',
        'skills.tools.s1.desc': '文档处理',
        'skills.tools.s2': '视频制作',
        'skills.tools.s3': '平面设计',
        'skills.certs': '专业证书',
        'skills.certs.pmp': 'PMP项目管理认证',
        'skills.certs.cpr': 'CPR+AED培训证书',
        'skills.certs.cpr.badge': '急救',

        // 教育背景
        'edu.title': '教育背景',
        'edu.hit.name': '哈尔滨工业大学',
        'edu.hit.degree': "工商管理硕士（MBA 在读）",
        'edu.hit.meta': '2025.08 - 2027.12 · 深圳',
        'edu.scnu.name': '华南师范大学',
        'edu.scnu.degree': "动漫设计与制作 · 大专",
        'edu.scnu.meta': '2012.09 - 2015.05 · 广州',
        'edu.scnu.extra': 'Enactus创行 - 品牌宣传技术经理',

        // 联系方式
        'contact.title': '让我们一起创造价值',
        'contact.desc': '期待与您的交流与合作',
        'contact.email': '邮箱',
        'contact.phone': '电话',
        'contact.clickShow': '点击显示',
        'contact.copied': '已复制到剪贴板！',

        // 页脚
        'footer.copyright': '© 2026 严黎明 (LeonYim). All rights reserved.',
        'footer.note': 'Built with ❤️'
    },
    en: {
        // Page meta
        'page.title': 'Leon Yim | Product Manager',
        'page.description': 'Leon Yim | Product manager with 11 years in tech and project delivery, focused on B2B SaaS and AI video workflows.',

        // Hero
        'hero.greeting': "Hi, I'm",
        'hero.name': 'Leon Yim',
        'hero.title': 'Product Manager',
        'hero.desc': "11 years in tech, focused on B2B product design and monetization.<br>At Magic Cut, I build tools for product videos and cross-episode drama edits.",
        'hero.pitch': "I build <em>AI video tools</em> at Magic Cut",
        'hero.pitchdesc': "Product videos for merchants. Cross-episode highlights for editors.",
        'hsm.copyright': 'Copyrights',
        'hsm.pmp': 'PMP',
        'hero.contact': 'Contact Me',
        'hero.download': 'Download CV',
        'hero.scroll': 'Scroll Down',

        // Aside card
        'aside.label': 'How I Work',
        'aside.line1': 'Study the workflow',
        'aside.line2': 'Test with <em>prototypes</em>',
        'aside.line3': 'Review usage and feedback',
        'aside.desc': 'Turn complex requirements into testable product ideas, then decide what to improve next.',

        // About
        'about.title': 'About Me',
        'about.intro': 'I started in marketing operations at <span class="highlight">Uber</span>, then worked on a creative platform at <span class="highlight">TVCBOOK</span> and B2B user operations at <span class="highlight">Alibaba · Lingxi Interactive</span>. I now work on Magic Cut at <span class="highlight">LingYi ZhiHe</span>, focusing on how AI fits into customers’ video production workflows.',
        'about.detail': "I look for the steps that cost customers time and the problems they will pay to solve. I design the interaction in Figma, build a working HTML prototype with Claude Code and VS Code, and test it with customers before writing the PRD. <span class=\"badge\">PMP certified (5A)</span>.",
        'about.stat1': 'Years in Tech',
        'about.stat2': 'Software Copyrights',
        'about.stat3': "5-min reply rate",
        'about.stat4': 'PMP Certification',
        'about.stat1.src': 'Since 2015',
        'about.stat2.src': '@TVCBOOK',
        'about.stat3.src': '@Alibaba·Lingxi',
        'about.stat4.src': 'PMI',

        // Experience
        'exp.title': 'Work Experience',
        'exp.showcase': 'Product Showcase',
        'exp.videoCredit': 'Edited by Leon Yim',

        // LingYi ZhiHe
        'exp.lyzh.name': "Lingyi Zhihe Technology (Chuangliang)",
        'exp.lyzh.role': 'B2B Product Manager · Magic Cut AI Video',
        'exp.lyzh.date': '2026.02 - Present',
        'exp.lyzh.location': 'Shenzhen',
        'exp.lyzh.summary': "I lead product planning for e-commerce and drama editing at Magic Cut. Ad teams extract shots from proven ads, remix them into new cuts, or generate variants of an existing video. Across all e-commerce tools, monthly output averaged 1.38 million videos; the latest period peaked at 83,000 in one day.",
        'exp.lyzh.ach1.title': "E-commerce · Script-to-video editing",
        'exp.lyzh.ach1.desc': "Merchants already had scripts and footage, but editors still had to find a shot for every line. I designed a workflow that matches each selling point to a shot that shows it. AI times the rough cut to the voice-over; editors make the final selection.",
        'exp.lyzh.ach2.title': "Digital presenters · Commercial rollout",
        'exp.lyzh.ach2.desc': "A new product or script no longer meant another shoot. I brought digital presenter videos to market so merchants could reuse a presenter’s likeness and voice across scripts. In 30 days, 72 companies produced about 55,000 videos with this module.",
        'exp.lyzh.ach3.title': "Drama editing · Cross-episode highlights",
        'exp.lyzh.ach3.desc': "The setup for a key scene often happens several episodes earlier. I designed a story-based edit that pairs the conflict with the context viewers need, so editors spend less time scanning episodes and stitching clips together.",
        'exp.lyzh.ach4.title': "Earlier work · Creative Cloud and Creator Remix",
        'exp.lyzh.ach4.desc': "I planned a library for collecting references from nine platforms, finding footage in plain language, and breaking ads down shot by shot. It analyzed about 150,000 videos in September. On Creator Remix, I worked with an early customer on three distinct edits from one source video, securing the product’s first paid order.",

        // Alibaba
        'exp.ali.name': 'Alibaba · Lingxi Interactive',
        'exp.ali.role': 'Product Manager (To B)',
        'exp.ali.date': "2022.02 - 2025.08",
        'exp.ali.location': 'Guangzhou',
        'exp.ali.summary': 'Building online VIP user operations system throughout the user lifecycle',
        'exp.ali.ach1.title': 'VIP Operations Platform 0→1',
        'exp.ali.ach1.desc': 'Led ToB SaaS SCRM system planning, digitized core business processes, reduced strategy optimization cycle from 2 weeks to 3 days',
        'exp.ali.ach2.title': 'Significant ROI Improvement',
        'exp.ali.ach2.desc': 'User retention ROI +28%, message handling ROI +47%, 5-min response rate increased from 85% to 92%',
        'exp.ali.ach3.title': 'AI Smart Calling System',
        'exp.ali.ach3.desc': 'Outreach capacity increased 100x, cost reduced to ¥0.23/call (-98%), reached 4.6M users during anniversary',
        'exp.ali.ach4.title': 'Private Domain Scale-up',
        'exp.ali.ach4.desc': 'Connected 380K users (+196%), service cost reduced to ¥0.19/month (-89%)',

        // TVCBOOK
        'exp.tvc.name': 'TVCBOOK',
        'exp.tvc.role': 'Product Manager (ToB & ToC)',
        'exp.tvc.date': '2016.08 - 2022.02',
        'exp.tvc.location': 'Guangzhou',
        'exp.tvc.summary': 'Responsible for TVCBOOK platform and SaaS product planning, driving product development from 0 to 1.',
        'exp.tvc.ach1.title': "Creative reference search",
        'exp.tvc.ach1.desc': "Visual search and frame previews helped creatives find references 35% more efficiently.",
        'exp.tvc.ach2.title': "Online creative reviews",
        'exp.tvc.ach2.desc': "Bringing shared files, reviews and voting into one place improved review efficiency by 42%.",
        'exp.tvc.ach3.title': 'Monetization System',
        'exp.tvc.ach3.desc': "Defined individual and business membership permissions and designed the path to a paid membership.",
        'exp.tvc.ach4.title': 'High-Tech Enterprise Certification',
        'exp.tvc.ach4.desc': 'Led 15 software copyrights application, received ¥800K government subsidy',
        'exp.tvc.ach5.title': '"Golden Lion Award" Online System',
        'exp.tvc.ach5.desc': 'Digitized entire event process (upload, edit, register, pay, judge)',
        'exp.tvc.video1.name': 'TVCBOOK - Product Demo',
        'exp.tvc.video1.tag': 'SaaS Platform',
        'exp.tvc.video2.name': 'YiTui - APP Demo',
        'exp.tvc.video2.tag': 'Mobile Product',

        // UBER
        'exp.uber.name': 'UBER',
        'exp.uber.role': "Marketing Operations Specialist",
        'exp.uber.date': '2015.04 - 2016.08',
        'exp.uber.location': 'Guangzhou',
        'exp.uber.summary': 'Planned and executed 10+ innovative marketing campaigns, acquired 100K+ new users',
        'exp.uber.tag1': 'Call the Avengers',
        'exp.uber.tag2': 'UBER PUPPIES',
        'exp.uber.tag3': 'UBER OFFER Car',
        'exp.uber.tag4': 'Wanda 50% Off',
        'exp.uber.ach1.title': 'Creative Campaign Planning & Execution',
        'exp.uber.ach1.desc': 'Planned and executed 10+ innovative marketing campaigns (Avengers, UBER PUPPIES, UBER OFFER, Wanda 50% Off), merging ride-hailing scenarios with trending IP crossovers to ignite social media virality.',
        'exp.uber.ach2.title': 'End-to-End Campaign Management',
        'exp.uber.ach2.desc': 'Independently managed full campaign lifecycle: creative ideation, promotional planning, visual design (partial), and cross-functional execution — ensuring high-quality delivery under tight resource constraints.',
        'exp.uber.ach3.title': 'User Growth',
        'exp.uber.ach3.desc': 'Acquired 100K+ new users (as of Oct 2015), making a core contribution to UBER Guangzhou\'s rapid user base expansion.',
        'exp.uber.videoTitle': 'Event Video',
        'exp.uber.video.name': 'UBER Anniversary - Highlights',
        'exp.uber.video.tag': 'Marketing Event',

        // Skills
        'skills.title': 'Professional Skills',
        'skills.product': 'Product Skills',
        'skills.product.s1': 'UI Design Standards',
        'skills.product.s2.name': 'Requirements & PRDs',
        'skills.product.s2.desc': 'Business needs and product rules',
        'skills.product.s3.name': 'Cross-team Collab',
        'skills.product.s3.desc': 'Resource Integration',
        'skills.product.s4.name': 'Prompt Engineering',
        'skills.product.s4.desc': 'Strategy Fan-out · Tuning',
        'skills.product.s6.name': 'Customer Validation',
        'skills.product.s6.desc': 'Customer feedback and usage analysis',
        'skills.product.s5.name': 'AI-assisted Development (Vibe Coding)',
        'skills.product.s5': 'Build working prototypes and tools to test ideas',
        'skills.tools': 'Technical Skills',
        'skills.tools.s1.name': 'Microsoft Office',
        'skills.tools.s1.desc': 'Document Processing',
        'skills.tools.s2': 'Video Production',
        'skills.tools.s3': 'Graphic Design',
        'skills.certs': 'Certifications',
        'skills.certs.pmp': 'PMP Certification',
        'skills.certs.cpr': 'CPR+AED Certificate',
        'skills.certs.cpr.badge': 'First Aid',

        // Education
        'edu.title': 'Education',
        'edu.hit.name': 'Harbin Institute of Technology',
        'edu.hit.degree': "MBA candidate",
        'edu.hit.meta': '2025.08 - 2027.12 · Shenzhen',
        'edu.scnu.name': 'South China Normal University',
        'edu.scnu.degree': "Associate degree · Animation Design and Production",
        'edu.scnu.meta': '2012.09 - 2015.05 · Guangzhou',
        'edu.scnu.extra': 'Enactus - Brand Tech Manager',

        // Contact
        'contact.title': "Let's Create Value Together",
        'contact.desc': 'Looking forward to connecting with you',
        'contact.email': 'Email',
        'contact.phone': 'Phone',
        'contact.clickShow': 'Click to show',
        'contact.copied': 'Copied to clipboard!',

        // Footer
        'footer.copyright': '© 2026 Leon Yim. All rights reserved.',
        'footer.note': 'Built with ❤️'
    }
};

// 当前语言 - 默认中文
let currentLang = localStorage.getItem('lang') || 'zh';

/**
 * 获取翻译文本
 * @param {string} key 翻译键
 * @returns {string} 翻译后的文本
 */
function t(key) {
    return translations[currentLang][key] || translations['zh'][key] || key;
}

/**
 * 切换语言
 * @param {string} lang 目标语言 ('zh' 或 'en')
 */
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    // 更新 HTML lang 属性
    document.getElementById('html-root').lang = lang === 'zh' ? 'zh-CN' : 'en';

    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = t(key);

        // 检查是否需要更新属性而非 innerHTML
        const attrName = el.getAttribute('data-i18n-attr');
        if (attrName) {
            el.setAttribute(attrName, translation);
        } else {
            el.innerHTML = translation;
        }
    });

    // 更新语言切换按钮状态
    updateLangSwitchUI(lang);

    // 重新初始化联系方式（因为有特殊处理）
    if (typeof reinitContactInfo === 'function') {
        reinitContactInfo();
    }
}

/**
 * 更新语言切换按钮 UI 状态
 * @param {string} lang 当前语言
 */
function updateLangSwitchUI(lang) {
    const labels = document.querySelectorAll('.lang-label');
    labels.forEach(label => {
        const labelLang = label.getAttribute('data-lang');
        if (labelLang === lang) {
            label.classList.remove('active');
        } else {
            label.classList.add('active');
        }
    });
}

/**
 * 初始化多语言功能
 */
function initI18n() {
    // 应用当前语言
    switchLanguage(currentLang);

    // 绑定语言切换按钮事件
    const langSwitch = document.getElementById('langSwitch');
    if (langSwitch) {
        langSwitch.addEventListener('click', () => {
            const newLang = currentLang === 'zh' ? 'en' : 'zh';
            switchLanguage(newLang);
        });
    }
}

// 将函数暴露到全局
window.t = t;
window.switchLanguage = switchLanguage;
window.currentLang = currentLang;
window.initI18n = initI18n;
