import { HomeHero } from "@/components/home/HomeHero";
import { Stakes } from "@/components/home/Stakes";
import { Problems } from "@/components/home/Problems";
import { Stages } from "@/components/home/Stages";
import { HowWeWork } from "@/components/home/HowWeWork";
import { Clock } from "@/components/home/Clock";
import { Close } from "@/components/home/Close";
import { ReadinessFragment, ConsentFragment, SafeguardsFragment } from "@/components/FragmentsMore";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Stakes />
      <Problems />
      <Stages plates={[<ReadinessFragment key="a" />, <ConsentFragment key="b" />, <SafeguardsFragment key="c" />]} />
      <HowWeWork />
      <Clock />
      <Close />
    </>
  );
}
