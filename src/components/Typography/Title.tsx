import React from "react";
import { Typography } from "antd";
import { colors } from "../../tools/theme";

const TTitleTypography = Typography.Title;

interface Props {
  text: string;
  level?: 1 | 2 | 3 | 4 | 5
  padding?: number
  margin?: number
}



const Title: React.FC<Props> = ({ text, level, padding, margin }) => {


  const style = {
    color: colors.neutral.dark,
    padding: padding || 0,
    margin: margin || 0
}
  return <TTitleTypography style={style} level={level || 1}>{text.toUpperCase()}</TTitleTypography>;
};

export default Title;
