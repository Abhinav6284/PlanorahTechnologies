import { HomeHero } from "@/components/home/HomeHero";
import { Stakes } from "@/components/home/Stakes";
import { Stages } from "@/components/home/Stages";
import { CodeFirst } from "@/components/home/CodeFirst";
import { Close } from "@/components/home/Close";
import { ReadinessFragment, ConsentFragment, SafeguardsFragment } from "@/components/FragmentsMore";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Stakes />
      <Stages plates={[<ReadinessFragment key="a" />, <ConsentFragment key="b" />, <SafeguardsFragment key="c" />]} />
      <CodeFirst />
      <Close />
    </>
  );
}
