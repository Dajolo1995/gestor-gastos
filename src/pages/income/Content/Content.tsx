import React from "react";
import { Row, Col, Card } from "antd";
import Title from "@/components/Typography/Title";
import CreateButton from "@/components/button/CreateButton";
import TextNumber from "@/components/Typography/TextNumber";
import TableComponent from "@/components/table/TableComponent";
import Text from "@/components/Typography/Text";
import TooltipText from "@/components/tag/TooltipText";
import TooltipsImage from "@/components/tag/TooltipsImage";
import ButtonIcon from "@/components/button/ButtonIcon";
import { EditOutlined } from "@/utils/icons";

interface Props {
  dataSource?: any;
}

const Content: React.FC<Props> = ({ dataSource }) => {
  const data: number = dataSource?.reduce(
    (acc, item) => acc + Number(item?.value),
    0
  );

  const columns = [
    {
      title: "Banco",
      key: "type",
      render: (_: any, record: any) => (
        <TooltipsImage
          title={record?.account?.bank?.name}
          image={record?.account?.bank?.image}
        />
      ),
    },
    {
      title: "Tipo",
      key: "type",
      render: (_: any, record: any) => (
        <TooltipText
          text={`Ingreso por ${
            record.incomeType?.name ?? record.incometype?.name ?? ""
          }`}
          title={
            record.incomeType?.description ??
            record.incometype?.description ??
            ""
          }
          color="#533D84"
        />
      ),
    },
    {
      title: "Detalle",
      key: "detail",
      render: (_: any, record: any) => (
        <TooltipText
          text={record.name ?? ""}
          title={record.description}
          color="#533D84"
        />
      ),
    },
    {
      title: "Detalle",
      key: "detail",
      render: (_: any, record: any) => (
        <TextNumber value={record?.value} valueDinamique weight={600} />
      ),
    },

    {
      title: "",
      key: "detail",
      render: (_: any, record: any) => <ButtonIcon icon={<EditOutlined />} />,
    },
  ];

  return (
    <Row gutter={[8, 8]}>
      <Col xs={20}>
        <Title level={3} text="Ingresos" />
      </Col>

      <Col xs={4}>
        <CreateButton width={100} text="Crear un ingreso" />
      </Col>

      <Col
        xs={24}
        style={{ textAlign: "right", paddingRight: "12px", marginTop: "22px" }}
      >
        <TextNumber
          size={20}
          text="Tus ingresos es de"
          value={data}
          valueDinamique
        />
      </Col>

      <Col xs={24}>
        <Card>
          <Text text="LISTADO DE INGRESOS FIJOS MENSUAL" />

          <TableComponent dataSource={dataSource} columns={columns} />
        </Card>
      </Col>
    </Row>
  );
};

export default Content;
