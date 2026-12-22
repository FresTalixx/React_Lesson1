import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SideBar } from "./components/SideBar";
import "./index.css";
import { Main } from "./components/Main";
import type { MenuItem, UserProfile } from "./types";
import { Section } from "./components/Section";

const menuItems: MenuItem[] = [
  { id: "m1", label: "Головна", link: "#home" },
  { id: "m2", label: "Каталог", link: "#catalog" },
  { id: "m3", label: "Про нас", link: "#about" },
  { id: "m4", label: "Контакти", link: "#contacts" },
];

var userProfile: UserProfile = {
  username: "string",
  isLoggedIn: false,
  isOnline: false,
};

function App() {
  return (
    <div className="App">
      <Header
        links={menuItems}
        img="../src/assets/react.svg"
        user={userProfile}
      />
      <div className="MainAndSideBar">
        <Section
          title="This is the title of the section"
          className="SideBarSection"
        >
          <SideBar links={["Useful 1", "Useful 2", "Useful 3"]} />
        </Section>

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
