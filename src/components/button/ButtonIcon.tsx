import React, { type CSSProperties } from "react";
import { Button } from "antd";
import { type Color } from "@/interface/colors";

interface Props {
  text?: string;
  icon: any;
  color?: Color;
  type?: "link" | "text" | "default" | "primary" | "dashed" | undefined;
  background?: Color;
  width?: number;
}

const ButtonIcon: React.FC<Props> = ({
  text,
  icon,
  color,
  type,
  background,
  width,
}) => {
  const style: CSSProperties = {
    background,
    color,
    width: `${width}%`,
  };

  return (
    <Button type={type} style={style} icon={icon}>
      {text}
    </Button>
  );
};

export default ButtonIcon;
