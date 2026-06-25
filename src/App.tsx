import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { ApiListPage } from '@/pages/ApiListPage';
import { ApiDetailPage } from '@/pages/ApiDetailPage';
import { ApiEditorPage } from '@/pages/ApiEditorPage';
import { RequestLogPage } from '@/pages/RequestLogPage';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Toasts } from '@/components/common/Toasts';
import { useUiStore } from '@/stores/uiStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10_000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route
          index
          element={
            <ErrorBoundary>
              <DashboardPage />
            </ErrorBoundary>
          }
        />
        <Route path="/apis">
          <Route
            index
            element={
              <ErrorBoundary>
                <ApiListPage />
              </ErrorBoundary>
            }
          />
          <Route
            path="new"
            element={
              <ErrorBoundary>
                <ApiEditorPage />
              </ErrorBoundary>
            }
          />
          <Route
            path=":apiId"
            element={
              <ErrorBoundary>
                <ApiDetailPage />
              </ErrorBoundary>
            }
          />
          <Route
            path=":apiId/edit"
            element={
              <ErrorBoundary>
                <ApiEditorPage />
              </ErrorBoundary>
            }
          />
        </Route>
        <Route
          path="/logs"
          element={
            <ErrorBoundary>
              <RequestLogPage />
            </ErrorBoundary>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

function App() {
  const { confirmDialog, hideConfirm } = useUiStore();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <ConfirmDialog
          open={confirmDialog.open}
          title={confirmDialog.title}
          message={confirmDialog.message}
          onConfirm={() => {
            confirmDialog.onConfirm?.();
            hideConfirm();
          }}
          onCancel={hideConfirm}
        />
        <Toasts />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
