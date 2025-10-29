import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from './Root';
import Home from '../Component/Home';
import DestinationBooking from '../Component/DestinationBooking';
import Login from '../Component/loginSignup/Login';
import Signup from '../Component/loginSignup/Signup';
import ErrorPage from '../Component/ErrorPage';
import HoterInfo from '../Component/loginSignup/HoterInfo';
import PrivateRoute from '../Component/PrivateRoute';


const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
        {
            index: "/",
            Component: Home,
            loader: async () => (await fetch("/destinations.json")).json()
        },
        {
          path:"/destination/:id",
          element:<PrivateRoute>
            <DestinationBooking></DestinationBooking>
          </PrivateRoute>,
          loader: async () => (await fetch("/destinations.json")).json()
        },
        {
          path: "/destination/:id/:name",
        Component:HoterInfo,
        loader: async () => (await fetch("/hotel.json")).json()
        }
    ]
  },
  {
    path:"/login",
    Component:Login
  },
  {
    path:"/register",
    Component:Signup
  }
]);

export default router;