import './App.css';
import Header from './Header.tsx';
import Hero from './Hero.tsx';
import ProgrammeOverview from './component/ProgrammeOverview';
import RegisterYourInterest from './component/RegisterYourInterest';
import SymposiumBenefits from './component/SymposiumBenefits';
import WhyAttend from './component/WhyAttend';
import AboutSymposium from './component/AboutSymposium';
import SymposiumOutcomes from './component/SymposiumOutcomes';
import OrganizingCommittee from './component/OrganizingCommittee';
import ScientificCommittee from './component/ScientificCommittee';
import PastParticipants from './component/PastParticipants';
import FAQ from './component/FAQ';
import GetInTouch from './component/GetInTouch';
import JoinSymposium from './component/JoinSymposium';
import Footer from './component/Footer';
function App() {
  return (
    <>
      <Header />
      <Hero />
      <ProgrammeOverview />
      <RegisterYourInterest />
      <SymposiumBenefits />
      <WhyAttend />
      <SymposiumOutcomes />
      <AboutSymposium />
      <OrganizingCommittee />
      <ScientificCommittee />
      <PastParticipants />
      <FAQ />
      <GetInTouch />
      <JoinSymposium />
      <Footer />
    </>
  );
}

export default App;
