import React from "react";
import { Row, Col, Card } from "antd";
import Title from "@/components/Typography/Title";
import Text from "@/components/Typography/Text";
import TextNumber from "@/components/Typography/TextNumber";
import CreateButton from "@/components/button/CreateButton";
import ListImage from "@/components/list/listImage";

const Content: React.FC = ({ dataSource }: any) => {
  const data: number = dataSource?.reduce(
    (acc, item) => acc + Number(item?.balance),
    0
  );

  const slices = Object.values(
    (dataSource ?? []).reduce((acc, curr) => {
      const key = curr.type ?? "Desconocido";
      if (!acc[key]) {
        acc[key] = { label: key, value: 0 };
      }
      acc[key].value += curr.balance ?? 0;
      return acc;
    }, {} as Record<string, { label: string; value: number }>)
  );

  return (
    <Row gutter={[16, 16]}>
      <Col xs={20}>
        <Title level={3} text="Cuentas de ahorros y corrientes" />
      </Col>

      <Col xs={4}>
        <CreateButton width={100} text="Crear cuenta" />
      </Col>

      <Col
        xs={24}
        style={{ textAlign: "right", paddingRight: "12px", marginTop: "22px" }}
      >
        <TextNumber
          size={20}
          text="Tu saldo es de"
          value={data}
          valueDinamique
        />
      </Col>

      <Col xs={24}>
        <Card>
          <Text text="LISTADO DE CUENTAS" />

          <ListImage data={dataSource} />
        </Card>
      </Col>
    </Row>
  );
};

export default Content;
