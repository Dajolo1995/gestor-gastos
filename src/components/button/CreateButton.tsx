import React, { type CSSProperties, type MouseEventHandler } from "react";
import { Button } from "antd";
import { PlusCircleOutlined } from "../../utils/icons";
import { colors } from "../../tools/theme";

interface Props {
  text: string;
  width?: number;
  background?: string;
  color?: string;
  htmlType?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLElement> | undefined
}

const CreateButton: React.FC<Props> = ({
  text,
  width,
  background,
  color,
  htmlType,
  onClick
}) => {
  const style: CSSProperties = {
    width: `${width || 100}%`,
    background: background || colors.primary.default,
    color: color || colors.neutral.light,
  };

  return (
    <Button
    
      type="primary"
      htmlType={htmlType}
      style={style}
      icon={<PlusCircleOutlined />}
      onClick={onClick}
    >
      {text.toUpperCase()}
    </Button>
  );
};

export default CreateButton;
