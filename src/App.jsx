import "./App.css";
import { Card } from "./components/Card";
import {Hero} from './components/Hero'

function App() {
  return (
    <>
      {/* <div className="border-solid rounded-xl bg-amber-500 border-4">
        <h1 className="text-3xl font-bold underline">
          Integrated with Tailwind CSS
        </h1>
      </div> */}
      <Hero/>
      <div className="flex gap-0.5 justify-center">
        <Card
          title="Rock formation"
          imageUrl="https://static.vecteezy.com/system/resources/previews/001/435/455/non_2x/light-shining-through-rock-formation-free-photo.jpeg"
          imageAlt="Rock formation"
          summary="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque dolor
          dolores, officia est dignissimos adipisci incidunt."
        />
        <Card
          title="Mountain peak in Austria"
          imageUrl="https://static.vecteezy.com/system/resources/previews/001/223/301/non_2x/mountain-peak-in-austria-free-photo.jpg"
          imageAlt="Mountain peak in Austria"
          summary="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque dolor
          dolores, officia est dignissimos adipisci incidunt."
        />
        <Card
          title="Moraine Lake at sunset"
          imageAlt="Moraine Lake at sunseta"
          imageUrl="https://static.vecteezy.com/system/resources/previews/001/226/152/non_2x/moraine-lake-at-sunset-free-photo.jpeg"
          summary="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque dolor
          dolores, officia est dignissimos adipisci incidunt."
        />
      </div>
    </>
  );
}

export default App;
