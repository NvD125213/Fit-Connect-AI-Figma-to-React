import { useNavigate } from "react-router-dom";
import { BRAND } from "../../constants/figmaShared";

const MAP = {
  maps: "https://www.figma.com/api/mcp/asset/5fce1a78-61d6-4937-9f14-29e78ccfb1c8",
  dumbbell:
    "https://www.figma.com/api/mcp/asset/6585a071-7b6f-43e5-b294-469a306f08b8",
  searchShape:
    "https://www.figma.com/api/mcp/asset/09300f7e-e102-42da-a129-06c746c9f8df",
  pinOuter:
    "https://www.figma.com/api/mcp/asset/1962de4d-1fa5-4027-8141-f4ff94ef61c0",
  pinInner:
    "https://www.figma.com/api/mcp/asset/53293cbf-d2b3-4175-bb76-76667b03978b",
  locate:
    "https://www.figma.com/api/mcp/asset/6dc5cda9-79ae-493f-9631-4f06e2a63b34",
  rect15:
    "https://www.figma.com/api/mcp/asset/54827921-b1d1-441e-998f-81ada36485fb",
  rect16:
    "https://www.figma.com/api/mcp/asset/1259db23-67d4-4463-9a76-8f98ba285963",
  rect17:
    "https://www.figma.com/api/mcp/asset/7dc2baa4-5e17-4749-80e1-f9a8c6adefc8",
  rect18:
    "https://www.figma.com/api/mcp/asset/a276336c-7b7a-4eac-b2da-a847d360b793",
  location:
    "https://www.figma.com/api/mcp/asset/64737117-8d03-45b9-99d8-801f8e395701",
  star: "https://www.figma.com/api/mcp/asset/a66f70a4-a3e9-4f8e-8f43-5ec62e1a3d5e",
  segmentCheck:
    "https://www.figma.com/api/mcp/asset/616a807e-5f9e-4a86-b15f-28dd5c66fc6e",
} as const;

const cardShadow = "shadow-[0_4px_4px_rgba(0,0,0,0.25)]";

const GYMS = [
  {
    id: "1",
    title: "LinhNam Fitness - Linh Nam",
    distance: "0.4 km",
    rating: "4.5",
    image: MAP.rect17,
  },
  {
    id: "2",
    title: "Strong Fitness - Tân Mai",
    distance: "0.7 km",
    rating: "4.2",
    image: MAP.rect18,
  },
  {
    id: "3",
    title: "Girl Fitness - Đông Thiên",
    distance: "1 km",
    rating: "4.0",
    image: MAP.rect15,
  },
  {
    id: "4",
    title: "Healthy Fitness - Thúy Lĩnh",
    distance: "3 km",
    rating: "3.7",
    image: MAP.rect16,
  },
] as const;

const MARKERS = [
  { left: "41%", top: "28%" },
  { left: "52%", top: "38%" },
  { left: "67%", top: "32%" },
  { left: "58%", top: "55%" },
  { left: "48%", top: "68%" },
] as const;

function MapMarker({ left, top }: { left: string; top: string }) {
  return (
    <div
      className="pointer-events-none absolute z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center"
      style={{ left, top }}>
      <div className="relative h-[46px] w-[34px]">
        <img
          src={MAP.pinOuter}
          alt=""
          className="absolute inset-0 size-full object-contain"
        />
        <img
          src={MAP.pinInner}
          alt=""
          className="absolute left-[13px] top-[9px] size-[26px] object-contain"
        />
        <img
          src={MAP.dumbbell}
          alt=""
          className="absolute left-[12px] top-[10px] size-[23px] object-contain"
        />
      </div>
    </div>
  );
}

function GymCard({
  title,
  distance,
  rating,
  imageSrc,
}: {
  title: string;
  distance: string;
  rating: string;
  imageSrc: string;
}) {
  return (
    <article
      className={`flex gap-3 rounded-[10px] bg-white p-3 pr-4 ${cardShadow}`}>
      <div className="h-[81px] w-[101px] shrink-0 overflow-hidden rounded-[10px]">
        <img src={imageSrc} alt="" className="size-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-sans text-[14px] font-black text-black">{title}</h3>
        <div className="mt-1 flex items-center gap-6">
          <span className="flex items-center gap-1 font-sans text-[14px] font-medium text-black">
            <img
              src={MAP.location}
              alt=""
              className="size-[23px] object-contain"
            />
            {distance}
          </span>
          <span className="flex items-center gap-1 font-sans text-[14px] font-medium text-black">
            <img src={MAP.star} alt="" className="size-[23px] object-contain" />
            {rating}
          </span>
        </div>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            className="rounded-[10px] bg-fc-bgTo px-3 py-1 font-sans text-[14px] font-medium text-fc-primaryDark">
            Chỉ đường
          </button>
          <button
            type="button"
            className="rounded-[10px] bg-fc-primaryDark px-4 py-1 font-sans text-[14px] font-medium text-white">
            Liên hệ
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Map() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col bg-white">
      <header className="rounded-b-[100px] bg-fc-header px-6 pb-8 pt-6">
        <div className="flex items-center justify-center gap-2">
          <img
            src={BRAND.logo}
            alt="FitConnect"
            className="h-[63px] w-[86px] object-contain"
          />
          <img
            src={BRAND.logoText}
            alt=""
            className="h-[33px] w-[188px] max-w-[50%] object-contain"
          />
        </div>
      </header>

      <div className="border-b border-neutral-200 bg-white px-3 py-2">
        <div className="flex h-[48px] w-full max-w-[360px] overflow-hidden rounded-full border border-[#79747e]">
          <button
            type="button"
            onClick={() => navigate("/map")}
            className="flex flex-1 items-center justify-center gap-2 rounded-bl-full rounded-tl-full border-r border-[#79747e] bg-[#b2d5ff] px-3 text-[14px] font-medium text-[#4a4459] transition-colors duration-200">
            <img
              src={MAP.segmentCheck}
              alt=""
              className="size-[18px] object-contain"
            />
            PHÒNG TẬP
          </button>
          <button
            type="button"
            onClick={() => navigate("/coach")}
            className="flex flex-1 items-center justify-center gap-2 rounded-br-full rounded-tr-full bg-white px-3 text-[14px] font-medium text-[#1d1b20] transition-colors duration-200">
            HUẤN LUYỆN VIÊN
          </button>
        </div>
      </div>

      <div className="relative h-[min(42vh,320px)] w-full overflow-hidden bg-neutral-100">
        <img
          src={MAP.maps}
          alt=""
          className="absolute inset-0 size-full object-cover mix-blend-luminosity"
        />
        <div className="absolute inset-x-0 top-3 z-20 flex justify-center px-4">
          <div className="relative flex h-12 w-full max-w-[340px] items-center overflow-hidden rounded-full bg-white/95 px-4 shadow-md backdrop-blur-sm">
            <img
              src={MAP.searchShape}
              alt=""
              className="size-5 shrink-0 object-contain opacity-70"
            />
            <p className="ml-2 truncate text-left font-sans text-[14px] font-bold text-[#333]">
              Where are you going to?
            </p>
          </div>
        </div>
        {MARKERS.map((pos, i) => (
          <MapMarker key={i} left={pos.left} top={pos.top} />
        ))}
        <button
          type="button"
          aria-label="Vị trí của tôi"
          className="absolute bottom-3 right-4 z-20 size-14 transition-transform hover:scale-105 active:scale-95">
          <img
            src={MAP.locate}
            alt=""
            className="size-full object-contain drop-shadow-md"
          />
        </button>
      </div>

      <section
        className="flex flex-1 flex-col rounded-t-[24px] px-4 pb-24 pt-4"
        style={{
          background: "linear-gradient(224deg, #e8f3fd 1.5%, #7ebdda 99.2%)",
        }}>
        <div
          className={`mx-auto rounded-[20px] bg-white px-8 py-2 ${cardShadow}`}>
          <h2 className="text-center font-sans text-[16px] font-bold text-fc-primaryDark">
            PHÒNG TẬP GẦN ĐÂY
          </h2>
        </div>
        <div className="mt-5 flex flex-col gap-4">
          {GYMS.map((g) => (
            <GymCard
              key={g.id}
              title={g.title}
              distance={g.distance}
              rating={g.rating}
              imageSrc={g.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
