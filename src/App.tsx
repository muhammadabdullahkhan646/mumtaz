import React from 'react';
import Layout from './layout/layout';
import { useAuth } from './context/AuthContext';
import Authanticationlayout from './layout/Authenticationlayout';
import { ContactProvider } from './context/ContactContext'; // ✅

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <ContactProvider>
      {isAuthenticated ? <Layout /> : <Authanticationlayout />}
    </ContactProvider>
  );
};

export default App;
