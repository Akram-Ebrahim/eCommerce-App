import { createRoot } from 'react-dom/client';
import AppRouter from '@routes/AppRouter';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@styles/global.css';
// redux
import { Provider } from 'react-redux';
import { store, persistor } from '@store';
import { PersistGate } from 'redux-persist/integration/react';
// axios configurations
import "@services/axios-global";

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <AppRouter />
    </PersistGate>
  </Provider>
)
