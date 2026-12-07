
import { createBrowserRouter, type RouteObject } from "react-router";

import About from "../pages/About.tsx";
import Home from "../pages/Home.tsx";
import TodoPage from "../pages/TodoPage.tsx";
import CoinPage from "../pages/CoinPage.tsx";
import MoviePage from "../pages/MoviePage.tsx";
import RocketPage from "../pages/RocketPage.tsx";
import BooksPage from "../pages/BooksPage.tsx";
import MainLayout from "../layouts/MainLayout.tsx";
import LogIn from "../pages/auth/LogIn.tsx";
import SignUp from "../pages/auth/SignUp.tsx";
import AuthLayout from "../layouts/AuthLayout.tsx";

type ProjectPageProps = {
    title: string;
};

function ProjectPage({ title }: ProjectPageProps) {
    return (
        <main style={{ padding: "38px" }}>
            <h1>{title}</h1>
            <p>이 페이지는 다음 작업에서 연결할 예정입니다.</p>
        </main>
    );
}

const AppRouter = () => {
    const routes: RouteObject[] = [
        {
            path: "/auth",
            element: <AuthLayout />,
            children: [
                { path: "login", element: <LogIn /> },
                { path: "signup", element: <SignUp /> },
            ],
        },
        {
            path: "/",
            element: <MainLayout />,
            children: [
                { index: true, element: <Home /> },
                { path: "about", element: <About /> },
                { path: "todo", element: <TodoPage /> },
                { path: "coin", element: <CoinPage /> },
                { path: "movie", element: <MoviePage /> },
                { path: "board", element: <ProjectPage title="Board" /> },
                { path: "rocket", element: <RocketPage /> },
                { path: "books", element: <BooksPage /> },
            ],
        },
    ];

    return createBrowserRouter(routes);
};

export default AppRouter;
