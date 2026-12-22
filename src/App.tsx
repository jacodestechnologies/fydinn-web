import { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Cookies from "@/pages/Cookies";
import Contact from "@/pages/Contact";
import DeleteAccount from "@/pages/DeleteAccount";
import ChildSafety from "@/pages/ChildSafety";
import SharedProfile from "@/pages/SharedProfile";

const HOME_TITLE = "MeantGo — Explore with Intent";

const PAGE_TITLES: Record<string, string> = {
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
  "/cookies": "Cookie Policy",
  "/contact": "Contact",
  "/delete-account": "Delete Your Account",
  "/child-safety": "Child Safety",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const page = PAGE_TITLES[pathname.replace(/\/+$/, "")];
    document.title = page ? `${page} · MeantGo` : HOME_TITLE;
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const [searchParams] = useSearchParams();
  // In-app WebView (MeantGo) appends ?app=1 — hide marketing chrome so the
  // native AppBar is the only navigation chrome.
  const hideChrome = searchParams.get("app") === "1";

  return (
    <div
      className={`flex flex-col min-h-dvh ${
        theme === "dark" ? "bg-surface text-text-main" : "bg-warm-cream text-ink"
      }`}
    >
      {!hideChrome && <Nav />}
      <main className="flex-1">{children}</main>
      {!hideChrome && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/privacy"
            element={
              <Layout>
                <Privacy />
              </Layout>
            }
          />
          <Route
            path="/terms"
            element={
              <Layout>
                <Terms />
              </Layout>
            }
          />
          <Route
            path="/cookies"
            element={
              <Layout>
                <Cookies />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route
            path="/delete-account"
            element={
              <Layout>
                <DeleteAccount />
              </Layout>
            }
          />
          <Route
            path="/child-safety"
            element={
              <Layout>
                <ChildSafety />
              </Layout>
            }
          />
          <Route path="/p/:token" element={<SharedProfile />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
