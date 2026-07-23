import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {icons, ArrowUpRight, Menu, type LucideProps} from 'lucide-react';
import navConfig from '../../data/nav-config.json';
import styles from './styles.module.css';

type NavItem = {
  title: string;
  url: string;
  description: string;
  color?: string;
  icon?: string;
  svg?: string;
  initial?: string;
  initialBg?: string;
  initialText?: string;
};

type NavCategory = {
  id: string;
  name: string;
  nameEn?: string;
  icon?: string;
  items: NavItem[];
};

type NavConfig = {
  categories: NavCategory[];
};

const config = navConfig as NavConfig;

const TONE_CLASS: Record<string, string> = {
  zinc: styles.toneZinc,
  red: styles.toneRed,
  orange: styles.toneOrange,
  amber: styles.toneAmber,
  green: styles.toneGreen,
  emerald: styles.toneEmerald,
  teal: styles.toneTeal,
  cyan: styles.toneCyan,
  sky: styles.toneSky,
  blue: styles.toneBlue,
  indigo: styles.toneIndigo,
  violet: styles.toneViolet,
  purple: styles.tonePurple,
  pink: styles.tonePink,
  rose: styles.toneRose,
};

const HEADER_CLASS: Record<
  string,
  {icon: string; slash: string; count: string}
> = {
  common: {
    icon: styles.headerCommon,
    slash: styles.headerCommonSlash,
    count: styles.headerCommonCount,
  },
  ai: {
    icon: styles.headerAi,
    slash: styles.headerAiSlash,
    count: styles.headerAiCount,
  },
  'ops-cloud': {
    icon: styles.headerOpsCloud,
    slash: styles.headerOpsCloudSlash,
    count: styles.headerOpsCloudCount,
  },
  dev: {
    icon: styles.headerDev,
    slash: styles.headerDevSlash,
    count: styles.headerDevCount,
  },
  design: {
    icon: styles.headerDesign,
    slash: styles.headerDesignSlash,
    count: styles.headerDesignCount,
  },
  tools: {
    icon: styles.headerTools,
    slash: styles.headerToolsSlash,
    count: styles.headerToolsCount,
  },
};

function toPascalCase(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function LucideIcon({
  name,
  ...props
}: {name: string} & LucideProps): React.JSX.Element {
  const Comp = icons[toPascalCase(name) as keyof typeof icons];
  if (!Comp) {
    const Fallback = icons.Globe;
    return <Fallback {...props} />;
  }
  return <Comp {...props} />;
}

function CardIcon({item}: {item: NavItem}): React.JSX.Element {
  if (item.initial) {
    return (
      <div className={`${styles.iconBox} ${styles.initialDark}`}>
        <span className={styles.iconInitial}>{item.initial}</span>
      </div>
    );
  }

  if (item.svg) {
    return (
      <div
        className={styles.iconBox}
        dangerouslySetInnerHTML={{__html: item.svg}}
      />
    );
  }

  return (
    <div className={styles.iconBox}>
      <LucideIcon name={item.icon || 'globe'} />
    </div>
  );
}

function NavCard({item}: {item: NavItem}): React.JSX.Element {
  const tone = TONE_CLASS[item.color || 'zinc'] || styles.toneZinc;

  return (
    <a
      className={`${styles.card} ${tone}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`访问 ${item.title}`}>
      <CardIcon item={item} />
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        <p className={styles.cardDesc}>{item.description}</p>
      </div>
      <ArrowUpRight className={styles.cardArrow} aria-hidden="true" />
    </a>
  );
}

export default function NavHub(): React.JSX.Element {
  const categories = config.categories;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const mainRef = useRef<HTMLElement>(null);

  const headerStyles = useMemo(
    () =>
      Object.fromEntries(
        categories.map((cat) => [
          cat.id,
          HEADER_CLASS[cat.id] || {
            icon: styles.headerDefault,
            slash: styles.headerDefaultSlash,
            count: styles.headerDefaultCount,
          },
        ]),
      ),
    [categories],
  );

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) {
      return undefined;
    }

    const onScroll = (): void => {
      const scrollPos = main.scrollTop + 140;
      const sections = main.querySelectorAll<HTMLElement>('section[id^="cat-"]');
      sections.forEach((section) => {
        if (
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActiveId(section.id.replace('cat-', ''));
        }
      });
    };

    main.addEventListener('scroll', onScroll, {passive: true});
    return () => main.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={styles.shell}>
      <div
        className={`${styles.overlay} ${sidebarOpen ? styles.overlayOpen : ''}`}
        aria-hidden={!sidebarOpen}
        onClick={closeSidebar}
      />

      <aside
        className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}
        aria-label="分类侧栏">
        <div>
          <div className={styles.brand}>
            <div className={styles.brandMark}>云</div>
            <span className={styles.brandText}>云端拾光</span>
          </div>
          <p className={styles.navLabel}>控制台分类</p>
          <ul className={styles.navList}>
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  className={`${styles.navLink} ${
                    activeId === cat.id ? styles.navActive : ''
                  }`}
                  href={`#cat-${cat.id}`}
                  onClick={closeSidebar}>
                  <LucideIcon name={cat.icon || 'folder'} size={16} />
                  <span>{cat.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.footer}>&copy; 2026 云端拾光.</div>
      </aside>

      <main className={styles.main} ref={mainRef} id="main-content">
        <button
          type="button"
          className={styles.menuBtn}
          aria-label="打开导航菜单"
          onClick={() => setSidebarOpen(true)}>
          <Menu size={16} />
        </button>

        <div className={styles.content}>
          {categories.map((cat) => {
            const header = headerStyles[cat.id];
            return (
              <section
                key={cat.id}
                id={`cat-${cat.id}`}
                className={styles.section}>
                <div className={styles.sectionHead}>
                  <LucideIcon
                    name={cat.icon || 'folder'}
                    size={20}
                    className={header.icon}
                  />
                  <h2 className={styles.sectionTitle}>
                    <span className={header.icon}>{cat.name}</span>
                    <span className={header.slash}>/</span>
                    <span className={styles.sectionEn}>{cat.nameEn || ''}</span>
                  </h2>
                  <span className={`${styles.sectionCount} ${header.count}`}>
                    {cat.items.length}
                  </span>
                </div>
                <div className={styles.grid}>
                  {cat.items.map((item) => (
                    <NavCard key={`${cat.id}-${item.title}`} item={item} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
