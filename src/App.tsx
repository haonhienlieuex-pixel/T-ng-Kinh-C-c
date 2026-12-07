import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { StudySpaceProvider } from './context/StudySpaceContext';
import { StudyAudioProvider } from './context/AudioContext';
import { AppUiProvider, useAppUi } from './context/AppUiContext';
import { MainLayout } from './components/layout/MainLayout';
import { WebIntroOverlay } from './components/common/WebIntroOverlay';
import { EasterEggModal } from './components/common/EasterEggModal';
import { HomePage } from './pages/HomePage';
import { SubjectPage } from './pages/SubjectPage';
import { LessonPage } from './pages/LessonPage';
import { FormulaLibraryPage } from './pages/FormulaLibraryPage';
import { StudyGuidesPage } from './pages/StudyGuidesPage';
import { ResourceCenterPage } from './pages/ResourceCenterPage';
import { StudySpacePage } from './pages/StudySpacePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

const AppOverlays: React.FC = () => {
  const { introVisible, dismissIntro, activeEasterEgg, closeEasterEgg } = useAppUi();
  return (
    <>
      <WebIntroOverlay visible={introVisible} onDismiss={dismissIntro} />
      <EasterEggModal kind={activeEasterEgg} onClose={closeEasterEgg} />
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <StudySpaceProvider>
        <StudyAudioProvider>
          <AppUiProvider>
            <BrowserRouter>
              <ScrollToTop />
              <AppOverlays />
              <MainLayout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/mon/:slug" element={<SubjectPage />} />
                  <Route path="/bai-hoc/:lessonId" element={<LessonPage />} />
                  <Route path="/cong-thuc" element={<FormulaLibraryPage />} />
                  <Route path="/cach-hoc" element={<StudyGuidesPage />} />
                  <Route path="/hoc-lieu" element={<ResourceCenterPage />} />
                  <Route path="/goc-hoc-tap" element={<StudySpacePage />} />
                  <Route path="/tim-kiem" element={<SearchResultsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </MainLayout>
            </BrowserRouter>
          </AppUiProvider>
        </StudyAudioProvider>
      </StudySpaceProvider>
    </ThemeProvider>
  );
}
