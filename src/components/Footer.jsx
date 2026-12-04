import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Vite.
        </p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
