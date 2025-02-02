import "../App.css"
import { Typography } from 'antd';
const AppFooter = () => {
    return (
        <div className="AppFooter">
          <Typography.Link href="tel:+8801868229124">01868229124</Typography.Link>
          <Typography.Link href="https://www.youtube.com" target={'_blank'}>Privacy Policy</Typography.Link>
          <Typography.Link href="https://www.google.com"target={'_blank'}>Term of User</Typography.Link>
        </div>
    );
};

export default AppFooter;