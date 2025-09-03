import React, { type CSSProperties } from "react";
import { Typography } from "antd";
import { gray, green, red } from "@/tools/theme";
import numeral from "numeral";

const TextTypography = Typography.Text;

interface Props {
  text?: string;
  color?: string;
  value:  number;
  size?: number;
  valueDinamique?: boolean;
  weight?: 100 |200 |300  | 400 | 500 | 600 |700
}

const TextNumber: React.FC<Props> = ({
  text,
  color,
  value,
  size,
  valueDinamique,
  weight
}) => {
  const getValueColor = () => {
    if (!valueDinamique) {
      return color || gray;
    }

    if (value === 0) {
      return gray;
    }

    if (value > 0) {
      return green;
    }

    return red;
  };

  const style: CSSProperties = {
    color: color || gray,
    fontSize: size,
    fontWeight: weight
  };

  const spanText = {
    color: color || gray,
  };

  const valueColor = {
    color: getValueColor()
  }

  return (
    <TextTypography style={style}>
      <span style={spanText}> {text}</span>{" "}
      <span style={valueColor}> {numeral(value).format("$0,0")}</span>
    </TextTypography>
  );
};

export default TextNumber;
