import Card from "./Card";
import { arrayData } from "../data/data";

function MainContainer() {
  return (
    <main className=" bg-red-300 flex justify-center items-center flex-col p-5 ">
      <h1>Esta es mi web</h1>
      <div className=" flex flex-wrap justify-center items-center gap-3">
        {/*  <Card
          title={arrayData[0].title}
          description={arrayData[0].description}
        /> */}
        {arrayData.map((data) => (
          <Card
            key={data.id}
            title={data.title}
            description={data.description}
            estilos={data.id %2 === 0 ? "bg-red-300" : "bg-green-300"}
          />
        ))}
      </div>
    </main>
  );
}

export default MainContainer;
