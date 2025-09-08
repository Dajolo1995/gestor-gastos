import React, { useEffect, useState } from "react";
import LayoutApp from "../../components/layout/LayoutApp";
import Content from "./content/Content";
import { Spin } from "antd";
import { getAllAccount } from "@/services/Account";

const Account: React.FC = () => {
  const [state, setState] = useState({
    data: [],
    loading: true,
  });

  const getAccountsData = async () => {
    try {
      const response = await getAllAccount();

      setState({
        data: response,
        loading: false,
      });
    } catch (error) {
      setState({
        data: [],
        loading: false,
      });
      console.log(error);
    }
  };

  useEffect(() => {
    getAccountsData();
  }, []);

  return (
    <LayoutApp>
      {state?.loading ? <Spin /> : <Content dataSource={state?.data} />}
    </LayoutApp>
  );
};

export default Account;
