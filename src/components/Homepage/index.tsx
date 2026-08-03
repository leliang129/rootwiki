import React from 'react';
import Link from '@docusaurus/Link';
import {
  ChartNoAxesCombined,
  ChevronRight,
  Boxes,
  ExternalLink,
  FileCode2,
  GitBranch,
  Network,
  RotateCcw,
  Search,
  Terminal,
  TriangleAlert,
} from 'lucide-react';
import type {LucideIcon} from 'lucide-react';
import styles from './styles.module.css';

type Technology = {
  name: string;
  icon: string;
  to: string;
};

type QuickLink = {
  title: string;
  description: string;
  to: string;
  icon: LucideIcon;
  tone: 'orange' | 'teal' | 'blue';
};

type Sop = {
  title: string;
  description: string;
  code: string;
  highlights: string[];
  to: string;
  icon: LucideIcon;
  tone: 'red' | 'blue' | 'green';
};

const technologies: Technology[] = [
  {name: 'Kubernetes', icon: 'kubernetes', to: '/container/kubernetes/k8s-cheatsheet'},
  {name: 'Prometheus', icon: 'prometheus', to: '/monitor/prometheus'},
  {name: 'Grafana', icon: 'grafana', to: '/monitor/grafana'},
  {name: 'Alertmanager', icon: 'prometheus', to: '/monitor/alertmanager'},
  {name: 'Docker', icon: 'docker', to: '/container/docker/overview'},
  {name: 'Argo CD', icon: 'argo', to: '/devops/argocd/gitops-application'},
  {name: 'Argo Rollouts', icon: 'argo', to: '/devops/argorollout/progressive-delivery'},
  {name: 'MySQL', icon: 'mysql', to: '/middleware/mysql'},
  {name: 'Elasticsearch', icon: 'elasticsearch', to: '/middleware/elasticsearch'},
  {name: 'Redis', icon: 'redis', to: '/middleware/redis/basics'},
  {name: 'Kafka', icon: 'apachekafka', to: '/middleware/kafka'},
  {name: 'GitLab', icon: 'gitlab', to: '/devops/gitlab/introduction'},
];

const quickLinks: QuickLink[] = [
  {
    title: 'Grafana 看板',
    description: '指标体系、看板设计与大屏展示',
    to: '/monitor/grafana',
    icon: ChartNoAxesCombined,
    tone: 'orange',
  },
  {
    title: 'Argo CD 交付发布',
    description: '声明式 GitOps 应用管理实践',
    to: '/devops/argocd/gitops-application',
    icon: GitBranch,
    tone: 'orange',
  },
  {
    title: 'Elasticsearch 维护',
    description: '分片机制与集群日常运维',
    to: '/middleware/elasticsearch',
    icon: Search,
    tone: 'teal',
  },
  {
    title: 'Kubernetes 命令速查',
    description: '集群巡检、排障与日常操作命令',
    to: '/container/kubernetes/k8s-cheatsheet',
    icon: Terminal,
    tone: 'blue',
  },
];

const sops: Sop[] = [
  {
    title: 'Docker 故障诊断',
    description: '容器启动、网络、存储与运行异常的排查路径。',
    code: 'SOP-CONTAINER-09',
    highlights: ['运行状态', '网络连通', '存储挂载'],
    to: '/container/docker/troubleshooting',
    icon: TriangleAlert,
    tone: 'red',
  },
  {
    title: 'Redis 高可用与故障处理',
    description: '主从复制、Sentinel、Cluster 的运维与恢复操作。',
    code: 'SOP-DATA-06',
    highlights: ['主从复制', 'Sentinel', '故障切换'],
    to: '/middleware/redis/replication-sentinel',
    icon: Network,
    tone: 'blue',
  },
  {
    title: 'GitLab 备份与恢复',
    description: '备份策略、恢复验证与生产变更注意事项。',
    code: 'SOP-DELIVERY-08',
    highlights: ['备份校验', '恢复演练', '变更回滚'],
    to: '/devops/gitlab/backup-recovery',
    icon: RotateCcw,
    tone: 'green',
  },
];

export default function Homepage(): React.JSX.Element {
  return (
    <div className={`${styles.homepage} homepage-root`}>
      <div className={styles.main}>
        <section className={styles.banner} aria-labelledby="homepage-title">
          <div className={styles.bannerCopy}>
            <h1 id="homepage-title">SRE 平台工程与云原生技术文档</h1>
            <p>
              提供 Kubernetes 集群架构、Prometheus 监控告警、GitOps 持续交付以及基础设施的运维文档、
              故障处理手册和常用工具入口。
            </p>
          </div>
          <Boxes className={styles.bannerIcon} aria-hidden="true" strokeWidth={1} />
        </section>

        <section id="tech-stack" className={styles.section} aria-labelledby="tech-stack-title">
          <div className={styles.sectionHead}>
            <h2 id="tech-stack-title">
              <Boxes aria-hidden="true" size={18} strokeWidth={2} />
              技术栈生态矩阵
            </h2>
          </div>
          <div className={styles.stackPanel}>
            <div className={styles.techGrid}>
              {technologies.map((item) => (
                <Link key={item.name} className={styles.techItem} to={item.to}>
                  <img
                    src={`https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/${item.icon}.svg`}
                    alt=""
                    width="32"
                    height="32"
                    loading="lazy"
                  />
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="quick-tools" className={styles.section} aria-labelledby="quick-tools-title">
          <div className={styles.sectionHead}>
            <h2 id="quick-tools-title">
              <ExternalLink aria-hidden="true" size={17} strokeWidth={2} />
              快速控制台直达
            </h2>
          </div>
          <div className={styles.quickGrid}>
            {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link key={item.to} className={`${styles.quickCard} ${styles[item.tone]}`} to={item.to}>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </span>
                    <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
                  </Link>
                );
            })}
          </div>
        </section>

        <section id="sop-docs" className={styles.section} aria-labelledby="sop-title">
          <div className={styles.sectionHead}>
            <h2 id="sop-title">
              <FileCode2 aria-hidden="true" size={18} strokeWidth={2} />
              运维 SOP & 知识库文档
            </h2>
          </div>
          <div className={styles.sopList}>
            {sops.map((item) => {
                const Icon = item.icon;

                return (
                  <Link key={item.to} className={styles.sopItem} data-tone={item.tone} to={item.to}>
                    <span className={`${styles.sopIcon} ${styles[item.tone]}`} aria-hidden="true">
                      <Icon size={19} strokeWidth={1.9} />
                    </span>
                    <span className={styles.sopCopy}>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                      <span className={styles.sopHighlights} aria-label="关键检查项">
                        {item.highlights.map((highlight) => (
                          <span key={highlight}>{highlight}</span>
                        ))}
                      </span>
                      <code>{item.code}</code>
                    </span>
                    <ChevronRight className={styles.sopArrow} aria-hidden="true" size={18} strokeWidth={2} />
                  </Link>
                );
            })}
          </div>
        </section>
      </div>

      <footer className={styles.pageFooter}>
        <div className={styles.footerInner}>
          <span>Copyright © {new Date().getFullYear()} 有用的内容.</span>
          <nav aria-label="首页页脚导航">
            <Link to="/knowledge/linuxmirrors">工作日志</Link>
            <Link to="/devops/gitlab/introduction">交付手册</Link>
            <Link to="/nav">常用导航</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
