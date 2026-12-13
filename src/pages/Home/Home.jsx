import Categories from "./Categories";
import Hero from "./Hero";
import NewArrivals from "./NewArrivals";
import NewSletter from "./NewSletter";
import Offbanner from "./Offbanner";

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <Offbanner />
      <NewSletter />
    </>
  );
};

export default Home;
