import type { ProductItem } from "../types";
import { ProductCard } from "./ProductCard";
import { Section } from "./Section";

const products: ProductItem[] = [
  {
    id: "p1",
    title: "Бездротові навушники",
    price: 2999,
    description: "Чистий звук та активне шумозаглушення.",
    isSale: true,
    stockCount: 5,
  },
  {
    id: "p2",
    title: "Смарт-годинник",
    price: 4500,
    description: "Моніторинг здоров'я, GPS і крокомір.",
    isSale: false,
    isNew: true,
    stockCount: 2,
  },
  {
    id: "p3",
    title: "Портативна колонка",
    price: 1800,
    description: "Вологозахист IPX7 та 12 годин автономності.",
    isSale: true,
    stockCount: 0,
  },
];

const productsOnSale: ProductItem[] = products.filter(
  (product) => product.isSale,
);

const amountOfProductsOnSale = productsOnSale.length;

export const Main = () => {
  return (
    <div className="Main">
      <h1>Hello Mykola</h1>
      <h3>Paragraph 1</h3>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Exercitationem
        aspernatur quo quis qui vero aut sit, in quisquam earum, nostrum
        molestiae sequi corrupti eveniet quas officia unde corporis deleniti!
        Eum, similique porro adipisci, molestias enim blanditiis illum doloribus
        quod facere at vero, aspernatur aperiam iusto commodi laborum dolore
        corporis aliquid ipsum dignissimos explicabo deleniti fugit id. Debitis
        consequuntur porro at minus eos animi quasi recusandae mollitia saepe
        quisquam inventore nam dignissimos quas quo necessitatibus dicta
        temporibus voluptates quidem, voluptas distinctio a sed magnam minima
        cupiditate? Nam praesentium et odit, eaque hic quo, voluptatibus iusto
        sunt enim fugiat impedit, in commodi.
      </p>
      <Section
        title="This is the title of the section"
        className="ProductSection"
        footer={<h4>{amountOfProductsOnSale} products on sale</h4>}
      >
        <ProductCard prods={products} />
      </Section>

      <h3>Paragraph 2</h3>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem
        omnis tempore aliquid ad accusamus fugit eius eos quibusdam, qui eaque
        harum amet quae deserunt nesciunt beatae, ut nihil recusandae aperiam.
      </p>
      <div className="imgAndText">
        <img src="/src/assets/hero.png" alt="hero" />
        <h4>This is the image of the hero</h4>
      </div>
    </div>
  );
};
