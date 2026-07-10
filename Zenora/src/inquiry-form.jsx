import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ProjectInquiryForm from './components/ProjectInquiryForm';

const root = document.getElementById('inquiry-form-root');

if (root) {
  createRoot(root).render(
    <StrictMode>
      <ProjectInquiryForm />
    </StrictMode>
  );
}
