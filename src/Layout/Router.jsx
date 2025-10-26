import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from './Root';
import Home from '../Component/Home';
import DestinationBooking from '../Component/DestinationBooking';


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
]);

export default router;