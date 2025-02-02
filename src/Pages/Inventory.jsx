import {Table, Space, Typography, Avatar, Rate } from "antd";
import { useEffect, useState } from "react";
import { getInventory } from "../Api/Api";

const Inventory = () => {
    const [loading,setLoading]=useState(false);
    const [dataSource,setDataSource]=useState([])
    useEffect(()=>{
        setLoading(true);
        getInventory().then(res=>{
            setDataSource(res.products)
            
        })
        setLoading(false)
    })
    return (
        <div>
            <Space size={20} direction="vertical">
            <Typography.Title Level={4}>Inventory</Typography.Title>
            <Table columns={[
                {
                    title:"Thumbnail",
                    dataIndex:"thumbnail",
                    render:(link)=>{
                        return <Avatar src={link}/>
                    },
                },
                {
                title:"Title",
                dataIndex:"title",
                },
                {
                title:"Price",
                dataIndex:"price",
                render:(value)=>{
                    return <span>${value}</span>
                },
                },
                
                {
                title:"Stock",
                dataIndex:"stock",
                },
                
                {
                title:"Brand",
                dataIndex:"brand",
                },
                {
                title:"Category",
                dataIndex:"category",
                },
                {
                    title:"Rating",
                    dataIndex:"rating",
                    render:(rating)=>{
                        return <Rate value={rating} allowHalf disable/>
                    }
                }

            ]}
            loading={loading}
            dataSource={dataSource}
            
            pagination={{
                pageSize:5,
            }}
            ></Table>
            </Space>
        </div>
    );
};

export default Inventory;