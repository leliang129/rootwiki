import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

type IconName = 'book' | 'terminal' | 'cube' | 'pulse' | 'database' | 'git' | 'arrow' | 'spark';

type Category = {
  title: string;
  kicker: string;
  description: string;
  to: string;
  icon: IconName;
  tone: 'mint' | 'blue' | 'cyan';
};

const categories: Category[] = [
  {
    title: '工作日志',
    kicker: 'NOTES',
    description: '换源、NVM、uv、tcpdump、mc 等工具速查。',
    to: '/knowledge/linuxmirrors',
    icon: 'book',
    tone: 'mint',
  },
  {
    title: '运维自动化',
    kicker: 'AUTOMATION',
    description: 'Python、Ansible、Terraform 自动化工程。',
    to: '/automation/python/overview',
    icon: 'terminal',
    tone: 'blue',
  },
  {
    title: '容器与编排',
    kicker: 'PLATFORM',
    description: 'Docker 与 Kubernetes 构建、网络、排障。',
    to: '/container/docker/overview',
    icon: 'cube',
    tone: 'cyan',
  },
  {
    title: '监控与观测',
    kicker: 'OBSERVE',
    description: 'Prometheus、Grafana、Alertmanager、夜莺。',
    to: '/monitor/prometheus',
    icon: 'pulse',
    tone: 'mint',
  },
  {
    title: '数据与中间件',
    kicker: 'DATA',
    description: 'MySQL、Redis、ES、Kafka 运维调优。',
    to: '/data/mysql',
    icon: 'database',
    tone: 'blue',
  },
  {
    title: 'CI/CD & GitOps',
    kicker: 'DELIVERY',
    description: 'GitLab、Jenkins、Argo CD / Rollouts。',
    to: '/devops/gitlab/overview',
    icon: 'git',
    tone: 'cyan',
  },
];

const heroQuickLinks = [
  {label: 'Python 自动化', to: '/automation/python/overview'},
  {label: 'Docker 实践', to: '/container/docker/overview'},
  {label: 'Prometheus', to: '/monitor/prometheus'},
  {label: 'Linux 换源', to: '/knowledge/linuxmirrors'},
];

const heroTree = [
  {prefix: 'knowledge/', label: '工作日志', to: '/knowledge/linuxmirrors'},
  {prefix: 'automation/', label: '运维自动化', to: '/automation/python/overview'},
  {prefix: 'container/', label: '容器与编排', to: '/container/docker/overview'},
  {prefix: 'monitor/', label: '监控与观测', to: '/monitor/prometheus'},
  {prefix: 'data/', label: '数据与中间件', to: '/data/mysql'},
  {prefix: 'devops/', label: 'CI/CD & GitOps', to: '/devops/gitlab/overview'},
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

function Icon({name}: {name: IconName}): React.JSX.Element {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.7,
  };

  const pathsMap: Record<IconName, React.JSX.Element> = {
    book: <><path {...common} d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path {...common} d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" /></>,
    terminal: <><path {...common} d="m5 7 4 4-4 4" /><path {...common} d="M12 15h7" /><rect {...common} x="3" y="3" width="18" height="18" rx="2" /></>,
    cube: <><path {...common} d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path {...common} d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
    pulse: <><path {...common} d="M3 12h4l2.2-5 4 10 2.2-5H21" /><path {...common} d="M4 4v16M20 4v16" /></>,
    database: <><ellipse {...common} cx="12" cy="5" rx="8" ry="3" /><path {...common} d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
    git: <><circle {...common} cx="6" cy="6" r="2" /><circle {...common} cx="18" cy="18" r="2" /><circle {...common} cx="18" cy="6" r="2" /><path {...common} d="M8 6h4a6 6 0 0 1 6 6v4M8 6v12a6 6 0 0 0 6 0" /></>,
    arrow: <><path {...common} d="M5 12h14" /><path {...common} d="m13 6 6 6-6 6" /></>,
    spark: <><path {...common} d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path {...common} d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      {pathsMap[name]}
    </svg>
  );
}

export default function Homepage(): React.JSX.Element {
  const logo = useBaseUrl('/img/logo.svg');

  return (
    <div className={styles.homepage}>
      <section className={styles.hero} aria-labelledby="homepage-title">
        <div className={styles.heroShell}>
          <div className={styles.heroGlow} aria-hidden="true" />

          <div className={styles.heroCopy}>
            <div className={styles.heroTopline}>
              <img src={logo} alt="" width={36} height={36} className={styles.heroLogo} />
              <p className={styles.eyebrow}>
                <Icon name="spark" /> ROOTWIKI
              </p>
              <span className={styles.heroBadge}>持续更新</span>
            </div>

            <h1 id="homepage-title">
              复杂系统的<em>运维手册</em>
            </h1>
            <p className={styles.heroLead}>
              工具速查、自动化工程、容器编排、可观测与中间件——按领域沉淀，随时可查、可执行。
            </p>

            <div className={styles.heroChips} aria-label="热门入口">
              {heroQuickLinks.map((item) => (
                <Link key={item.to} className={styles.heroChip} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className={styles.heroActions}>
              <Link className={styles.primaryAction} to="/automation/python/overview">
                开始学习
              </Link>
            </div>
          </div>

          <aside className={styles.heroTerminal} aria-label="知识目录预览">
            <div className={styles.terminalBar}>
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalDot} />
              <span className={styles.terminalTitle}>rootwiki map</span>
            </div>
            <div className={styles.terminalBody}>
              <p className={styles.terminalPrompt}>
                <span className={styles.terminalUser}>ops</span>
                <span className={styles.terminalAt}>@</span>
                <span className={styles.terminalHost}>rootwiki</span>
                <span className={styles.terminalCmd}> ~ $ rootwiki --tree</span>
              </p>
              <ul className={styles.terminalTree}>
                {heroTree.map((item, index) => (
                  <li key={item.to}>
                    <Link className={styles.treeLink} to={item.to}>
                      <span className={styles.treeBranch}>
                        {index === heroTree.length - 1 ? '└── ' : '├── '}
                      </span>
                      <span className={styles.treePrefix}>{item.prefix}</span>
                      <span className={styles.treeLabel}>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <main className={styles.content}>
        <section className={styles.pathSection} aria-labelledby="path-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabel}>QUICK PATH</p>
              <h2 id="path-title">推荐学习路径</h2>
            </div>
          </div>
          <div className={styles.pathGrid}>
            {paths.map((item) => (
              <Link key={item.to} className={styles.pathCard} to={item.to}>
                <span className={styles.pathStep}>{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.hint}</p>
                </div>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.bentoSection} aria-labelledby="bento-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.sectionLabel}>KNOWLEDGE MAP</p>
              <h2 id="bento-title">按领域探索</h2>
            </div>
            <p>与顶部导航一致，进入对应专题手册。</p>
          </div>
          <div className={styles.bentoGrid}>
            {categories.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className={`${styles.bentoCard} ${styles[`tone_${item.tone}`]}`}>
                <span className={styles.bentoIcon}>
                  <Icon name={item.icon} />
                </span>
                <p className={styles.bentoKicker}>{item.kicker}</p>
                <h3>{item.title}</h3>
                <p className={styles.bentoDesc}>{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.closing} aria-label="常用导航入口">
          <div>
            <p className={styles.sectionLabel}>OPERATIONS DESK</p>
            <h2>需要立即处理问题？</h2>
            <p>打开常用导航，快速进入镜像、社区、官方文档与日常工具。</p>
          </div>
          <Link className={styles.closingAction} to="/nav">
            前往常用导航 <Icon name="arrow" />
          </Link>
        </section>
      </main>
    </div>
  );
}
