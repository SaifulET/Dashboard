import { Image, Typography,Space,Badge, Drawer, List } from "antd";
import headerLogo from "../assets/headerLogo.jpg"
import {BellFilled, MailOutlined} from "@ant-design/icons"
import { useEffect, useState } from "react";
import { getComment, getOrder } from './../Api/Api';

const AppHeader = () => {
    const [Comment,setCommnet]=useState(0);
    const [order,setOrder]=useState(0);
    const [commentsOpen,setCommentsOpen]=useState(false);
    const [notificationOpen,setNotificationOpen]=useState(false);    
    useEffect(()=>{
        getComment().then((res)=>{
            setCommnet(res.comments);
        })
        getOrder().then((res)=>{
            setOrder(res.products)
        })
    },[])
    return (
        <div className="AppHeader">
            <Image
           width={40}
           src={headerLogo}></Image>
            <Typography.Title> Saiful's Dashboard</Typography.Title>
            <Space>
                <Badge  count={Comment.length} dot>
                    <MailOutlined  style={{ fontSize: 24 }}
                    onClick={()=>{
                        setCommentsOpen(true)
                    }}
                    /></Badge>
                <Badge  count={order.length}>
                    <BellFilled style={{ fontSize: 24 }}
                    onClick={()=>{
                        setNotificationOpen(true)
                    }}
                    />
                </Badge>
                
            </Space>
            <Drawer title="Comments" open={commentsOpen} 
                onClose={()=>{
                    setCommentsOpen(false)
                }} maskClosable>
                    <List dataSource={Comment} renderItem={(item)=>{
                        return <List.Item>{item.body}</List.Item>
                    }}></List>
            </Drawer>
            <Drawer title="Notifications" open={notificationOpen} 
                onClose={()=>{
                    setNotificationOpen(false)
                }} maskClosable>
                     <List dataSource={order} renderItem={(item)=>{
                        return <List.Item>{item.title} has been ordered</List.Item>
                    }}></List>
            </Drawer>
        </div>
    );
};

export default AppHeader;