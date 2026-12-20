import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CompareBar } from '../features/courses/components/CompareBar';
import { RegistrationModal } from '../features/registration/components/RegistrationModal';
import { fetchCourses } from '../features/courses/coursesSlice';
import { useScrollToTop } from '../hooks/useScrollToTop';

export function MainLayout() {
  useScrollToTop();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#1E1B18]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
      <RegistrationModal />
    </div>
  );
}
