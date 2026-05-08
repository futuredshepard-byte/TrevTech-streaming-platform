import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";
import PlayerBar from "./PlayerBar";

export default function Layout({ children }) {
  return (
    <div className="layout">
      <Header />

      <div className="content-area">
        <Sidebar />

        <main className="page">{children}</main>
      </div>

      <PlayerBar />
      <Footer />
    </div>
  );
}
