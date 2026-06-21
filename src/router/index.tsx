import { FC, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { routes } from "./routes";

const AppRoutes: FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                {routes.map(({ isIndex, path, page: Page }) => (
                    <Route
                        key={path || "index"}
                        index={isIndex}
                        path={path}
                        element={
                            <Suspense fallback={<div>Loading...</div>}>
                                <Page />
                            </Suspense>
                        }
                    />
                ))}
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;