import Calculator from "./components/calculator";
import Footer from "./components/footer";
import Header from "./components/header";
import ThemaDark from "./components/themeDark";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Calculator />
      </main>
      <footer>
        <ThemaDark />
        <Footer />
      </footer>
    </div>
  );
}
