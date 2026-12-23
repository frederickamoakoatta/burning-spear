import Setting from "@/components/common/setting/Setting";
import HomeMainArea from "@/components/home/HomeMainArea";
import Wrapper from "@/layout/DefaultWrapper";

/**
 * Preserved Envato homepage composition.
 * Keep this available as a reference when the event homepage is redesigned.
 */
const TemplateHomepage = () => (
  <Wrapper>
    <div className="ms-all-content ms-content-mobile-space pt-130">
      <main>
        <HomeMainArea />
        <Setting />
      </main>
    </div>
  </Wrapper>
);

export default TemplateHomepage;
