import {createBrowserRouter} from "react-router-dom"
import Main from "../layout/Main"; 
import Home from "../pages/home/Home.js"
import Menu from "../pages/home/shop/Menu.js";
import Signup from "../Components/Signup.jsx";
import Modal from "../Components/Modal.jsx";
import PrivateRouter from "../layout/Private-Router/PrivateRouter.jsx";
import UpdateProfile from "../pages/dashboard/UpdateProfile.jsx";
import CartPage from "../pages/home/shop/CartPage.jsx";
import DashboardLayout from "../layout/DashboardLayout.jsx";
import Dashboard from "../pages/dashboard/admin/Dashboard.jsx";
import Users from "../pages/dashboard/admin/Users.jsx";
import AddMenu from "../pages/dashboard/admin/AddMenu.jsx";
import ManageItems from "../pages/dashboard/admin/ManageItems.jsx";
import UpdateMenu from "../pages/dashboard/admin/UpdateMenu.jsx";
import Payment from "../pages/home/shop/Payment.jsx";
import Order from "../pages/dashboard/Order.jsx";
const router=createBrowserRouter([
    {
        path:"/",
        element: <Main/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },
            {
                path:"/menu",
                element:<PrivateRouter><Menu/></PrivateRouter>
            },
            {
        path: "/order",
        element: (
          <PrivateRouter>
            <Order/>
          </PrivateRouter>
        ),
      },
            {
                path:"/update-profile",
                element:<UpdateProfile/>
            },
            {
                path:"/signup",
                element:<Signup/>
            },
            {
                path:"/cart-page",
                element:<CartPage/>
            },
            {
                    path : "/process-checkout",
                    element :<Payment/>
            },
            {
                path : 'dashboard' ,
                element : <PrivateRouter><DashboardLayout/></PrivateRouter>,
                children : [
                {
                    path : "",
                    element : <Dashboard/>
                }  ,
                {
                    path : 'users',
                    element : <Users/> 
                },
                {
                    path : "add-menu",
                    element : <AddMenu/>
                },
                {
                    path : 'manage-items',
                    element : <ManageItems/>
                },
                {
                    path : 'update-menu/:id',
                    element : <UpdateMenu/>,
                     loader: ({ params }) =>
    fetch(`http://localhost:3001/menu/${params.id}`)
                }
                ]
            }
        ]
    },
]);

export default router ;