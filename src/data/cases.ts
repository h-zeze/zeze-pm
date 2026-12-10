/**
 * 精选案例数据 —— 真实项目（2026-09 用户确认版）
 *
 * 案例与项目对应：
 *   case-1 → SaaS 签约平台（电子签署 + SaaS 计费）
 *   case-2 → 手写签名系统（医疗场景 + AI 笔迹识别）
 *   case-3 → 业务受理平台（数据中台 + 审核流转 + AI 预审）
 *   case-4 → 智慧双录面签系统（公积金/金融面签 + 音视频双录）
 *   case-5 → 招投标扫码签章（新行业拓展 + 可配置接入）
 *
 * 脱敏：不出现真实产品名、客户名、技术代号；
 * 叙事统一为「合规改造 / 监管整改要求」。
 *
 * 文案口径：陈述背景、动作与结果；不使用口语化表述与行业套话。
 */
export interface CaseFigure {
  title: string;
  desc: string;
  img?: string;
}

export interface CaseBlock {
  no: string;
  title: string;
  claim: string;
  detail: string;
  figure: CaseFigure;
}

export interface ProductScreenshot {
  title: string;
  desc: string;
  img: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  domain: string;
  year: string;
  summary: string;
  tags: readonly string[];
  overview: { role: string; team: string; period: string };
  blocks: readonly CaseBlock[];
  cover?: string;
  productView?: readonly ProductScreenshot[];
}

export const caseStudies: readonly CaseStudy[] = [
  /* ────────────── case-1 · SaaS 签约平台 ────────────── */
  {
    slug: 'case-1',
    title: '企业级电子签署平台 · 签署能力与计费体系',
    domain: '电子签署 · SaaS · 企业级',
    year: '2023 — 至今',
    summary:
      '面向企业客户提供电子合同签署服务，面向政务场景提供签章与加解密服务，' +
      '累计接入 30 余个项目。管理后台、门户端、微信小程序与移动应用四端协同。',
    tags: ['电子签署', 'SaaS 计费', '多终端'],
    cover: '/images/case1-cover.png',
    overview: { role: '产品经理', team: '研发 · 售前 · 法务', period: '2023.05 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台定位与规模',
        claim:
          '面向企业客户提供电子合同签署，面向政务场景提供签章与加解密服务，累计接入 30 余个项目。',
        detail:
          '负责管理后台、门户端、微信小程序与移动应用四端的协同设计，' +
          '独立完成高保真原型与需求文档输出，组织研发评审并推动需求逐版本落地。',
        figure: {
          title: '平台多终端架构',
          desc: '四端协同的产品架构与数据流向。',
          img: '/images/case1-ref-arch.png',
        },
      },
      {
        no: '02',
        title: '核心模块设计',
        claim:
          '承担实名认证、电子签章、订单体系、扫码服务与运营后台计费配置等核心模块的产品设计。',
        detail:
          '梳理数字证书与密码服务的产品逻辑，将合规要求转化为可落地的产品方案；' +
          '适配多种签署方式，推动核心模块分版本迭代上线。',
        figure: {
          title: '核心模块关系',
          desc: '实名认证、签章、订单与扫码等模块的依赖关系。',
          img: '/images/case1-modules.png',
        },
      },
      {
        no: '03',
        title: 'SaaS 计费体系',
        claim: '构建订单、账单与套餐三级计费架构，支持多租户差异化定价。',
        detail:
          '规划收费维度，涵盖数字证书授权、扫码加解密服务与签署文件次数；' +
          '不同租户按需组合套餐，并推动计费模块按期上线。',
        figure: {
          title: '计费模型',
          desc: '订单、账单与套餐三级架构及收费维度划分。',
          img: '/images/case1-billing.png',
        },
      },
    ],
    productView: [
      {
        title: '移动应用端',
        desc: '用户通过移动应用完成线上电子签约，支持扫码签章与加解密服务。',
        img: '/images/case1-app.png',
      },
      {
        title: '门户端',
        desc: '企业用户在电脑端发起签署任务并完成线上签约。',
        img: '/images/case1-portal.png',
      },
      {
        title: '运营后台',
        desc: '管理租户信息与套餐配置，统计订单、账单、用户等多维度数据。',
        img: '/images/case1-admin.png',
      },
    ],
  },

  /* ────────────── case-2 · 手写签名系统 ────────────── */
  {
    slug: 'case-2',
    title: '医疗文书签署系统 · AI 笔迹识别',
    domain: '医疗签署 · AI 笔迹识别',
    year: '2023 — 至今',
    summary:
      '面向医院患者签署场景，解决知情同意书、手术同意书等医疗文书的电子签署需求，' +
      '集成 AI 笔迹识别能力，覆盖签名采集、验证与存证的完整链路。',
    tags: ['医疗', 'AI 笔迹识别', '多终端'],
    cover: '/images/case2-cover.png',
    overview: { role: '产品经理', team: '研发 · 实施 · 医疗顾问', period: '2023.05 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景',
        claim:
          '解决知情同意书、手术同意书等医疗文书的电子签署需求，串联签名采集、验证与存证完整链路。',
        detail:
          '梳理端到端业务链路：由医院信息系统发起签署任务，系统生成签署流程，' +
          '患者通过移动应用、H5 或小程序完成签署，形成闭环。',
        figure: {
          title: '医疗签署流程',
          desc: '医院信息系统发起、流程生成、患者签署与存证归档的闭环链路。',
          img: '/images/case2-flow.png',
        },
      },
      {
        no: '02',
        title: 'AI 笔迹识别',
        claim: '集成 AI 笔迹识别引擎，提取笔迹特征并分析书写轨迹，实现签名真伪鉴别。',
        detail:
          '签名采集后提取笔迹特征，与预留签名比对完成验证，确保签署行为反映本人真实意愿；' +
          '产品作为标准化签署方案对外交付。',
        figure: {
          title: '笔迹识别链路',
          desc: '采集、特征提取、比对、验证与存证的处理链路。',
          img: '/images/case2-ai.png',
        },
      },
      {
        no: '03',
        title: '落地情况',
        claim: '已在 10 家以上医院投入使用，形成移动应用、小程序与管理后台三端产品形态。',
        detail:
          '搭建移动应用端、小程序端与管理后台三端产品形态，' +
          '作为标准化签署产品线之一对外交付。',
        figure: {
          title: '落地数据',
          desc: '医院上线数量与终端覆盖情况。',
          img: '/images/case2-data.png',
        },
      },
    ],
    productView: [
      {
        title: '移动应用端',
        desc: '供用户在手机与平板上查看签署任务并执行签署操作。',
        img: '/images/case2-app.png',
      },
      {
        title: '管理后台',
        desc: '管理设备激活信息、签署任务与签署方数据。',
        img: '/images/case2-admin.png',
      },
    ],
  },

  /* ────────────── case-3 · 业务受理平台 ────────────── */
  {
    slug: 'case-3',
    title: '业务受理平台 · 审核流转与 AI 预审',
    domain: '实名认证 · 证书办理 · AI 预审',
    year: '2024.10 — 至今',
    summary:
      '面向内部运营人员的业务受理系统，涵盖用户实名认证、证书业务办理与存证管理；' +
      '接入 AI 预审能力，自动标记异常材料并转入人工队列，人工审核工作量下降约 40%。',
    tags: ['业务受理', '审核流转', 'AI 预审'],
    cover: '/images/case3-cover.png',
    overview: { role: '产品经理', team: '研发 · 运营 · 业务', period: '2024.10 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台定位',
        claim: '面向内部运营人员，涵盖用户实名认证、证书业务办理与存证管理等功能。',
        detail:
          '设计审核流转机制，管理业务自提交、审核中至审核完成的状态流转；' +
          '依据合规要求定义电子档案的存储字段规范，确保业务操作数据真实可追溯。',
        figure: {
          title: '平台功能架构',
          desc: '实名认证、证书办理、存证管理与审核流转的功能划分。',
          img: '/images/case3-arch.png',
        },
      },
      {
        no: '02',
        title: 'AI 预审能力',
        claim:
          '接入 AI 预审，对申请材料执行关键字段识别与格式校验，自动标记异常并转入人工队列。',
        detail:
          '异常材料由 AI 自动识别后转入人工队列，人工审核工作量下降约 40%；' +
          '同期设计开放接口对接方案，支持第三方系统接入与服务调用。',
        figure: {
          title: 'AI 预审流程',
          desc: '材料提交、AI 识别、异常标记与人工审核的处理顺序。',
          img: '/images/case3-ai.png',
        },
      },
      {
        no: '03',
        title: '开放对接',
        claim: '设计开放接口对接方案，支持第三方系统接入与服务调用。',
        detail:
          '定义标准化接口规范，支持第三方系统通过接口调用业务受理能力，' +
          '实现平台能力的对外输出。',
        figure: {
          title: '开放对接架构',
          desc: '接口对接、第三方接入与服务调用的架构分层。',
          img: '/images/case3-datacenter.png',
        },
      },
    ],
  },

  /* ────────────── case-4 · 智慧双录面签系统 ────────────── */
  {
    slug: 'case-4',
    title: '智慧双录面签系统 · 金融合规场景',
    domain: '双录面签 · 音视频采集 · 合规存证',
    year: '2024 — 至今',
    summary:
      '针对公积金与金融业务中需当面确认的场景设计智慧双录面签系统，' +
      '同步采集音视频以确保业务办理全程可追溯，满足监管合规要求。',
    tags: ['双录面签', '音视频', '合规存证'],
    cover: '/images/case4-cover.png',
    overview: { role: '产品经理', team: '研发 · 业务 · 合规', period: '2024 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景与合规要求',
        claim: '公积金贷款、金融产品销售等需当面确认的场景，监管要求全程音视频留痕。',
        detail:
          '传统面签依赖纸质材料与人工记录，合规风险较高且举证困难；' +
          '系统支持音视频同步采集、关键节点标注与电子签名确认，形成完整证据链。',
        figure: {
          title: '面签双录流程',
          desc: '业务发起、身份核验、音视频采集、节点确认、电子签名与存证归档。',
          img: '/images/case4-flow.png',
        },
      },
      {
        no: '02',
        title: '产品方案设计',
        claim: '设计面签双录流程，串联身份核验、音视频采集、实时质检、电子签名与存证归档。',
        detail:
          '适配平板、手机与电脑多终端，关键业务节点自动打标，质检环节标记异常片段；' +
          '签署完成后自动生成结构化存证文件并回传业务系统。',
        figure: {
          title: '系统架构',
          desc: '终端采集、实时处理、存证归档与业务对接的分层结构。',
          img: '/images/case4-arch.png',
        },
      },
      {
        no: '03',
        title: '落地情况',
        claim: '面签流程标准化，音视频全程留痕满足监管要求，关键节点自动标注减少人工复核。',
        detail:
          '音视频全程留痕满足监管要求，关键节点自动标注降低人工复核工作量；' +
          '存证文件结构化归档，支持快速检索与举证。',
        figure: {
          title: '落地数据',
          desc: '面签完成率、合规达标率与效率提升情况。',
          img: '/images/case4-data.png',
        },
      },
    ],
    productView: [
      {
        title: '面签终端',
        desc: '供业务办理人员在平板或手机上执行面签双录，支持音视频同步采集与电子签名。',
        img: '/images/case4-terminal.png',
      },
      {
        title: '管理后台',
        desc: '查看面签任务、质检结果与存证归档数据，支持检索与导出。',
        img: '/images/case4-admin.png',
      },
    ],
  },

  /* ────────────── case-5 · 招投标扫码签章 ────────────── */
  {
    slug: 'case-5',
    title: '招投标扫码签章 · 行业快速接入',
    domain: '招投标 · 扫码签章 · 外部系统对接',
    year: '2023 — 至今',
    summary:
      '将电子签署能力拓展至招投标场景，支持标书加密解密与扫码签署；' +
      '新行业接入由定制开发转为后台配置，当日即可上线。',
    tags: ['招投标', '扫码签章', '快速接入'],
    cover: '/images/case1-cover.png',
    overview: { role: '产品经理', team: '研发 · 商务 · 法务', period: '2023.05 — 至今' },
    blocks: [
      {
        no: '01',
        title: '行业拓展难点',
        claim:
          '招投标场景要求标书加密解密与扫码签署，传统定制开发周期长，每个行业均需重复开发。',
        detail:
          '梳理标书加密、解密与扫码签署的完整链路，' +
          '将行业差异抽象为可配置项，避免为新行业重复定制。',
        figure: {
          title: '招投标签署链路',
          desc: '标书加密、扫码签署、解密与外部系统回传的链路。',
        },
      },
      {
        no: '02',
        title: '可配置方案',
        claim: '设计扫码签章与扫码加解密服务，对接外部业务系统，将行业差异沉淀为后台配置。',
        detail:
          '定义标准接口与配置规则，新行业接入不再逐单定制，' +
          '由后台配置即可完成，交付成本显著下降。',
        figure: {
          title: '可配置接入架构',
          desc: '行业配置、扫码服务、签署与加解密、外部系统对接的分层结构。',
        },
      },
      {
        no: '03',
        title: '落地情况',
        claim: '已在招投标场景落地，新行业接入由定制开发转为后台配置，当日即可上线。',
        detail:
          '方案验证了计费体系与签署能力的可复用性，' +
          '为新行业拓展提供可复制的产品化路径。',
        figure: {
          title: '落地成效',
          desc: '招投标场景落地情况与接入效率提升。',
        },
      },
    ],
  },
] as const;

/**
 * 展示排序：流程自动化与审核中台优先，其次平台型项目。
 * 单一数据源仍为 caseStudies，此处仅给出对外展示顺序。
 */
const FEATURED_ORDER = ['case-3', 'case-1', 'case-4', 'case-2', 'case-5'] as const;

export const featuredCaseStudies: readonly CaseStudy[] = [...FEATURED_ORDER]
  .map((slug) => caseStudies.find((c) => c.slug === slug))
  .filter((c): c is CaseStudy => Boolean(c));

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
