import React from "react";
import { Tooltip, Avatar } from "antd";
import { type Color } from "@/interface/colors";

interface Props {
  image: any;
  color?: Color;
  title: string;
}

const TooltipsImage: React.FC<Props> = ({ image, title, color }) => {
  return (
    <Tooltip title={title} color={color} key={color} placement="top">
      <Avatar src={image} />
    </Tooltip>
  );
};

export default TooltipsImage;
