import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';

export default function NavPage(): React.JSX.Element {
  const navAppUrl = useBaseUrl('/nav-app/');

  return (
    <Layout title="常用导航" description="常用网站与工具导航" noFooter>
      <main
        style={{
          height: 'calc(100vh - var(--ifm-navbar-height))',
          overflow: 'hidden',
        }}>
        <iframe
          src={navAppUrl}
          title="常用导航"
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            border: 0,
          }}
        />
      </main>
    </Layout>
  );
}
