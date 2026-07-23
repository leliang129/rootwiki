import React from 'react';
import Layout from '@theme/Layout';
import NavHub from '@site/src/components/NavHub';

export default function NavPage(): React.JSX.Element {
  return (
    <Layout title="常用导航" description="常用网站与工具导航" noFooter>
      <NavHub />
    </Layout>
  );
}
