import Lesson17 from "lessons/Lesson17/Lesson17"
import type { RoutePage } from "./types"
import Home from "pages/Home/Home"
import Homework17 from "homeworks/Homework17/Homework17"
import RandomJokes from "components/RandomJokes/RandomJokes"
import Homework18 from "homeworks/Homework18/Homework18"

export const routesData: RoutePage[] = [
  { path: "/", element: <Home /> },
  { path: "/lesson17", element: <Lesson17 /> },
  { path: "/homework17", element: <Homework17 /> },
  { path: "/lesson18", element: <RandomJokes /> },
  { path: "/homework18", element: <Homework18 /> },
  { path: "*", element: "Page not found" },
]
