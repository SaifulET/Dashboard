import {Space} from "antd";
import AppHeader from './component/AppHeader';
import SideMenu from "./component/sideMenu";
import PageContent from "./component/PageContent";
import AppFooter from "./component/AppFooter";
import "./App.css"

const App = () => {
  return (
    <div className="App">
    <AppHeader/>
    <div className="sideMenuAndpageContent">
      <SideMenu/>
      <PageContent/>
    </div>
    <AppFooter/>
    </div>
  );
};

export default App;