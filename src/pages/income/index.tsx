import React, { useEffect, useState } from "react";
import LayoutApp from "@/components/layout/LayoutApp";
import { getAllIncomes } from "@/services/incomes";
import Content from "./Content/Content";
import { Spin } from "antd";

const Income: React.FC = () => {
  const [state, setState] = useState({
    data: [],
    loading: true,
  });
  const getIncome = async () => {
    try {
      const response = await getAllIncomes();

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
    getIncome();
  }, []);

  console.log(state);

  return (
    <LayoutApp>
      {state?.loading ? <Spin /> : <Content dataSource={state?.data} />}
    </LayoutApp>
  );
};

export default Income;
