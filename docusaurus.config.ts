import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'RootWiki',
  tagline: '至高权限的系统沉淀与硬核技术百科',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'ops', // Usually your GitHub org/user name.
  projectName: 'onlydocs', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/', // 启用纯文档 (Docs-only) 模式
        },
        blog: false, // 禁用默认的博客系统，用 docs 来记录工作日常
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'RootWiki',
      logo: {
        alt: 'RootWiki Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'knowledgeSidebar',
          position: 'left',
          label: '工作日志',
        },
        {
          type: 'dropdown',
          position: 'left',
          label: '运维自动化',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'pythonSidebar',
              label: 'Python 运维自动化',
            },
            {
              type: 'docSidebar',
              sidebarId: 'ansibleSidebar',
              label: 'Ansible 配置编排',
            },
            {
              type: 'docSidebar',
              sidebarId: 'terraformSidebar',
              label: 'Terraform 基础设施',
            },
          ],
        },
        {
          type: 'dropdown',
          position: 'left',
          label: '容器与编排',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'dockerSidebar',
              label: 'Docker 配置与命令',
            },
            {
              type: 'docSidebar',
              sidebarId: 'kubernetesSidebar',
              label: 'Kubernetes 运维命令',
            },
          ],
        },
        {
          type: 'dropdown',
          position: 'left',
          label: '监控与观测',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'prometheusSidebar',
              label: 'Prometheus 架构配置',
            },
            {
              type: 'docSidebar',
              sidebarId: 'grafanaSidebar',
              label: 'Grafana 看板设计',
            },
            {
              type: 'docSidebar',
              sidebarId: 'alertmanagerSidebar',
              label: 'Alertmanager 告警路由',
            },
            {
              type: 'docSidebar',
              sidebarId: 'nightingaleSidebar',
              label: '夜莺监控与告警',
            },
          ],
        },
        {
          type: 'dropdown',
          position: 'left',
          label: '数据与中间件',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'mysqlSidebar',
              label: 'MySQL 性能调优',
            },
            {
              type: 'docSidebar',
              sidebarId: 'redisSidebar',
              label: 'Redis 高可用维护',
            },
            {
              type: 'docSidebar',
              sidebarId: 'elasticsearchSidebar',
              label: 'Elasticsearch 分片维护',
            },
            {
              type: 'docSidebar',
              sidebarId: 'kafkaSidebar',
              label: 'Kafka 集群运维',
            },
          ],
        },
        {
          type: 'dropdown',
          position: 'left',
          label: 'CI/CD & GitOps',
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'gitlabSidebar',
              label: 'GitLab Runner 部署',
            },
            {
              type: 'docSidebar',
              sidebarId: 'jenkinsSidebar',
              label: 'Jenkins 声明式流水线',
            },
            {
              type: 'docSidebar',
              sidebarId: 'argocdSidebar',
              label: 'Argo CD GitOps 管理',
            },
            {
              type: 'docSidebar',
              sidebarId: 'argorolloutSidebar',
              label: 'Argo Rollouts 渐进交付',
            },
          ],
        },
        {
          to: '/nav',
          label: '常用导航',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '快速通道',
          items: [
            {
              label: '工作日志',
              to: '/knowledge/linuxmirrors',
            },
            {
              label: '运维自动化',
              to: '/automation/python/overview',
            },
            {
              label: '容器与编排',
              to: '/container/docker/overview',
            },
            {
              label: '监控与观测',
              to: '/monitor/prometheus',
            },
          ],
        },
        {
          title: '快速通道 2',
          items: [
            {
              label: '数据与中间件',
              to: '/data/mysql',
            },
            {
              label: 'CI/CD & GitOps',
              to: '/devops/gitlab',
            },
          ],
        },
        {
          title: '常用运维工具/社区',
          items: [
            {
              label: 'Kubernetes 官网',
              href: 'https://kubernetes.io/zh-cn/',
            },
            {
              label: 'Docusaurus 官网',
              href: 'https://docusaurus.io/',
            },
            {
              label: 'Linux 运维社区',
              href: 'https://linux.cn/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} RootWiki. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'bash',
        'docker',
        'go',
        'groovy',
        'ini',
        'json',
        'nginx',
        'promql',
        'properties',
        'python',
        'sql',
        'yaml'
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
