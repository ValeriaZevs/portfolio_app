import React from 'react';
import Portfolio from './Portfolio';
import { projects } from './data';

function App() {
  return <Portfolio projects={projects} />;
}

export default App;
