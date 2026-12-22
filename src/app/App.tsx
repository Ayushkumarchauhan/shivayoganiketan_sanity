import { RouterProvider, createBrowserRouter } from "react-router";
import { routes } from "./routes";
import { onNewerContent } from "./cms/content";

export const router = createBrowserRouter(routes);

// Newer Sanity content arrived after the page was shown → update the page in place.
onNewerContent(() => { void router.revalidate(); });

export default function App() {
  return <RouterProvider router={router} />;
}
