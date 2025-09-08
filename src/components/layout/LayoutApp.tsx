import React, { useState, type JSX } from "react";

import { Layout } from "antd";
import Menu from "../menu";
import { colors } from "../../tools/theme";

const { Header, Content, Footer, Sider } = Layout;

interface Props {
  children: JSX.Element;
}

const LayoutApp: React.FC<Props> = ({ children }: Props) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        style={{ background: colors.primary.default }}
      >
        <div className="demo-logo-vertical" />
        <Menu />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colors.primary.light }} />
        <Content style={{ margin: "0 16px", background: "pink" }}>
          <div
            style={{
              padding: 24,
              minHeight: "87vh",
              background: colors.neutral.light,
              borderRadius: "blue",
            }}
          >
            {children}
          </div>
        </Content>
        <Footer style={{ textAlign: "center", color: colors.neutral.dark }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutApp;
