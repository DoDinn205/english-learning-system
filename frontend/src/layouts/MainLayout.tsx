import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import Header from "../components/Header";

function MainLayout() {

    return (

        <div className="d-flex" id="wrapper">

            <Sidebar />

            <div id="page-content-wrapper">

                <Header />

                <div className="container-fluid p-4">

                    <Outlet />

                </div>

            </div>

        </div>

    );
}

export default MainLayout;