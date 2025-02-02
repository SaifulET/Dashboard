import { Menu } from "antd";
import "../App.css"
import {AppstoreOutlined,ShopOutlined, ShoppingCartOutlined, UserOutlined} from "@ant-design/icons"
import { useNavigate } from "react-router-dom";
const SideMenu = () => {
    const navigate=useNavigate();
    return (
        <div className="SideMenu">
            <Menu
            className="sideMenuVertical"
            mode="vertical"
             onClick={ (item)=>{
                navigate(item.key);
            }

            }
            items={[
                {
                    label:'Dashboard',
                    icon:<AppstoreOutlined/> ,
                    key:'/'
                },
                {
                    label:"Inventor",
                    icon:<ShopOutlined/>,
                    key:"/inventory"
                },
                {
                    label:"Orders",
                    icon:<ShoppingCartOutlined/>,
                    key:"/orders"
                },
                {
                    label:"Customer",
                    key:"/customers",
                    icon:<UserOutlined/>
                },
                
                
            ]}>

            </Menu>
        </div>
    );
};

export default SideMenu;