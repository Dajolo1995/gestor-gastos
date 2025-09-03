import React from "react";
import { Avatar, List } from "antd";
import numeral from "numeral";
import { Row, Col } from "antd";
import TextNumber from "../Typography/TextNumber";
import Text from "../Typography/Text";

const ListImage: React.FC = ({ data }) => {
  console.log(data);

  return (
    <List
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item, index) => (
        <List.Item>
          <List.Item.Meta
            avatar={<Avatar src={item?.Bank?.image} />}
            title={`Cuenta ${item?.type}`}
            description={
              <Row>
                <Col xs={18}>
                  <Text text={`${item?.type} No. ${item?.name}`} />
                </Col>
                <Col xs={6} style={{ textAlign: "end" }}>
                  <TextNumber weight={500} value={item?.balance} valueDinamique size={18} />
                </Col>
              </Row>
            }
          />
        </List.Item>
      )}
    />
  );
};

export default ListImage;
