import "./Navigation.css";

function Navigation(props) {
  return (
    <header className="header">
      <h1 className="logo">CLARA LOPES</h1>
      <nav>
        <div className="navigation-header">{props.children}</div>
      </nav>
    </header>
  );
}

export default Navigation;
