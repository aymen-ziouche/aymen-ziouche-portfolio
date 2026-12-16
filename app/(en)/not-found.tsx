import { Bar, Foot } from "@/components/Read";
import "@/components/two/two.css";
import "@/components/read.css";

export default function NotFound() {
  return (
    <div className="two read bg-wajed">
      <title>Page not found | Aymen Ziouche</title>
      <Bar lang="en" />
      <main>
        <header className="rd-head">
          <h1>You tapped here. Nothing happened there.</h1>
          <p className="lead">This page doesn&apos;t exist, or it moved. The home page and the blog still work.</p>
          <div className="hero-c">
            <a className="btn" href="/">Go home</a>
            <a className="btn line" href="/blog">Read the blog</a>
          </div>
        </header>
      </main>
      <Foot lang="en" />
    </div>
  );
}
