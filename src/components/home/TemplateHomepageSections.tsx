import TextScrollArea from "@/components/SliderElements/TextScrollSlider/TextScrollArea";
import PopularAreaOne from "@/components/SliderElements/PopularSlider/PopularAreaOne";
import WorkArea from "@/components/home/WorkArea";
import TrendingareaOne from "@/components/home/TrendingareaOne";
import FunctionBandsSectionOne from "@/components/home/FunctionBandsSectionOne";
import SpecialEventSliderOne from "@/components/SliderElements/SpecialEventSlider/SpecialEventSliderOne";
import TestimonialSliderOne from "@/components/SliderElements/TestimonialSlider/TestimonialSliderOne";
import LatestNewsOne from "@/components/home/LatestNewsOne";
import PartnerAreaSliderOne from "@/components/SliderElements/PartnerAreaSlider/PartnerAreaSliderOne";
import CtaArea from "@/components/home/CtaArea";

/** Envato homepage sections retained for reuse beneath the event hero. */
export default function TemplateHomepageSections() {
  return (
    <>
      <TextScrollArea />
      <PopularAreaOne />
      <WorkArea />
      <TrendingareaOne />
      <FunctionBandsSectionOne />
      <SpecialEventSliderOne />
      <TestimonialSliderOne />
      <LatestNewsOne />
      <PartnerAreaSliderOne />
      <CtaArea />
    </>
  );
}
