interface HeaderProps {
  links: string[];
  img: string;
}

export const Header = ({ links, img }: HeaderProps) => {
  return (
    <header>
      <div className="img">
        <img src={img} alt="logo" />
      </div>
      <div className="links">
        <a href="#">{links[0]}</a>
        <a href="#">{links[1]}</a>
        <a href="#">{links[2]}</a>
      </div>
    </header>
  );
};
