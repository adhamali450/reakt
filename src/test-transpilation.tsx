/*
  This is a test file to verify that the JSX transpilation works as expected.
  It uses the custom JSX runtime defined in src/jsx-runtime.ts.
*/

const App = () => {
  return (
    <div id="parent">
      <h1>The winner</h1>
      <h3>takes it all</h3>
    </div>
  );
};

console.log(JSON.stringify(App(), null, 2));
