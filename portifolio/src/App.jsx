import "./components/Navigation.css";
import Navigation from "./components/Navigation";

function App() {
  return (
    <div>
      <nav>
        <Navigation>
          <ul>
            <li>ABOUT ME</li>
            <li>PROJECTS</li>
            <li>CONTACT ME</li>
          </ul>
        </Navigation>
      </nav>
    </div>
  );
}

export default App;
