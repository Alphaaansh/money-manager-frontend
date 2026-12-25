import Menubar from "./Menubar.jsx";
import Slidebar from "./Slidebar.jsx";

const Dashboard = ({ children, activeMenu }) => {
    return (
        <div>
            <Menubar activeMenu={activeMenu} />

            <div className="flex">
                <div className="max-[1080px]:hidden">
                    <Slidebar activeMenu={activeMenu} />
                </div>

                <div className="grow mx-5">{children}</div>
            </div>
        </div>
    );
};

export default Dashboard;