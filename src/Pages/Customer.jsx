import {Table, Space, Typography, Avatar, Rate } from "antd";
import { useEffect, useState } from "react";
import { getCustomers, getInventory } from "../Api/Api";

const Customers = () => {
    const [loading,setLoading]=useState(false);
    const [dataSource,setDataSource]=useState([])
    useEffect(()=>{
        setLoading(true);
        getCustomers().then(res=>{
            setDataSource(res.users)
            
        })
        setLoading(false)
    })
    return (
        <div>
            <Space size={20} direction="vertical">
            <Typography.Title Level={4}>Customers</Typography.Title>
            <Table columns={[
                {
                    title:"Photo",
                    dataIndex:"image",
                    render:(link)=>{
                        return <Avatar src={link}/>
                    },
                },
                {
                title:"FirstName",
                dataIndex:"firstName",
                },
                {
                title:"LastName",
                dataIndex:"lastName",
                },
                {
                title:"Email",
                dataIndex:"email",
                },
                {
                title:"Phone",
                dataIndex:"phone",
                },
                {
                title:"Address",
                dataIndex:"address",
                render:(address)=>{
                    return <span>{address.address},{address.city},{address.state}</span>
                },
                },
                
               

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

export default Customers;