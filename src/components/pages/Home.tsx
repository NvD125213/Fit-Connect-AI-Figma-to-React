import type { ReactNode } from "react";
import { BRAND } from "../../constants/figmaShared";

/** Ảnh từ Figma MCP — URL có thể hết hạn sau ~7 ngày; nên tải về `src/assets/` khi ổn định. */
const ASSETS = {
  character:
    "https://www.figma.com/api/mcp/asset/b5e20e56-0fc5-4527-bf4b-fb8dbee053db",
  workoutThumb:
    "https://www.figma.com/api/mcp/asset/826e4d31-35b5-4e66-b067-a4619818ac82",
  activityWorkout:
    "https://www.figma.com/api/mcp/asset/ec4d4492-1ccd-4a6d-8738-dca90ccc94e3",
  activityFood:
    "https://www.figma.com/api/mcp/asset/31fbef8a-89c3-4278-a20f-51d83692aae4",
  group11:
    "https://www.figma.com/api/mcp/asset/a603821d-21b7-40b0-a9b1-0af9b4a6beb9",
} as const;

const cardShadow = "shadow-[0_4px_4px_rgba(0,0,0,0.25)]";
const btnInset =
  "shadow-[inset_0_12px_12px_rgba(255,255,255,0.12),inset_0_-2px_2px_rgba(48,48,48,0.1)]";

function MetricBubbleR({
  label,
  value,
  valueClassName = "text-[14px]",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div
      className={`flex h-[59px] w-[101px] max-w-full flex-col items-center justify-center rounded-br-[10px] rounded-tl-[10px] rounded-tr-[10px] bg-white px-1 ${cardShadow}`}>
      <p className="text-center font-lexend text-[10px] font-normal text-fc-green">
        {label}
      </p>
      <p
        className={`text-center font-lexend font-black leading-tight text-fc-primary ${valueClassName}`}>
        {value}
      </p>
    </div>
  );
}

function MetricBubbleL({
  label,
  value,
  valueClassName = "text-[11px]",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div
      className={`flex h-[59px] w-[101px] max-w-full flex-col items-center justify-center rounded-bl-[10px] rounded-tl-[10px] rounded-tr-[10px] bg-white px-1 ${cardShadow}`}>
      <p className="text-center font-lexend text-[10px] font-normal text-fc-green">
        {label}
      </p>
      <p
        className={`text-center font-lexend font-black leading-tight text-fc-primary ${valueClassName}`}>
        {value}
      </p>
    </div>
  );
}

function CoachCard() {
  return (
    <div
      className={`flex h-[140px] w-[102px] max-w-full flex-col rounded-bl-[19px] rounded-br-[19px] bg-white px-2 pt-2 ${cardShadow}`}>
      <p className="text-center font-pacifico text-[14px] text-black">
        Thảo ơi,
      </p>
      <div className="mt-2 text-center font-lexend text-[11px] font-normal leading-snug text-black">
        <p className="text-fc-green">140cm - 50kg</p>
        <p className="mt-1">Bạn đã giảm được 3kg trong 20 ngày qua.</p>
        <p className="mt-1">Cố lên nha</p>
      </div>
    </div>
  );
}

function WorkoutPlanCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article
      className={`w-[200px] max-w-[85vw] shrink-0 snap-start rounded-[5px] border border-fc-primaryDark bg-white p-3 ${cardShadow}`}>
      <h3 className="text-center font-lexend text-[11px] font-black text-black">
        {title}
      </h3>
      <div className="mt-2 flex gap-2">
        <div className="h-[61px] w-[63px] shrink-0 overflow-hidden rounded">
          <img
            src={ASSETS.workoutThumb}
            alt=""
            className="size-full object-cover"
          />
        </div>
        <p className="min-w-0 flex-1 text-center font-lexend text-[10px] font-normal leading-snug text-black">
          {description}
        </p>
      </div>
      <div className="mt-2 flex justify-center gap-1.5">
        <button
          type="button"
          className={`relative flex h-[18px] w-[39px] items-center justify-center overflow-hidden rounded-lg border border-fc-borderSoft bg-white font-sans text-[10px] font-medium text-fc-ink ${btnInset}`}>
          Sửa
        </button>
        <button
          type="button"
          className={`relative flex h-[18px] w-[37px] items-center justify-center overflow-hidden rounded-lg bg-fc-btn font-sans text-[10px] font-medium text-white ${btnInset}`}>
          Dùng
        </button>
      </div>
    </article>
  );
}

function ActivityCard({
  title,
  imageSrc,
  lines,
  showArrow,
}: {
  title: string;
  imageSrc: string;
  lines: ReactNode;
  showArrow?: boolean;
}) {
  return (
    <article
      className={`relative w-[min(100%,368px)] shrink-0 snap-center rounded-[10px] border border-fc-primary bg-white p-3 sm:min-w-[320px] ${cardShadow}`}>
      <h3 className="font-lexend text-[12px] font-black text-black">{title}</h3>
      <div className="mt-3 flex gap-3">
        <div className="relative h-[118px] w-[120px] shrink-0 overflow-hidden rounded">
          <img src={imageSrc} alt="" className="size-full object-cover" />
          {showArrow ? (
            <img
              src={ASSETS.group11}
              alt=""
              className="absolute bottom-2 right-1 size-[37px] object-contain"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1 font-sans text-[12px] font-medium text-black">
          {lines}
        </div>
      </div>
      <button
        type="button"
        className="mt-3 w-full rounded-[20px] bg-fc-primary py-2 font-lexend text-[12px] font-black text-white">
        XEM CHI TIẾT
      </button>
    </article>
  );
}

export default function Home() {
  return (
    <div className="bg-linear-to-b from-fc-bgFrom to-fc-bgTo font-sans text-fc-ink antialiased">
      <div className="mx-auto w-full max-w-[420px]">
        {/* Header */}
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

        <p className="mt-4 text-center font-pacifico text-[24px] text-fc-primary">
          Hi, Trần Phương Thảo
        </p>

        {/* Hero — nhân vật + thẻ chỉ số */}
        <section className="relative mt-4 px-3">
          <div
            className="pointer-events-none absolute inset-x-4 top-8 h-40 rounded-[100%] bg-linear-to-r from-[#b2d5ff]/60 to-[#e6f5ff]/90 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-1 pt-2">
            <div className="z-10 flex w-[28%] max-w-[102px] flex-col gap-3">
              <MetricBubbleL
                label="BMI"
                value="25.5 (thừa cân)"
                valueClassName="text-[11px] leading-tight"
              />
              <CoachCard />
            </div>
            <div className="pointer-events-none absolute left-1/2 top-0 z-0 flex w-[46%] -translate-x-1/2 justify-center pt-2">
              <img
                src={ASSETS.character}
                alt=""
                className="h-[220px] w-auto max-w-none object-contain object-bottom"
              />
            </div>
            <div className="z-10 flex w-[28%] max-w-[102px] flex-col gap-3">
              <MetricBubbleR label="MỤC TIÊU" value="45KG" />
              <MetricBubbleR
                label="THỜI GIAN TẬP"
                value="35p / 45p"
                valueClassName="text-[13px]"
              />
              <MetricBubbleR
                label="CALORIES"
                value="1000 / 1200"
                valueClassName="text-[13px]"
              />
            </div>
          </div>
        </section>

        {/* AI tạo lịch */}
        <section className="relative z-10 mt-10 px-4">
          <div
            className={`flex h-10 w-full max-w-[311px] items-center overflow-hidden rounded-[10px] bg-white pr-0 ${cardShadow}`}>
            <p className="flex-1 truncate pl-5 font-lexend text-[12px] font-normal text-black">
              Bạn muốn lịch tập như thế nào?
            </p>
            <button
              type="button"
              className="flex h-full w-[89px] shrink-0 flex-col items-center justify-center bg-[linear-gradient(-71deg,#2a52e2_1.67%,#5272e4_90.36%)] px-1 font-lexend text-[11px] font-black leading-tight text-white">
              <span>AI</span>
              <span>TẠO LỊCH</span>
            </button>
          </div>
        </section>

        {/* Lịch tập — cuộn ngang */}
        <section className="mt-6">
          <div className="flex gap-4 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:thin] snap-x snap-mandatory">
            <WorkoutPlanCard
              title="Lịch tập giảm mỡ toàn thân"
              description="Ưu tiên cho các bài tập Cardio để giảm cân trước"
            />
            <WorkoutPlanCard
              title="Lịch tập cardio và kháng lực"
              description="Tập cardio + gym sẽ mang lại hiệu quả gấp 2 lần"
            />
          </div>
        </section>

        {/* Hoạt động gần đây */}
        <section className="mt-8 bg-white/80 px-2 py-4">
          <h2 className="mb-4 text-center font-lexend text-[13px] font-black text-fc-primaryDark">
            HOẠT ĐỘNG GẦN ĐÂY
          </h2>
          <div className="flex gap-4 overflow-x-auto px-2 pb-22 [scrollbar-width:thin] snap-x">
            <ActivityCard
              title="PHÂN TÍCH TIÊU CALO CHI TIẾT TRONG LUYỆN TẬP"
              imageSrc={ASSETS.activityWorkout}
              showArrow
              lines={
                <>
                  <p>
                    Chạy bộ (10p) - <span className="font-black">180 kcal</span>
                  </p>
                  <p>
                    Cardio (20p) - <span className="font-black">400 kcal</span>
                  </p>
                  <p>
                    Squart (5p) - <span className="font-black">50 kcal</span>
                  </p>
                  <p className="font-black">Chưa tập (10p) - Hãy bổ sung</p>
                </>
              }
            />
            <ActivityCard
              title="PHÂN TÍCH NẠP CALO CHI TIẾT TRONG NGÀY"
              imageSrc={ASSETS.activityFood}
              lines={
                <>
                  <p>
                    Bánh mì - <span className="font-black">200 kcal</span>
                  </p>
                  <p>
                    Bún đậu - <span className="font-black">500 kcal</span>
                  </p>
                  <p>
                    Cháo lòng - <span className="font-black">300 kcal</span>
                  </p>
                  <p className="font-black">Chưa tập (10p) - Hãy bổ sung</p>
                </>
              }
            />
          </div>
        </section>
      </div>
    </div>
  );
}
