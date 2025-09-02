import React, { useEffect, useState } from "react";
import "./App.css";
import { Link, Route, Routes, Navigate } from "react-router-dom";
import SideMenu from "./components/SideMenu";
import DashBoard from "./pages/DashBoard";
import AddUser from "./pages/AddUser";
import PieChartComponent from "./pages/PieChartComponent";
import Payments from "./pages/Payments";
import PaymentReport from "./pages/PaymentReport";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddUserNextPage from "./pages/AddUserNextPage";
import CheckOut from "./pages/Checkout";
import Configuration from "./pages/Configuration";
import Membership from "./pages/Membership";
import PaymentReport1 from "./pages/PaymentReport1";
import Attendance from "./pages/Attendance";
import AddMembershipForm from "./pages/AddMembershipForm";
import AddCategory from "./pages/AddCategory";
// import MenuSorting from "";
import LoginPage from "./pages/LoginPage";
import MyAccount from "./pages/MyAccount";
import Members from "./pages/Members";
import MenuSorting1 from "./pages/MenuSorting1";
import Employees from "./pages/Employees";
import MasterDataPage from "./pages/MasterData";
import AttendanceReport from "./pages/AttendanceReport";

function App() {
  const [config, setConfig] = useState({
    dashboard: true,
    staff: true,
    tips: true,
    pendingRenewals: true,
    recentPayments: true,
    addUser: true,
    physicalInformation: true,
    offerDiscount: true,
    payments: true,
    editPayment: true,
    paymentReport1: true,
    paymentChart: true,
    members: true,
    notify: true,
    upgrade: true,
    downgrade: true,
    membership: true,
    offerDiscountMembership: true,
    description: true,
    attendance: true,
    employees: true,
  });

  const updateMenuItemsOrder = (newOrder) => {
    setMenuItems(newOrder);
  };

  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    console.log("Config state updated in App.js: ", config);
    const updatedMenuItems = [
      config.dashboard && {
        key: "1",
        label: <Link to="/dashboard">DASHBOARD</Link>,
      },
      config.addUser && {
        key: "2",
        label: <Link to="/add-user">ADDUSER</Link>,
      },
      config.members && {
        key: "3",
        label: <Link to="/members">MEMBERS</Link>,
      },
      config.membership && {
        key: "4",
        label: <Link to="/membership">MEMBERSHIP</Link>,
      },
      config.employees && {
        key: "5",
        label: <Link to="/employees">EMPLOYEES</Link>,
      },
      config.payments && {
        key: "6",
        label: <Link to="/payments">PAYMENTS</Link>,
      },
      config.paymentReport1 && {
        key: "7",
        label: <Link to="/payment-report1">PAYMENT REPORT</Link>,
      },
      config.attendance && {
        key: "8",
        label: <Link to="/attendance">ATTENDANCE</Link>,
      },
      {
        key: "9",
        label: <Link to="/login">Log out</Link>,
      },
    ].filter(Boolean);

    setMenuItems(updatedMenuItems);
  }, [config]);

  return (
    <>
      <Routes>
        {/* Redirect root path "/" to /dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        {/* Login Page */}
        <Route path="/login" element={<LoginPage />} />

        {/* Main Routes */}
        <Route
          element={
            <SideMenu
              config={config}
              setConfig={setConfig}
              items={menuItems}
              setMenuItems={setMenuItems}
            />
          }
        >
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/configuration" element={<Configuration 
                                                  config={config}
                                                  setConfig={setConfig}
                                                  items={menuItems}
                                                  updateMenuItemsOrder={updateMenuItemsOrder}/>} />
          <Route path="/my-account" element={<MyAccount />} />
          <Route path="/master-data" element={<MasterDataPage />} />
          <Route path="/add-user" element={<AddUser />} />
          <Route path="/add-user-next-page" element={<AddUserNextPage />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/pie-chart" element={<PieChartComponent />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/payment-report" element={<PaymentReport />} />
          <Route path="/payment-report1" element={<PaymentReport1 />} />
          <Route path="/members" element={<Members />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/add-membership-form" element={<AddMembershipForm />} />
          <Route path="/add-category" element={<AddCategory />} />
          <Route path="/menu-sorting" element={<MenuSorting1 />} />
          <Route path="/employees" element={<Employees/>} />
          <Route path="/attendance-report" element={<AttendanceReport/>}/>
        </Route>
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
