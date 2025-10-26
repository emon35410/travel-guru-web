import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from './Root';
import Home from '../Component/Home';
import DestinationBooking from '../Component/DestinationBooking';
import Login from '../Component/loginSignup/Login';
import Signup from '../Component/loginSignup/Signup';


const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
        {
            index: "/",
            Component: Home,
            loader: async () => (await fetch("/destinations.json")).json()
        },
        {
          path:"/destination/:id",
          element:<DestinationBooking></DestinationBooking>,
          loader: async () => (await fetch("/destinations.json")).json()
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