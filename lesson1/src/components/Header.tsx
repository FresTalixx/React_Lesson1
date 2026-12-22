import type { HeaderProps } from "../types";

export const Header = ({ links, img, user }: HeaderProps) => {
  var { username, isLoggedIn, isOnline } = user;

  return (
    <header>
      <div className="img">
        <img src={img} alt="logo" />
      </div>
      <div className="links">
        {links.map((link) => (
          <div className="link">
            <a key={link.id} href={link.link}>
              {link.label}
            </a>
          </div>
        ))}
      </div>
      <div className="greeting">
        {isLoggedIn === true ? (
          <>
            <h3>Вітаємо, {username}!</h3>
            <p className={`IsOnline ${isOnline}`}>
              {isOnline ? "Online" : "Offline"}
            </p>
            <button className="SignOutButton">Sign out</button>
            <h4 className="UserRole">User Role: {user.role ?? "user"}</h4>
          </>
        ) : (
          <>
            <p className={`IsOnline ${isOnline}`}>
              {isOnline ? "Online" : "Offline"}
            </p>
            <button className="LogInButton">Sign In</button>
          </>
        )}
      </div>
    </header>
  );
};
