import React from "react";
import router from "@/config/Router"; // Asegúrate de que esto exporte un array
import { Menu } from "antd";
import { useNavigate, useLocation } from "react-router-dom";

const { Item } = Menu;

const MenuLayout: React.FC = () => {
  const navigate = useNavigate();

  const location  = useLocation()

  return (
    <Menu style={{background:"#722ED1"}}>
      {router().map(
        (router: any, key: number) =>
          router.menu && (
            <Item
              className={
                location.pathname === router.path ? "btn-menus" : "btn-menu"
              }
              key={router.name + key}
              icon={router.icons}
              onClick={() => navigate(router.path)}
            >
              {router.name}
            </Item>
          )
      )}
    </Menu>
  );
};

export default MenuLayout;