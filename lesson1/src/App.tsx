import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SideBar } from "./components/SideBar";
import "./index.css";
import { Main } from "./components/Main";

function App() {
  return (
    <div>
      <Header
        links={["Home", "About", "Contact"]}
        img="/src/assets/react.svg"
      />
      <div className="MainAndSideBar">
        <SideBar links={["Useful 1", "Useful 2", "Useful 3"]} />
        <Main />
      </div>

      <Footer
        licence="specialLicence"
        sponsors={["Sponsor 1", "Sponsor 2", "Sponsor 3"]}
      />
    </div>
  );
}

export default App;
