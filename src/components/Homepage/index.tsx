import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type IconName =
  | 'book'
  | 'terminal'
  | 'cube'
  | 'pulse'
  | 'database'
  | 'git'
  | 'arrow'
  | 'search'
  | 'chevrons';

type Category = {
  title: string;
  description: string;
  to: string;
  icon: IconName;
  count: string;
};

const categories: Category[] = [
  {
    title: '工作日志',
    description: '换源、NVM、uv、tcpdump、nsenter 等工具速查',
    to: '/knowledge/linuxmirrors',
    icon: 'book',
    count: '06',
  },
  {
    title: '运维自动化',
    description: 'Python、Ansible、Terraform 自动化工程',
    to: '/automation/python/overview',
    icon: 'terminal',
    count: '03',
  },
  {
    title: '容器与编排',
    description: 'Docker 与 Kubernetes 构建、网络、排障',
    to: '/container/docker/overview',
    icon: 'cube',
    count: '02',
  },
  {
    title: '监控与观测',
    description: 'Prometheus、Grafana、Alertmanager、夜莺',
    to: '/monitor/prometheus',
    icon: 'pulse',
    count: '04',
  },
  {
    title: '数据与中间件',
    description: 'MySQL、Redis、ES、Kafka 运维调优',
    to: '/data/mysql',
    icon: 'database',
    count: '04',
  },
  {
    title: 'CI/CD & GitOps',
    description: 'GitLab 手册、Jenkins、Argo CD / Rollouts',
    to: '/devops/gitlab/overview',
    icon: 'git',
    count: '04',
  },
];

const paths = [
  {
    step: '01',
    title: 'Python 运维自动化',
    hint: '从零到平台脚本',
    to: '/automation/python/overview',
  },
  {
    step: '02',
    title: 'Docker 生产实践',
    hint: '镜像、网络与存储',
    to: '/container/docker/overview',
  },
  {
    step: '03',
    title: 'Prometheus 监控',
    hint: '指标、看板与告警',
    to: '/monitor/prometheus',
  },
];

const shellNav = [
  {label: '工作日志', active: false},
  {label: '运维自动化', active: false},
  {label: '容器与编排', active: true},
  {label: '监控与观测', active: false},
  {label: '数据与中间件', active: false},
  {label: 'CI/CD & GitOps', active: false},
];

function Icon({name}: {name: IconName}): React.JSX.Element {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.75,
  };

  const pathsMap: Record<IconName, React.JSX.Element> = {
    book: (
      <>
        <path {...common} d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
        <path {...common} d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
      </>
    ),
    terminal: (
      <>
        <path {...common} d="m5 7 4 4-4 4" />
        <path {...common} d="M12 15h7" />
        <rect {...common} x="3" y="3" width="18" height="18" rx="2" />
      </>
    ),
    cube: (
      <>
        <path {...common} d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path {...common} d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </>
    ),
    pulse: (
      <>
        <path {...common} d="M3 12h4l2.2-5 4 10 2.2-5H21" />
        <path {...common} d="M4 4v16M20 4v16" />
      </>
    ),
    database: (
      <>
        <ellipse {...common} cx="12" cy="5" rx="8" ry="3" />
        <path {...common} d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
      </>
    ),
    git: (
      <>
        <circle {...common} cx="6" cy="6" r="2" />
        <circle {...common} cx="18" cy="18" r="2" />
        <circle {...common} cx="18" cy="6" r="2" />
        <path {...common} d="M8 6h4a6 6 0 0 1 6 6v4M8 6v12a6 6 0 0 0 6 0" />
      </>
    ),
    arrow: (
      <>
        <path {...common} d="M5 12h14" />
        <path {...common} d="m13 6 6 6-6 6" />
      </>
    ),
    search: (
      <>
        <circle {...common} cx="11" cy="11" r="7" />
        <path {...common} d="m20 20-3.5-3.5" />
      </>
    ),
    chevrons: (
      <>
        <path {...common} d="m7 6 5 5-5 5" />
        <path {...common} d="m13 6 5 5-5 5" />
      </>
    ),
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      {pathsMap[name]}
    </svg>
  );
}

export default function Homepage(): React.JSX.Element {
  return (
    <div className={`${styles.homepage} homepage-root`}>
      <section className={styles.hero} aria-label="RootWiki 文档预览">
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.shell} aria-hidden="true">
          <aside className={styles.shellAside}>
            <div className={styles.shellBrand}>
              <span className={styles.shellMark} />
              <span>rootwiki</span>
            </div>
            <div className={styles.shellSearch}>
              <Icon name="search" />
              <span>Search docs...</span>
              <kbd>⌘K</kbd>
            </div>
            <nav className={styles.shellNav}>
              {shellNav.map((item) => (
                <div
                  key={item.label}
                  className={`${styles.shellNavItem} ${
                    item.active ? styles.shellNavActive : ''
                  }`}>
                  {item.label}
                </div>
              ))}
            </nav>
          </aside>
          <div className={styles.shellMain}>
            <div className={styles.shellBreadcrumb}>
              容器与编排 <span>/</span> Docker
            </div>
            <div className={styles.shellTitle}>Docker 生产实践</div>
            <div className={styles.shellLines}>
              <span className={styles.shellLineWide} />
              <span className={styles.shellLineMid} />
              <span className={styles.shellLineShort} />
            </div>
            <div className={styles.shellCode}>
              <span className={styles.shellCodeBar}>
                <i />
                <i />
                <i />
                overview.md
              </span>
              <pre>
                <code>
                  {`# 构建并推送镜像
docker build -t registry.example.com/app:1.0 .
docker push registry.example.com/app:1.0`}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <main className={styles.main}>
        <section className={styles.block} aria-labelledby="path-title">
          <div className={styles.blockHead}>
            <h2 id="path-title">推荐学习路径</h2>
            <p>三步建立运维主线能力</p>
          </div>

          <ol className={styles.timeline}>
            {paths.map((item, index) => (
              <li key={item.to} className={styles.timelineItem}>
                <div className={styles.timelineRail} aria-hidden="true">
                  <span className={styles.timelineDot}>{item.step}</span>
                  {index < paths.length - 1 ? (
                    <span className={styles.timelineLine} />
                  ) : null}
                </div>
                <Link className={styles.timelineCard} to={item.to}>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.hint}</p>
                  </div>
                  <Icon name="chevrons" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="domains-title">
          <div className={styles.blockHeadSplit}>
            <div>
              <h2 id="domains-title">按领域探索</h2>
              <p>六个专题入口，与顶部导航一致</p>
            </div>
            <Link className={styles.textLink} to="/devops/gitlab/overview">
              从 GitLab 手册开始
              <Icon name="arrow" />
            </Link>
          </div>

          <div className={styles.domainGrid}>
            {categories.map((item) => (
              <Link key={item.title} className={styles.domainCard} to={item.to}>
                <div className={styles.domainCardTop}>
                  <span className={styles.domainIcon}>
                    <Icon name={item.icon} />
                  </span>
                  <span className={styles.domainCount}>{item.count}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.cta} aria-label="常用导航入口">
          <div>
            <h2>卡住了？先去常用导航</h2>
            <p>镜像站、官方文档、社区与日常工具，一张表找齐。</p>
          </div>
          <Link className={styles.btnPrimary} to="/nav">
            打开导航
            <Icon name="arrow" />
          </Link>
        </section>
      </main>
    </div>
  );
}
