import { Route, Routes} from "react-router-dom"
import Dashboard from "../Pages/Dashboard";
import Inventory from "../Pages/Inventory";
import Order from "../Pages/Order";
import Customer from "../Pages/Customer";
const AppRoute = () => {
    return (
        
            <Routes>
                <Route path="/" element={<Dashboard/>}></Route>
                <Route path="/inventory" element={<Inventory/>}></Route>
                <Route path="/orders" element={<Order/>}></Route>
                <Route path="/customers" element={<Customer/>}></Route>
            </Routes>
      
        
    );
};

export default AppRoute;