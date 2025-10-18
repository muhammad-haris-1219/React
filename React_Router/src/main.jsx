import React, { Children } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css';
import App from './App.jsx';
import Home from './component/Home/Home.jsx';
import About from './component/About/About.jsx';
import Github, { GithubLoader } from './component/Github/Github.jsx';
import User from './component/User/User.jsx';

import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';


let route = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path='' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='github' element={<Github />}
        loader={GithubLoader} />
      <Route path='user/:ID' element={<User />} />
    </Route>
  )
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={route}>

    </RouterProvider>
  </React.StrictMode>
)

