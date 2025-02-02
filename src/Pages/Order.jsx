import {Table, Space, Typography, Avatar, Rate, Card } from "antd";
import { useEffect, useState } from "react";
import { getOrder } from "../Api/Api";


const Order = () => {
    const [loading,setLoading]=useState(false);
    const [dataSource,setDataSource]=useState([])
    useEffect(()=>{
        setLoading(true);
        getOrder().then(res=>{
            setDataSource(res.products)
            
        })
        setLoading(false)
    })
    return (
        <div>
            <Space size={20} direction="vertical">
            <Typography.Title Level={4}>Order</Typography.Title>
            <Card><Table columns={[
                
                {
                title:"Title",
                dataIndex:"title",
                },
                {
                title:"Price",
                dataIndex:"price",
                render:(value)=>{
                    return <span>${value}</span>
                }
                },
                {
                title:"Discounted Price",
                dataIndex:"discountedTotal",
                render:(value)=>{
                    return <span>${value}</span>
                },
                align:"center",
                },
                {
                    title:"Quantity",
                    dataIndex:"quantity",
                    align:"center"
                    
                },
                {
                    title:"Total",
                    dataIndex:"total",
                    align:"center"
                    
                }
                
                

            ]}
            
            dataSource={dataSource}
            loading={loading}
            pagination={{
                pageSize:5,
            }}
            ></Table></Card>
            </Space>
        </div>
    );
};

export default Order;