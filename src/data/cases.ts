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
      '面向企业提供电子合同签署、政务行业提供签章加解密等服务，' +
      '累计接入 30+ 项目，管理后台、门户端、微信小程序和 APP 四个终端协同。',
    tags: ['电子签署', 'SaaS 计费', '多终端'],
    cover: '/images/case1-cover.png',
    overview: { role: '产品经理', team: '研发 + 售前 + 法务', period: '2023.06 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台与规模',
        claim: '面向企业提供电子合同签署，政务行业提供签章加解密等服务，累计接入 30+ 项目。',
        detail:
          '管理后台、门户端、微信小程序和 APP 四个终端协同，' +
          '独立完成高保真原型与 PRD 输出，组织研发评审并推动需求落地。',
        figure: {
          title: '图位 · 平台多终端架构',
          desc: '四端协同的产品架构与数据流向。',
          img: '/images/case1-ref-arch.png',
        },
      },
      {
        no: '02',
        title: '核心模块',
        claim: '负责平台核心功能的产品设计：实名认证、电子签章、订单体系、扫码服务等模块。',
        detail:
          '梳理数字证书与密码服务的产品逻辑，将合规要求转化为可落地方案；' +
          '适配多种签署方式，推动核心模块逐版本迭代上线。',
        figure: {
          title: '图位 · 核心模块关系',
          desc: '实名认证/签章/订单/扫码等模块关系。',
          img: '/images/case1-modules.png',
        },
      },
      {
        no: '03',
        title: 'SaaS 计费体系',
        claim: '搭建 SaaS 计费模型（订单+账单+套餐三级架构），实现多租户差异化定价策略。',
        detail:
          '规划收费维度：数字证书授权、扫码加解密服务、签署文件次数等，' +
          '不同租户按需组合套餐，推动计费模块上线。',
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
        desc: '用户在 APP 完成线上电子签约，支持扫码签章、加解密等服务。',
        img: '/images/case1-app.png',
      },
      {
        title: '门户端',
        desc: '企业用户在电脑端发起签署任务、完成线上签约。',
        img: '/images/case1-portal.png',
      },
      {
        title: '超管后台',
        desc: '管理租户信息、套餐配置，统计订单、账单、用户等多维度数据。',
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
      '面向医院患者场景，解决知情同意书、手术同意书等医疗文书的电子签署需求。' +
      '集成 AI 笔迹识别功能，覆盖签名采集→签名验证→签名存证完整链路。',
    tags: ['医疗', 'AI 笔迹识别', '多终端'],
    cover: '/images/case2-cover.png',
    overview: { role: '产品经理', team: '研发 + 实施 + 医疗顾问', period: '2023.06 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景',
        claim: '解决知情同意书、手术同意书等医疗文书的电子签署需求，串联签名采集→验证→存证完整链路。',
        detail:
          '梳理完整业务链路：从 HIS 系统发起签署任务，到系统生成签署流程，' +
          '再到患者通过 APP/H5/小程序完成签署，形成端到端闭环。',
        figure: {
          title: '图位 · 医疗签署流程',
          desc: 'HIS 发起→生成流程→患者签署→存证闭环。',
          img: '/images/case2-flow.png',
        },
      },
      {
        no: '02',
        title: 'AI 笔迹识别',
        claim: '集成 AI 笔迹识别引擎，提取笔迹特征、分析书写轨迹，实现签名真伪鉴别。',
        detail:
          '签名采集后提取笔迹特征，与预留签名比对完成验证，确保签署人真实意愿；' +
          '产品作为标准化签署方案对外交付。',
        figure: {
          title: '图位 · 笔迹识别链路',
          desc: '采集→特征提取→比对→验证→存证。',
          img: '/images/case2-ai.png',
        },
      },
      {
        no: '03',
        title: '落地成效',
        claim: '产品已上线 10+ 医院投入使用，APP、小程序、管理后台三端产品形态。',
        detail:
          '搭建 APP 端、小程序端、管理后台三端产品形态，' +
          '作为公司标准化签署产品线之一对外交付。',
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
        desc: '供用户在手机、平板上查看签署任务，执行签署操作。',
        img: '/images/case2-app.png',
      },
      {
        title: '管理后台',
        desc: '管理平板激活信息、签署任务、签署方数据。',
        img: '/images/case2-admin.png',
      },
    ],
  },

  /* ────────────── case-3 · 业务受理平台 ────────────── */
  {
    slug: 'case-3',
    title: '业务受理平台 · 审核流转',
    domain: '实名认证 · 证书办理 · AI 预审',
    year: '2024.10',
    summary:
      '面向内部运营人员的业务受理系统，涵盖用户实名认证、证书业务办理、存证管理等功能；' +
      '接入 AI 预审能力，自动标记异常 case 转入人工队列，人工审核工作量降低 40%。',
    tags: ['业务受理', '审核流转', 'AI 预审'],
    cover: '/images/case3-cover.png',
    overview: { role: '产品经理', team: '研发 + 运营 + 业务', period: '2024.10 — 至今' },
    blocks: [
      {
        no: '01',
        title: '平台定位',
        claim: '面向内部运营人员，涵盖用户实名认证、证书业务办理、存证管理等功能。',
        detail:
          '设计审核流转机制，管理业务从审核中到审核完成的状态流转；' +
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
        claim: '接入 AI 预审，对申请材料做关键字段识别与格式校验，自动标记异常转入人工队列。',
        detail:
          'AI 自动识别异常后转入人工队列，人工审核工作量降低 40%；' +
          '设计开放 API 对接方案，支持第三方系统接入与服务调用。',
        figure: {
          title: '图位 · AI 预审流程',
          desc: '材料提交→AI 识别→异常标记→人工审核。',
          img: '/images/case3-ai.png',
        },
      },
      {
        no: '03',
        title: '开放对接',
        claim: '设计开放 API 对接方案，支持第三方系统接入与服务调用。',
        detail:
          '定义标准化 API 接口规范，支持第三方系统通过接口调用业务受理能力，' +
          '实现平台能力的对外输出。',
        figure: {
          title: '图位 · 开放对接架构',
          desc: 'API 对接/第三方接入/服务调用。',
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
      '针对公积金、金融等需要当面确认的业务场景，设计智慧双录面签系统；' +
      '同步采集音视频确保业务办理全程可追溯，满足监管合规要求。',
    tags: ['双录面签', '音视频', '合规存证'],
    cover: '/images/case4-cover.png',
    overview: { role: '产品经理', team: '研发 + 业务 + 合规', period: '2024 — 至今' },
    blocks: [
      {
        no: '01',
        title: '业务场景与合规要求',
        claim: '公积金贷款、金融产品销售等需要当面确认的业务场景，监管要求全程音视频留痕。',
        detail:
          '传统面签依赖纸质材料和人工记录，合规风险高且举证困难；' +
          '系统支持音视频同步采集、关键节点标注、电子签名确认，形成完整证据链。',
        figure: {
          title: '图位 · 面签双录流程',
          desc: '业务发起→身份核验→音视频采集→关键节点确认→电子签名→存证归档。',
          img: '/images/case4-flow.png',
        },
      },
      {
        no: '02',
        title: '产品方案设计',
        claim: '设计面签双录流程，串联身份核验、音视频采集、实时质检、电子签名与存证归档。',
        detail:
          '适配 PAD、手机、PC 多终端，关键业务节点自动打标，AI 质检标记异常片段；' +
          '签署完成后自动生成结构化存证文件，回传业务系统。',
        figure: {
          title: '图位 · 系统架构',
          desc: '终端采集层→实时处理层→存证归档层→业务对接层。',
          img: '/images/case4-arch.png',
        },
      },
      {
        no: '03',
        title: '落地成效',
        claim: '面签流程标准化，音视频全程留痕满足监管合规要求，关键节点自动标注减少人工复核。',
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
        desc: '供业务办理人员在 PAD/手机上执行面签双录，支持音视频同步采集与电子签名。',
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
