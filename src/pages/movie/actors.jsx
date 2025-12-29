import { Splide, SplideSlide } from "@splidejs/react-splide";
import { BASE_IMG_URL } from "../../constants";

const Actors = ({ cast }) => {
  // aktörün fotosunu belirle
  const getPicture = (actor) => {
    return actor.profile_path
      ? BASE_IMG_URL + actor.profile_path
      : actor.gender === 1
      ? "/woman.jpg"
      : actor.gender === 2
      ? "/man.jpg"
      : "/default.webp";
  };

  return (
    <div className="mb-15">
      <h2 className="font-semibold text-lg md:text-xl my-5">Oyuncular</h2>

      <Splide
        options={{
          gap: "20px",
          autoWidth: true,
          pagination: false,
        }}
      >
        {cast.map((actor) => (
          <SplideSlide>
            <div className="w-40 h-full flex flex-col">
              <img
                src={getPicture(actor)}
                alt={actor.name}
                className="size-full rounded object-cover shadow"
              />
              <h2 className="text-center font-semibold mt-2 line-clamp-1">
                {actor.name}
              </h2>
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default Actors;
