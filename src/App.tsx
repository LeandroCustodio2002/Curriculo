import { AsciiField } from './components/AsciiField';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FormationsSection } from './components/FormationsSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { TechnologiesSection } from './components/TechnologiesSection';

export function App() {
    return (
        <>
            <AsciiField />

            <a className="skip-link" href="#main">
                Pular para o conteúdo
            </a>

            <Header />

            <main id="main">
                <Hero />
                <ContactSection />
                <FormationsSection />
                <TechnologiesSection />
                <ProjectsSection />
            </main>

            <Footer />
        </>
    );
}
