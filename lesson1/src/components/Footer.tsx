interface FooterProps {
  licence: string;
  sponsors: string[];
}

export const Footer = ({ licence, sponsors }: FooterProps) => {
  return (
    <footer>
      <div className="licence">
        <h2>Licence: {licence}</h2>
      </div>
      <div className="sponsors">
        <h2>Our sponsors:</h2>
        <ul>
          <li>{sponsors[0]}</li>
          <li>{sponsors[1]}</li>
          <li>{sponsors[2]}</li>
        </ul>
      </div>
    </footer>
  );
};
