import { Tooltip } from "antd";
import React from "react";
import { type Color } from "@/interface/colors";

interface Props {
  color: Color;
  text: string;
  title: string
}

const TooltipText: React.FC<Props> = ({
  color = "#f5f5f5",
  title,
  text,

}) => {
  return (
    <Tooltip title={title} color={color} key={color} placement="top" >
        <span>    {text}</span>
 
    </Tooltip>
  );
};

export default TooltipText;
