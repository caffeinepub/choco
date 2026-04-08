import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import Layout from "./components/Layout";
import { useStore } from "./store";

// Lazy pages
const Home = lazy(() => import("./pages/Home"));
const Stories = lazy(() => import("./pages/Stories"));
const Chats = lazy(() => import("./pages/Chats"));
const ChatDetail = lazy(() => import("./pages/ChatDetail"));
const Profile = lazy(() => import("./pages/Profile"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

const queryClient = new QueryClient();

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Layout />
    </Suspense>
  ),
});

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}

function requireAuth() {
  const { isAuthenticated } = useStore.getState();
  if (!isAuthenticated) throw redirect({ to: "/login" });
}

function requireGuest() {
  const { isAuthenticated } = useStore.getState();
  if (isAuthenticated) throw redirect({ to: "/" });
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: requireAuth,
  component: Home,
});

const storiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/stories",
  beforeLoad: requireAuth,
  component: Stories,
});

const chatsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chats",
  beforeLoad: requireAuth,
  component: Chats,
});

const chatDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat/$chatId",
  beforeLoad: requireAuth,
  component: ChatDetail,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  beforeLoad: requireAuth,
  component: Profile,
});

const profileUserRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$userId",
  beforeLoad: requireAuth,
  component: Profile,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: requireGuest,
  component: Login,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  beforeLoad: requireGuest,
  component: Register,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  storiesRoute,
  chatsRoute,
  chatDetailRoute,
  profileRoute,
  profileUserRoute,
  loginRoute,
  registerRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
