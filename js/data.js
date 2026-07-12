const mockLoanProducts = [
  {
    id: 'p001',
    name: '惠农种植贷',
    bankName: '中国农业银行',
    interestRate: 4.35,
    maxAmount: 50,
    term: '1-3年',
    description: '专为种植户设计的经营性贷款，用于购买种子、化肥、农药等农业生产资料。',
    requirements: ['年满18周岁，具有完全民事行为能力', '从事农业种植生产1年以上', '有稳定的收入来源', '无不良信用记录'],
    features: ['利率低至4.35%', '最高可贷50万', '还款方式灵活', '审批快速'],
    category: '种植业',
    icon: 'sprout'
  },
  {
    id: 'p002',
    name: '畜牧养殖贷',
    bankName: '中国建设银行',
    interestRate: 4.65,
    maxAmount: 80,
    term: '1-5年',
    description: '面向畜牧业养殖户的专项贷款，支持畜禽养殖、饲料采购、养殖场建设等。',
    requirements: ['具有相关养殖经验', '拥有合法的养殖场地', '具备一定的养殖规模', '信用良好'],
    features: ['额度高达80万', '期限最长5年', '可循环使用', '随借随还'],
    category: '养殖业',
    icon: 'beef'
  },
  {
    id: 'p003',
    name: '农机购置贷',
    bankName: '中国邮政储蓄银行',
    interestRate: 4.25,
    maxAmount: 100,
    term: '1-3年',
    description: '用于购买农业机械的专项贷款，包括拖拉机、收割机、插秧机等农机设备。',
    requirements: ['从事农业生产经营', '有明确的农机购置计划', '具备还款能力', '提供购机合同或发票'],
    features: ['最高贷款100万', '享受农机购置补贴政策', '分期还款压力小', '审批绿色通道'],
    category: '农机',
    icon: 'tractor'
  },
  {
    id: 'p004',
    name: '农企经营贷',
    bankName: '中国工商银行',
    interestRate: 4.90,
    maxAmount: 500,
    term: '1-10年',
    description: '为农业企业提供的经营性贷款，用于企业日常经营、扩大生产规模等。',
    requirements: ['企业注册满2年以上', '年营业额达到一定规模', '企业征信良好', '提供完整财务报表'],
    features: ['额度最高500万', '期限最长10年', '还款方式灵活', '专属客户经理服务'],
    category: '其他',
    icon: 'building-2'
  },
  {
    id: 'p005',
    name: '土地流转贷',
    bankName: '中国农业银行',
    interestRate: 4.50,
    maxAmount: 200,
    term: '1-8年',
    description: '用于土地承包经营权流转的专项贷款，支持规模化农业经营。',
    requirements: ['具有合法的土地流转合同', '从事规模化农业生产', '有稳定的经营收入', '信用记录良好'],
    features: ['额度最高200万', '期限最长8年', '按季付息到期还本', '支持循环贷款'],
    category: '其他',
    icon: 'land-plot'
  },
  {
    id: 'p006',
    name: '农户小额贷',
    bankName: '农村商业银行',
    interestRate: 5.25,
    maxAmount: 20,
    term: '1-2年',
    description: '为普通农户提供的小额信用贷款，用于农业生产和生活资金周转。',
    requirements: ['本地户籍或在本地居住满1年', '有合法稳定的收入来源', '信用观念强，无不良记录', '具有完全民事行为能力'],
    features: ['额度最高20万', '无需抵押担保', '手续简便快捷', '随用随贷'],
    category: '其他',
    icon: 'users'
  }
];

const mockNews = [
  {
    id: 'n001',
    title: '中央一号文件：全面推进乡村振兴 加快农业农村现代化',
    summary: '2024年中央一号文件指出，要全面推进乡村振兴，加快农业农村现代化建设，加大对农业农村的投入力度...',
    category: '政策法规',
    date: '2024-02-01',
    source: '新华社',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=green%20farm%20field%20sunrise%20agriculture&image_size=landscape_16_9'
  },
  {
    id: 'n002',
    title: '央行出台新规：加大对乡村振兴的金融支持力度',
    summary: '中国人民银行近日发布通知，要求各金融机构加大对乡村振兴的金融支持，创新涉农信贷产品...',
    category: '助农贷款',
    date: '2024-01-25',
    source: '金融时报',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bank%20building%20money%20finance%20green&image_size=landscape_16_9'
  },
  {
    id: 'n003',
    title: '智慧农业发展报告：数字化转型加速推进',
    summary: '我国智慧农业发展迅速，无人机植保、智能温室、物联网监测等新技术广泛应用，农业生产效率大幅提升...',
    category: '农业资讯',
    date: '2024-01-20',
    source: '农业农村部',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20farming%20technology%20drone%20green%20field&image_size=landscape_16_9'
  },
  {
    id: 'n004',
    title: '国家发改委：安排100亿元支持农业基础设施建设',
    summary: '国家发展改革委安排中央预算内投资100亿元，支持各地农业基础设施建设，包括高标准农田、仓储冷链等...',
    category: '政策法规',
    date: '2024-01-15',
    source: '人民日报',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=agriculture%20infrastructure%20farm%20building%20green&image_size=landscape_16_9'
  },
  {
    id: 'n005',
    title: '农业银行创新推出"惠农e贷" 线上办理更便捷',
    summary: '中国农业银行创新推出"惠农e贷"产品，农户可通过手机银行线上申请、线上审批、线上放款...',
    category: '助农贷款',
    date: '2024-01-10',
    source: '中国农业银行',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20banking%20agriculture%20loan%20green&image_size=landscape_16_9'
  },
  {
    id: 'n006',
    title: '全国粮食产量再创新高 连续8年稳定在1.3万亿斤以上',
    summary: '据国家统计局数据，2023年全国粮食总产量13908亿斤，比上年增加177亿斤，再创历史新高...',
    category: '农业资讯',
    date: '2024-01-05',
    source: '国家统计局',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=golden%20wheat%20field%20harvest%20sunset&image_size=landscape_16_9'
  }
];

const mockBannerData = [
  {
    id: 'b001',
    title: '智慧惠农 信贷先行',
    subtitle: '助力乡村振兴，让农业贷款更简单',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=green%20farm%20field%20with%20modern%20agriculture%20technology%20panoramic&image_size=landscape_16_9',
    link: '#',
    buttonText: '立即申请'
  },
  {
    id: 'b002',
    title: '春耕备耕正当时',
    subtitle: '专项贷款支持，利率低至4.25%',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=spring%20farming%20plowing%20green%20field%20sunrise&image_size=landscape_16_9',
    link: '#',
    buttonText: '了解详情'
  },
  {
    id: 'b003',
    title: '农机购置补贴',
    subtitle: '最高可贷100万，享受政策补贴',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=agricultural%20machinery%20tractor%20green%20farm&image_size=landscape_16_9',
    link: '#',
    buttonText: '查看产品'
  }
];

const mockLoanDemands = [
  {
    id: 'd001',
    name: '张**',
    phone: '138****5678',
    amount: 30,
    term: 24,
    purpose: '购买果树苗和化肥，扩大种植面积',
    category: '种植业',
    address: '山东省潍坊市寿光市',
    createDate: '2024-01-20',
    status: 'pending'
  },
  {
    id: 'd002',
    name: '李**',
    phone: '139****1234',
    amount: 50,
    term: 36,
    purpose: '建设养猪场，引进种猪',
    category: '养殖业',
    address: '河南省郑州市新郑市',
    createDate: '2024-01-18',
    status: 'matched'
  },
  {
    id: 'd003',
    name: '王**',
    phone: '137****9876',
    amount: 80,
    term: 12,
    purpose: '购置大型联合收割机',
    category: '农机',
    address: '黑龙江省哈尔滨市',
    createDate: '2024-01-15',
    status: 'pending'
  }
];

const mockUsers = [
  {
    id: 'u001',
    username: 'farmer001',
    password: '123456',
    name: '张大山',
    phone: '13812345678',
    role: 'farmer',
    creditScore: 85,
    avatar: '',
    address: '山东省潍坊市寿光市稻田镇',
    idCard: '3707**********1234'
  },
  {
    id: 'u002',
    username: 'bank001',
    password: '123456',
    name: '农业银行客户经理',
    phone: '13987654321',
    role: 'bank',
    creditScore: 100,
    avatar: '',
    bankName: '中国农业银行寿光支行'
  },
  {
    id: 'u003',
    username: 'admin',
    password: '123456',
    name: '系统管理员',
    phone: '13000000000',
    role: 'admin',
    creditScore: 100,
    avatar: ''
  }
];

const mockLoanApplications = [
  {
    id: 'a001',
    productId: 'p001',
    productName: '惠农种植贷',
    applicantName: '张大山',
    idCard: '3707**********1234',
    phone: '13812345678',
    address: '山东省潍坊市寿光市稻田镇',
    amount: 30,
    term: 24,
    purpose: '购买蔬菜大棚建设材料，扩大种植规模',
    status: 'pending',
    submitDate: '2024-01-20',
    approveDate: null,
    bankName: '中国农业银行'
  },
  {
    id: 'a002',
    productId: 'p003',
    productName: '农机购置贷',
    applicantName: '李国强',
    idCard: '4101**********5678',
    phone: '13912345678',
    address: '河南省郑州市新郑市',
    amount: 60,
    term: 36,
    purpose: '购买大型拖拉机和播种机',
    status: 'approved',
    submitDate: '2024-01-10',
    approveDate: '2024-01-15',
    bankName: '中国邮政储蓄银行'
  },
  {
    id: 'a003',
    productId: 'p002',
    productName: '畜牧养殖贷',
    applicantName: '王建华',
    idCard: '2301**********9012',
    phone: '13712345678',
    address: '黑龙江省哈尔滨市',
    amount: 40,
    term: 24,
    purpose: '扩建养鸡场，引进新品种',
    status: 'rejected',
    submitDate: '2024-01-05',
    approveDate: '2024-01-08',
    bankName: '中国建设银行',
    rejectReason: '提供的材料不完整，缺少养殖场营业执照'
  }
];

function getData(key, defaultValue) {
  const data = localStorage.getItem(key);
  if (data) {
    return JSON.parse(data);
  }
  return defaultValue;
}

function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initData() {
  if (!localStorage.getItem('loanProducts')) {
    setData('loanProducts', mockLoanProducts);
  }
  if (!localStorage.getItem('news')) {
    setData('news', mockNews);
  }
  if (!localStorage.getItem('bannerData')) {
    setData('bannerData', mockBannerData);
  }
  if (!localStorage.getItem('loanDemands')) {
    setData('loanDemands', mockLoanDemands);
  }
  setData('users', mockUsers);
  if (!localStorage.getItem('loanApplications')) {
    setData('loanApplications', mockLoanApplications);
  }
}

initData();
