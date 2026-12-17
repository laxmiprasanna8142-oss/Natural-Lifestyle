import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LifestyleCompanion } from './components/companion/LifestyleCompanion';
import { HealthDataProvider, useHealthData } from './context/HealthDataContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AnimationsPage } from './pages/AnimationsPage';
import { AuthPage } from './pages/AuthPage';
import { DailyWisdomPage } from './pages/DailyWisdomPage';
import { ExpertsPage } from './pages/ExpertsPage';
import { HomePage } from './pages/HomePage';
import { IndiaUncoveredPage } from './pages/IndiaUncoveredPage';
import { JournalPage } from './pages/JournalPage';
import { LibraryPage } from './pages/LibraryPage';
import { PresentPage } from './pages/PresentPage';
import { RemindersPage } from './pages/RemindersPage';
import { TvDisplayPage } from './pages/TvDisplayPage';

const AppRoutes: React.FC = () => {
  const { reducedMotion } = useHealthData();

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/health" element={<LibraryPage domain="health" />} />
          <Route path="/study" element={<LibraryPage domain="study" />} />
          <Route path="/present/:topicId" element={<PresentPage />} />
          <Route path="/experts" element={<ExpertsPage />} />
          <Route path="/india-uncovered" element={<IndiaUncoveredPage />} />
          <Route path="/daily-wisdom" element={<DailyWisdomPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/animations" element={<AnimationsPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/login" element={<AuthPage initialMode="login" />} />
          <Route path="/register" element={<AuthPage initialMode="register" />} />
          <Route path="/account" element={<AuthPage initialMode="account" />} />
          <Route path="/display" element={<TvDisplayPage />} />
          <Route path="/display/:topicId" element={<TvDisplayPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <LifestyleCompanion />
      </BrowserRouter>
    </MotionConfig>
  );
};

export const App: React.FC = () => {
  return (
    <HealthDataProvider>
      <AppRoutes />
    </HealthDataProvider>
  );
};

export default App;
