import React from "react";
import { Table } from "antd";


interface Props {
  columns?: any
  dataSource?: any
}

const TableComponent: React.FC<Props> = ({ columns, dataSource }) => {
  return <Table columns={columns} dataSource={dataSource} />;
};

export default TableComponent;
