import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/app';
import '@/design-system/styles/globals.css';

const isEngineeringCheck =
  window.location.pathname.replace(/\/$/, '') === '/engineering-check';
if (isEngineeringCheck) document.title = '工程验证 · product-demo-starter';

const root = document.getElementById('root');
if (!root) throw new Error('缺少 React 挂载节点');
createRoot(root).render(
  <StrictMode>
    <App isEngineeringCheck={isEngineeringCheck} />
  </StrictMode>,
);
