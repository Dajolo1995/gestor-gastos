import React, {type CSSProperties} from "react";
import { Typography } from "antd";
import { gray } from "@/tools/theme";

const TextTypography = Typography.Text;

interface Props {
  text: string;
  color?: string
}

const Text: React.FC<Props> = ({ text, color }) => {


const style:CSSProperties ={
  color: color || gray
}

  return <TextTypography style={style} >{text}</TextTypography>;
};

export default Text;
