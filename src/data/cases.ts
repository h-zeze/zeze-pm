/**
 * 精选案例数据 —— 真实项目（2026-09 用户确认版）+ 预留位
 *
 * 案例与项目对应：
 *   case-1 → SAAS签约平台（电子签署 + SaaS 计费）
 *   case-2 → 手写签名系统（医疗场景 + AI 笔迹识别）
 *   case-3 → 业务受理平台（数据中台 + 审核流转 + AI 预审）
 *   case-4 → 智慧双录面签系统（公积金/金融面签 + 音视频双录）
 *   case-5 → 预留（待用户填充）
 *
 * 脱敏：不出现真实产品名、客户名、技术代号；
 * 叙事统一为「合规改造 / 监管整改要求」。
 *
 * 占位机制：预留案例 title 用 ph() 标记，组件渲染虚线框。
 *
 * 产品查看 tab：每个案例新增 productView 字段，包含终端截图+描述。
 */
import { ph } from '@/data/site';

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
    title: '某 SaaS 签约平台 · 电子签署与计费体系',
    domain: '电子签署 · SaaS · 企业级',
    year: '2023',
    summary:
      '从单一签署能力演进为完整签约平台，覆盖管理后台、门户、小程序、APP 四端协同，' +
      '累计接入 30+ 项目、服务 2000+ 企业客户；搭建订单+账单+套餐三级 SaaS 计费体系，支撑平台商业化变现。',
    tags: ['电子签署', 'SaaS 计费', '多终端'],
    cover: '/images/case1-cover.png',
    overview: { role: '产品经理', team: '研发 + 售前 + 法务', period: '2023.06 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台与规模',
        claim: '四端协同覆盖管理后台、门户、小程序、APP，累计接入 30+ 项目，服务 2000+ 企业客户。',
        detail:
          '从单一签署能力演进为完整签约平台，终端覆盖企业门户、运营后台、面向用户的 APP/小程序，' +
          '形成多端协同的签署链路；作为产品侧对接窗口，协调售前、法务、商务和业务团队的诉求。',
        figure: {
          title: '图位 · 平台多终端架构',
          desc: '四端协同的产品架构与数据流向。',
          img: '/images/case1-arch.png',
        },
      },
      {
        no: '02',
        title: '核心模块',
        claim: '将实名认证、电子签章、订单体系、扫码服务等核心模块串联为完整签署链路。',
        detail:
          '熟悉数字证书和密码服务底层逻辑，将合规要求转化为可落地的产品方案；' +
          '支持多种签署方式适配不同业务场景，制定迭代计划与需求优先级排序机制。',
        figure: {
          title: '图位 · 核心模块关系',
          desc: '实名认证/签章/订单/扫码等模块关系。',
          img: '/images/case1-modules.png',
        },
      },
      {
        no: '03',
        title: 'SaaS 计费体系',
        claim: '从 0 到 1 搭建订单+账单+套餐三级计费架构，支持多租户按需组合差异化定价。',
        detail:
          '规划差异化收费维度（数字证书授权、扫码加解密、签署文件次数），让不同租户按需组合；' +
          '支撑平台商业化变现，保障研发节奏稳定推进。',
        figure: {
          title: '图位 · 计费模型',
          desc: '订单/账单/套餐三级架构与收费维度。',
          img: '/images/case1-billing.png',
        },
      },
    ],
    productView: [
      {
        title: 'APP 端',
        desc: '供用户在 APP 完成线上电子签约，并在招投标行业可执行扫码签章、加解密等服务。',
        img: '/images/case1-app.png',
      },
      {
        title: '门户端',
        desc: '供企业电脑办公人员，可在电脑上发起签署任务、完成线上签约。',
        img: '/images/case1-portal.png',
      },
      {
        title: '超管后台',
        desc: '查看系统里全部数据，可配置租户信息、套餐信息和定制模块配置等，可统计订单、账单和用户等多维度数据。',
        img: '/images/case1-admin.png',
      },
    ],
  },

  /* ────────────── case-2 · 手写签名系统 ────────────── */
  {
    slug: 'case-2',
    title: '手写签名系统 · 医疗场景',
    domain: '医疗签署 · AI 笔迹识别',
    year: '2023',
    summary:
      '面向医院患者的知情同意书、手术同意书等医疗文书电子签署，集成 AI 笔迹识别引擎实现签名真伪鉴别；' +
      '产品已上线 10+ 医院，覆盖 APP、小程序、管理后台三端，作为公司标准化签署产品线对外交付。',
    tags: ['医疗', 'AI 笔迹识别', '多终端'],
    cover: '/images/case2-cover.png',
    overview: { role: '产品经理', team: '研发 + 实施 + 医疗顾问', period: '2023.06 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景',
        claim: '解决知情同意书、手术同意书等医疗文书的电子签署需求，覆盖签署采集→验证→存证完整链路。',
        detail:
          '从 HIS 系统发起签署任务，到系统生成签署流程，再到患者通过 APP/H5/小程序完成签署，形成端到端闭环；' +
          '作为产品侧对接窗口，协调研发、实施与医疗顾问团队。',
        figure: {
          title: '图位 · 医疗签署流程',
          desc: 'HIS 发起→生成流程→患者签署→存证闭环。',
          img: '/images/case2-flow.png',
        },
      },
      {
        no: '02',
        title: 'AI 笔迹识别',
        claim: '集成 AI 笔迹识别引擎，实现笔迹特征提取、书写轨迹分析与真伪鉴别。',
        detail:
          '签名采集后提取笔迹特征，与预留签名比对完成验证，确保签署人真实意愿；' +
          '作为公司标准化签署产品线之一对外交付。',
        figure: {
          title: '图位 · 笔迹识别链路',
          desc: '采集→特征提取→比对→验证→存证。',
          img: '/images/case2-ai.png',
        },
      },
      {
        no: '03',
        title: '落地成效',
        claim: '产品已上线 10+ 医院投入使用，覆盖 APP 端、小程序端、管理后台三端产品形态。',
        detail:
          '多端协同让院内签署流程从纸质走向电子化，签署效率显著提升；任职期间获年度优秀员工评定。',
        figure: {
          title: '图位 · 落地数据',
          desc: '医院上线数量与终端覆盖。',
          img: '/images/case2-data.png',
        },
      },
    ],
    productView: [
      {
        title: 'APP 端',
        desc: '提供给用户设备（手机、平板）安装使用，可查看对应的业务系统发起的签署任务，供医院、金融等行业执行签署操作。',
        img: '/images/case2-app.png',
      },
      {
        title: '管理后台',
        desc: '查看系统里全部数据，可配置平板激活信息、任务查看、签署方管理等数据。',
        img: '/images/case2-admin.png',
      },
    ],
  },

  /* ────────────── case-3 · 业务受理平台 ────────────── */
  {
    slug: 'case-3',
    title: '业务受理平台 · 数据中台',
    domain: '数据流转 · 审核流转 · AI 预审',
    year: '2022',
    summary:
      '面向内部运营的业务受理平台，覆盖用户实名认证、证书业务办理、存证管理全链路；' +
      '设计审核流转机制与电子档案规范，接入 AI 预审自动识别异常，人工审核工作量降低 40%。',
    tags: ['数据中台', '审核流转', 'AI 预审'],
    cover: '/images/case3-cover.png',
    overview: { role: '产品经理', team: '研发 + 运营 + 业务', period: '2022.06 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台定位',
        claim: '面向内部运营人员，覆盖用户实名认证、证书业务办理、存证管理等功能。',
        detail:
          '设计审核流转机制，覆盖业务审核中→审核完成的全生命周期状态管理；' +
          '基于合规性要求定义电子档案存储字段规范，确保业务操作数据真实可追溯。',
        figure: {
          title: '图位 · 平台功能架构',
          desc: '实名认证/证书办理/存证管理/审核流转。',
          img: '/images/case3-arch.png',
        },
      },
      {
        no: '02',
        title: 'AI 预审能力',
        claim: '接入 AI 预审能力，对申请材料进行关键字段识别与格式校验，自动标记异常 case 转入人工队列。',
        detail:
          'AI 自动识别异常后转入人工队列，人工审核工作量降低 40%；' +
          '同时设计开放 API 对接方案，支持第三方系统接入与服务调用。',
        figure: {
          title: '图位 · AI 预审流程',
          desc: '材料提交→AI 识别→异常标记→人工审核。',
          img: '/images/case3-ai.png',
        },
      },
      {
        no: '03',
        title: '数据中台经验',
        claim: '参与省级数据中台项目，对接 30+ 省级部门，统一归集分散数据资源、建立数据标准与共享机制。',
        detail:
          '协助调研梳理跨部门业务流程与数据需求，把分散在各业务系统的数据资源统一归集，' +
          '建立数据标准与共享机制；任职期间获年度优秀员工评定。',
        figure: {
          title: '图位 · 数据中台架构',
          desc: '部门对接/数据归集/标准与共享。',
          img: '/images/case3-datacenter.png',
        },
      },
    ],
  },

  /* ────────────── case-4 · 智慧双录面签系统（新增） ────────────── */
  {
    slug: 'case-4',
    title: '智慧双录面签系统 · 金融合规',
    domain: '双录面签 · 音视频采集 · 合规存证',
    year: '2024',
    summary:
      '面向公积金、金融等需要面对面确认的业务场景，设计智慧双录面签系统；' +
      '同步采集音视频确保业务办理全程可追溯，满足监管合规要求。',
    tags: ['双录面签', '音视频', '合规存证'],
    cover: '/images/case4-cover.png',
    overview: { role: '产品经理', team: '研发 + 业务 + 合规', period: '2024 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景与合规要求',
        claim: '公积金贷款、金融产品销售等需要面对面确认的业务场景，监管要求全程音视频留痕。',
        detail:
          '传统面签依赖纸质材料和人工记录，存在合规风险和举证困难；' +
          '系统需支持音视频同步采集、关键节点标注、电子签名确认，形成完整的证据链。',
        figure: {
          title: '图位 · 面签双录流程',
          desc: '业务发起→身份核验→音视频采集→关键节点确认→电子签名→存证归档。',
          img: '/images/case4-flow.png',
        },
      },
      {
        no: '02',
        title: '产品方案设计',
        claim: '设计端到端的面签双录流程，覆盖身份核验、音视频采集、实时质检、电子签名与存证归档。',
        detail:
          '支持多终端适配（PAD、手机、PC），关键业务节点自动打标，AI 辅助质检识别异常片段；' +
          '签署完成后自动生成结构化存证文件，对接业务系统回传。',
        figure: {
          title: '图位 · 系统架构',
          desc: '终端采集层→实时处理层→存证归档层→业务对接层。',
          img: '/images/case4-arch.png',
        },
      },
      {
        no: '03',
        title: '落地成效',
        claim: '面签流程标准化，合规风险显著降低，业务办理效率提升。',
        detail:
          '音视频全程留痕满足监管要求，关键节点自动标注减少人工复核工作量；' +
          '存证文件结构化归档，支持快速检索与举证。',
        figure: {
          title: '图位 · 落地数据',
          desc: '面签完成率、合规达标率、效率提升数据。',
          img: '/images/case4-data.png',
        },
      },
    ],
    productView: [
      {
        title: '面签终端',
        desc: '供业务办理人员在 PAD/手机上执行面签双录操作，支持音视频同步采集与电子签名。',
        img: '/images/case4-terminal.png',
      },
      {
        title: '管理后台',
        desc: '查看面签任务、质检结果、存证归档数据，支持检索与导出。',
        img: '/images/case4-admin.png',
      },
    ],
  },

  /* ────────────── case-5 · 预留 ────────────── */
  {
    slug: 'case-5',
    title: ph('案例五 · 待补充'),
    domain: '待补充',
    year: '待补充',
    summary: ph('案例五简介 · 待补充'),
    tags: ['待补充'],
    overview: { role: '待补充', team: '待补充', period: '待补充' },
    blocks: [],
  },
] as const;

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
