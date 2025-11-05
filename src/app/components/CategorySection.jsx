// src/app/components/CategorySection.jsx
import CategoryCard from "./CategoryCard";


export default function CategorySection() {
  const categories = [
    {
      id: 1,
      name: "Headphones",
      image: "/assets/products/image-category-thumbnail-headset.png",
      link: "/headphones",
    },
    {
      id: 2,
      name: "Speakers",
      image: "/assets/products/image-category-thumbnail-speakers.png",
      link: "/speakers",
    },
    {
      id: 3,
      name: "Earphones",
      image: "/assets/products/image-category-thumbnail-earphone.png",
      link: "/earphones",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          name={category.name}
          image={category.image}
          link={category.link}
        />
      ))}
    </section>
  );
}
