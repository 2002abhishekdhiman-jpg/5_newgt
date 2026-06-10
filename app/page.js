import Image from "next/image";
import Carousel from "./components/Carousal";
import Destination from "./components/Destination";
import StatsCards from "./components/StatsCards";
import Form from "./components/Form";

export default function Home() {

  return (
    <div>
      <Carousel/>
      <Destination/>
      <StatsCards/>
      <Form/>
    </div>
  );
}
