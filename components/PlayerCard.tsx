import Image from "next/image";
import { player } from "@/data/site";
import CardTilt from "./CardTilt";

const shield =
  "[clip-path:polygon(0_6%,14%_6%,22%_0,78%_0,86%_6%,100%_6%,100%_84%,50%_100%,0_84%)]";

export default function PlayerCard(): React.JSX.Element {
  return (
    <CardTilt>
      <div className={`bg-murram p-1.5 ${shield}`}>
        <div className={`bg-chalk px-5 pt-6 pb-14 text-night ${shield}`}>
          <div className="relative h-64">
            <div className="absolute inset-y-0 right-0 w-4/5">
              <Image
                src={player.portrait}
                alt="Placeholder for Henry’s portrait"
                fill
                preload
                sizes="270px"
                className="object-cover"
              />
            </div>
            <p className="relative w-fit font-head leading-none">
              <span className="block text-6xl font-bold">{player.rating}</span>
              <span className="text-2xl">{player.position}</span>
            </p>
          </div>
          <figcaption className="border-y-2 border-deep py-2 text-center font-head text-3xl font-bold">
            {player.name}
          </figcaption>
          <dl className="mx-auto mt-3 grid w-fit grid-cols-2 gap-x-10 text-xl">
            {player.stats.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-row-reverse justify-end gap-2"
              >
                <dt>{label}</dt>
                <dd className="font-bold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </CardTilt>
  );
}
