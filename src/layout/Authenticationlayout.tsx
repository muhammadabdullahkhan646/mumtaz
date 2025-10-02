import React from 'react';
import AuthRouter from "../routes/AuthRouter";

const Authanticationlayout: React.FC = () => {
  return (
    <main className="flex-grow-1 p-4 bg-light">
      <AuthRouter />
    </main>
  );
};

export default Authanticationlayout;
