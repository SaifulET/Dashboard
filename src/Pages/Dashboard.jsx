import { Card, Space, Statistic, Table, Typography } from "antd";
import {  DollarCircleOutlined, ShopOutlined, ShoppingCartOutlined, UserOutlined } from '@ant-design/icons';
import { useEffect,useState } from "react";
import { getCustomers, getInventory, getOrder, getRevenue } from "../Api/Api";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
  } from 'chart.js';
  import { Bar } from 'react-chartjs-2';

  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
  );
const Dashboard = () => {
    const [inventory,setInventory]=useState(0);
    const [Order,setOrder]=useState(0);
    const [Customers,setCustomers]=useState(0);
    const [Revenue,setRevenue]=useState(0);
    useEffect(()=>{
      getOrder().then((res)=>{
        setOrder(res.total);
        setRevenue(res.discountedTotal)}),
      getCustomers().then((res)=>{
        setCustomers(res.total)}),
      getInventory().then((res)=>{
        setInventory(res.total)
      })

    },[])

    return (
        <div>
            <Space size={10}direction="vertical">
            <Typography.Title style={{marginLeft:"20px"}} Level={4}>DashBoard</Typography.Title>
            <Space style={{ display: "flex", gap: "20px",marginLeft:"10px" }} direction="horizontal" >
                <DashboardCard icon={<ShoppingCartOutlined style={{color:"green",
                                                backgroundColor:"rgba(0,255,0,0.25)",
                                                borderRadius:20,
                                                fontSize:24,
                                                padding:8,
                                                margin:5
                                                }}/>} title={"Orders"} value={Order}/>
                <DashboardCard 
                    icon={<ShopOutlined style={{color:"blue",
                                                backgroundColor:"rgba(0,0,255,0.25)",
                                                borderRadius:20,
                                                fontSize:24,
                                                padding:8,
                                                margin:1
                                                }}/>}
                    title={"Inventory"} value={inventory}/>
                <DashboardCard icon={<DollarCircleOutlined  
                    style={{color:"purple",
                        backgroundColor:"rgba(0,255,255,0.25)",
                        borderRadius:20,
                        fontSize:24,
                        padding:8,
                        margin:5
                        }}/>}
                    title={"Revenue"} value={Revenue}/>
                <DashboardCard icon={<UserOutlined style={{color:"red",
                                                backgroundColor:"rgba(255,0,0,0.25)",
                                                borderRadius:20,
                                                fontSize:24,
                                                padding:8,
                                                margin:5
                                                }}/>} 
                 title={"Customer"} value={Customers}/>
                
            </Space><br/>
            <Space>
                <RecentOrder/>
                <DashboardChart/>
            </Space>

            </Space>
        </div>
    );
};
const DashboardCard=({icon,title,value})=>{
    return(
        <Card>
            {icon}
            <Space direction="horizontal"> 
                <Statistic title={title} value={value}/>
            </Space>
        </Card>
    );
}
const RecentOrder=()=>{
    const [dataSource,setDataSource]=useState([]);
    const [loading,setLoading]=useState(false);
    useEffect(()=>{
        setLoading(true);
        getOrder().then((res)=>{
            setDataSource(res.products.splice(0,3));
            setLoading(false);
        })
    },[]);
    return(
        <div >
        <Typography.Text>Recent Order</Typography.Text>
        <Table columns={[
                            {
                                title:"Title",
                                dataIndex:"title"
                            },
                            {
                                title:"Quantity",
                                dataIndex:"quantity",
                                align: "center",
                            },
                            {
                                title:"Price",
                                dataIndex:"price"
                            }
                            ]}
      loading={loading}
      dataSource={dataSource} 
      pagination={false}                       
    ></Table>
        </div>
    );
     
}
const DashboardChart=()=>{
  const [revenueData,setrevenueData]=useState({
    labels:[],
    datasets:[]
  })

  useEffect(()=>{
    getRevenue().then(res=>{
      const labels=res.carts.map(cart=>{
        return `userId-${cart.userId}`
      })
      const data= res.carts.map(cart=>{
        return cart.discountedTotal
      })
      const dataSource = {
        labels,
        datasets: [
          {
            label: 'Revenue',
            data:data,
            backgroundColor: 'rgba(255, 0, 0, 1)',
          },
        ]
        
      };
      setrevenueData(dataSource)


    })
  },[])


    const options = {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
          },
          title: {
            display: true,
            text: 'Order Revenue',
          },
        },
      };

      
    return  <Card style={{width:500,height:350}}>
              <Bar options={options} data={revenueData} />
            </Card>;
}

export default Dashboard;