import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './index.css';
import Home from './Pages/Home';
import ErrorPage from './ErrorPage';
import Root from './Root';
import Education from './Pages/Education';

import Publications from './Pages/Publications';
import Projects from './Pages/Projects';
import Awards from './Pages/Awards';

import PresentationWorkshop from './Pages/PresentationWorkshop';
import Experience from './Pages/Experience';
import Extracurricular from './Pages/Extracurriculars';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Home /> },
      { path: "education", element: <Education /> },
      { path: "experience", element: <Experience /> },
      { path: "publications", element: <Publications /> },
      { path: "projects", element: <Projects /> },
      { path: "awards", element: <Awards /> },
      { path: "extracurriculars", element: <Extracurricular /> },
      { path: "workshops", element: <PresentationWorkshop /> },
    ],
  },
]);
const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
