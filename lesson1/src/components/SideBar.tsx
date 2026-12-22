import type { SideBarProps } from "../types";
import { Alert } from "../components/Alert";

export const SideBar = ({ links }: SideBarProps) => {
  return (
    <aside>
      <div className="links">
        <ul>
          <li>{links[0]}</li>
          <li>{links[1]}</li>
          <li>{links[2]}</li>
        </ul>
      </div>
      <div>
        <h3>Also some useful stuff down below:</h3>
        <div className="info">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni numquam
          tempora expedita omnis, voluptatum placeat similique fugiat error sed
          possimus!
        </div>
        <Alert type="info" message="Hello" />
        <Alert type="warning" />
      </div>
    </aside>
  );
};
