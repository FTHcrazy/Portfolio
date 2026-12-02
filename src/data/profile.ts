import type { Lang } from '../i18n/ui';

/**
 * 个人资料 —— **唯一编辑点**。
 *
 * 姓名、角色、一句话定位、城市、邮箱、社交链接、技能、经历、简历段落都在这里，
 * 中英文各一份。改完保存即全站生效（页头 / 首页 Hero / 关于页 / 页脚 / meta 描述）。
 *
 * 内容依据本人简历（7 年前端开发经验、Electron 桌面端方向），不是占位假数据。
 * 不要把这些内容写回 `src/i18n/ui.ts` —— 那里只放界面文案。
 */

export interface SocialLink {
  /** 展示名，例如 `GitHub` */
  label: string;
  /** 账号或地址的简短展示形式 */
  handle: string;
  /** 完整外链，必须以 http(s):// 开头 */
  href: string;
}

export interface SkillGroup {
  /** 分组名，例如 `前端` / `Frontend` */
  label: string;
  items: string[];
}

export interface TimelineEntry {
  /** 年份或区间，例如 `2023 — 至今` */
  period: string;
  title: string;
  org: string;
  description: string;
}

export interface ProfileCopy {
  name: string;
  role: string;
  /** 用于 `<meta name="description">` 与 og:description */
  metaDescription: string;
  /** 首页 Hero 的一句话定位，控制在 46 个字符宽以内会更好排 */
  tagline: string;
  location: string;
  /** 当前状态，例如「目前接受 2026 年 Q2 的合作」 */
  status: string;
  /** 首页 03 / ABOUT 区块用的两段短 bio */
  shortBio: string[];
  /** 关于页用的多段 bio */
  bio: string[];
  skills: SkillGroup[];
  timeline: TimelineEntry[];
}

export interface ProfileData {
  email: string;
  /** 最后更新日期，ISO 格式 `YYYY-MM-DD` */
  lastUpdated: string;
  socials: SocialLink[];
  copy: Record<Lang, ProfileCopy>;
}

export const profile: ProfileData = {
  email: '3082988914@qq.com',
  lastUpdated: '2026-11-28',
  // 简历中没有公开的 GitHub / 博客 / LinkedIn，留空比放假链接更诚实。
  socials: [],
  copy: {
    zh: {
      name: '方铁汉',
      role: '前端开发工程师',
      metaDescription:
        '方铁汉的作品集：7 年前端开发经验，React、Vue、TypeScript 与 Electron 桌面端，做过多进程通信、窗口管理与性能优化。',
      tagline: '我做前端。把复杂的业务做进稳定的界面，桌面端和移动端都做。',
      location: '杭州',
      status: '7 年前端开发经验 · 求职方向：前端为主，客户端亦可',
      shortBio: [
        '7 年前端开发经验，做过 React、Vue、TypeScript 项目，也在 Electron 桌面端待了很多年：多进程通信、窗口管理、性能优化、自动更新都亲手做过。',
        '参与过音视频、IM、会议系统，也做过移动端 H5、小程序与 Hybrid App。习惯把重复的东西沉淀成组件库和规范，让后面的交付更稳。',
      ],
      bio: [
        '我叫方铁汉，做前端开发，7 年经验。从 React、Vue 到 TypeScript，从 Web 到 Electron 桌面端，也用 React + Ionic 在壹向做过移动点餐与门店经营应用，项目落地这件事我一直在一线。',
        '在桌面端，我做过智能客服机器人客户端和 welink 企业办公客户端：搭过多窗口通信架构与窗口池，把客户端安装包体积压掉约一半，也处理过多屏、多 DPI 下的布局错乱。IPC 通信、Node FFI 对接 C++、插件化与升级模块都实际做过。',
        '业务上覆盖点餐 POS、小程序、会员与权限系统、客服营销后台，以及音视频与会议场景。我习惯把重复的部分收成组件库与规范，配合 Git / CI-CD 把交付做得稳一点。技术栈之外，我也在用 AI 辅助写代码，关注 AI 工作流。',
      ],
      skills: [
        { label: '前端', items: ['React', 'Vue', 'TypeScript', 'JavaScript', 'GraphQL', 'Ajax'] },
        {
          label: '桌面端',
          items: ['Electron', 'Node.js', '多进程通信', '窗口管理', '自动更新', 'Node FFI'],
        },
        { label: '工程化', items: ['Webpack', 'Vite', 'Git / CI-CD', '组件库', '权限系统', '代码规范'] },
        {
          label: '业务与移动端',
          items: ['Ionic', 'Capacitor', 'Ant Design', 'Element UI', 'Vant', '小程序 / Hybrid App'],
        },
      ],
      timeline: [
        {
          period: '2024.07 — 2026.03',
          title: '前端开发工程师',
          org: '杭州壹向科技有限公司',
          description:
            '负责移动点餐系统、POS 系统与小程序点单平台；用 React + Ionic + GraphQL 做门店经营管理，维护统一权限 SDK 与 MQTT / NOVU 消息通知。搭建公共组件库、优化打包体积，并完成登录、员工、设置等核心模块迁移。',
        },
        {
          period: '2022.03 — 2024.06',
          title: 'Electron 客户端开发工程师',
          org: '上海乐言科技股份有限公司',
          description:
            '独立负责智能客服机器人 Electron 客户端的研发与维护，搭建多窗口通信架构与窗口池；客户端安装包体积下降约 50%，并持续优化消息列表与会议弹幕列表的体验。',
        },
        {
          period: '2021.03 — 2022.03',
          title: 'Electron 客户端开发工程师',
          org: '杭州中软',
          description:
            '参与 welink 企业办公 PC 客户端开发，负责登录、反馈、设置、隐私等模块及 Electron IPC 通信与公共能力支持；用 Node FFI 对接 C++ 模块，修复多屏切换时的布局错乱。',
        },
        {
          period: '2019.05 — 2021.03',
          title: '前端开发工程师',
          org: '浙江智咖互联网科技有限公司',
          description:
            '用 Vue 技术栈开发家政服务、客户管理与地方新闻类移动应用，负责权限模块、路由懒加载与组件抽离，优化数据响应速度。',
        },
        {
          period: '2015 — 2019',
          title: '本科 · 物流管理',
          org: '湖北汽车工业学院',
          description: '大学英语四级（CET-4）、六级（CET-6）。',
        },
      ],
    },
    en: {
      name: 'Fang Tiehan',
      role: 'Frontend Engineer',
      metaDescription:
        'Portfolio of Fang Tiehan, a frontend engineer with 7 years of experience in React, Vue, TypeScript and Electron desktop apps, including IPC, window management and performance tuning.',
      tagline: 'I build frontends. Complex business logic into stable interfaces — desktop and mobile.',
      location: 'Hangzhou, CN',
      status: '7 years in frontend · Open to frontend (primary) and client-side roles',
      shortBio: [
        'Seven years in frontend: React, Vue and TypeScript projects, plus many years on Electron desktop apps — IPC, window management, performance tuning and auto-update all hands-on.',
        'I have worked on audio/video, IM and meeting systems, as well as mobile H5, mini programs and hybrid apps. I like turning repeated work into component libraries and conventions so delivery stays steady.',
      ],
      bio: [
        'I am Fang Tiehan, a frontend engineer with seven years of experience. From React, Vue and TypeScript to web, Electron desktop apps, and the React + Ionic mobile ordering apps I built at Yixiang, I have stayed close to shipping.',
        'On the desktop side I built an AI customer-service robot client and the welink enterprise PC client: a multi-window messaging architecture with a window pool, and a roughly 50% cut in installer size. I also fixed layout breakage across monitors and DPI settings, and worked hands-on with IPC, Node FFI to C++, plugin architecture and updaters.',
        'The business side spans POS ordering, mini programs, membership and permissions, support-marketing dashboards, and audio/video and meeting scenarios. I tend to fold repetition into component libraries and conventions, and lean on Git and CI/CD to keep delivery predictable. I also use AI-assisted coding and follow AI workflows.',
      ],
      skills: [
        { label: 'Frontend', items: ['React', 'Vue', 'TypeScript', 'JavaScript', 'GraphQL', 'Ajax'] },
        {
          label: 'Desktop',
          items: ['Electron', 'Node.js', 'IPC', 'Window management', 'Auto-update', 'Node FFI'],
        },
        {
          label: 'Engineering',
          items: ['Webpack', 'Vite', 'Git / CI-CD', 'Component libraries', 'Permissions', 'Code standards'],
        },
        {
          label: 'Product & mobile',
          items: ['Ionic', 'Capacitor', 'Ant Design', 'Element UI', 'Vant', 'Mini programs / Hybrid'],
        },
      ],
      timeline: [
        {
          period: '2024.07 — 2026.03',
          title: 'Frontend Engineer',
          org: 'Hangzhou Yixiang Technology',
          description:
            'Built mobile ordering, POS and mini-program ordering systems; React + Ionic + GraphQL store-management apps, a shared permissions SDK and MQTT / NOVU messaging. Set up a shared component library, cut bundle size and migrated core modules such as login, staff and settings.',
        },
        {
          period: '2022.03 — 2024.06',
          title: 'Electron Client Engineer',
          org: 'Shanghai Leyan Technology',
          description:
            'Owned the Electron client for an AI customer-service robot, building a multi-window IPC architecture and window pool. Cut installer size by about 50% and improved message-list and meeting-danmaku performance.',
        },
        {
          period: '2021.03 — 2022.03',
          title: 'Electron Client Engineer',
          org: 'Hangzhou Zhongruan',
          description:
            'Worked on the welink enterprise PC client: login, feedback, settings and privacy modules, plus Electron IPC and shared capabilities. Bridged C++ modules through Node FFI and fixed layout breakage across multi-monitor setups.',
        },
        {
          period: '2019.05 — 2021.03',
          title: 'Frontend Engineer',
          org: 'Zhejiang Zhika Internet Technology',
          description:
            'Built mobile web apps for home services, customer management and local news with Vue, owning the permissions module, route lazy-loading and component extraction to improve response times.',
        },
        {
          period: '2015 — 2019',
          title: 'BA, Logistics Management',
          org: 'Hubei University of Automotive Technology',
          description: 'College English Test Band 4 and Band 6 (CET-4, CET-6).',
        },
      ],
    },
  },
};

/** 按语言取一份资料副本。 */
export function getProfile(lang: Lang): ProfileCopy {
  return profile.copy[lang];
}

/** 邮箱的 `mailto:` 链接（不拼接 base，属于外部协议）。 */
export function mailtoHref(subject?: string): string {
  const base = `mailto:${profile.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

/** 按语言格式化「最后更新」日期，例如 `2026年1月18日` / `18 Jan 2026`。 */
export function formatLastUpdated(lang: Lang): string {
  const date = new Date(`${profile.lastUpdated}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) {
    return profile.lastUpdated;
  }
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: lang === 'zh' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
