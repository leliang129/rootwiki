import React from 'react';
import Layout from '@theme/Layout';
import Homepage from '@site/src/components/Homepage';

export default function IndexPage(): React.JSX.Element {
  return (
    <Layout
      title="首页"
      description="面向运维、DevOps 与 SRE 的实践型知识库">
      <Homepage />
    </Layout>
  );
}
