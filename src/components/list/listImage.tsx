import React from "react";
import { Avatar, List } from "antd";
import { Row, Col } from "antd";
import TextNumber from "../Typography/TextNumber";
import Text from "../Typography/Text";
import ButtonIcon from "../button/ButtonIcon";
import { DoubleRightOutlined } from "@/utils/icons";


const ListImage: React.FC = ({ data }) => {
  return (
    <List
      itemLayout="horizontal"
      dataSource={data}
      renderItem={(item, index) => (
        <List.Item>
          <List.Item.Meta
            avatar={<Avatar src={item?.bank?.image} />}
            title={`Cuenta ${item?.type}`}
            description={
              <Row>
                <Col xs={18}>
                  <Text text={`${item?.type} No. ${item?.name}`} />
                </Col>
                <Col xs={6} style={{ textAlign: "end" }}>
                  <TextNumber
                    weight={500}
                    value={item?.balance}
                    valueDinamique
                    size={18}
                  />
                  <ButtonIcon color="#9C7DE0"  type="link" icon={<DoubleRightOutlined />} />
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
