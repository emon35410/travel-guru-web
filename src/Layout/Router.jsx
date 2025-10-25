import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from './Root';
import Home from '../Component/Home';


const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
        {
            index: true,
            Component: Home,
            loader: ()=> fetch("destinations.json")
        }
    ]
  },
]);

export default router;