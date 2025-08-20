import { CounterProvider } from "./components/contexts/counter/context";
import { useCounter } from "./components/contexts/counter/useCounter";
import { useTheme } from "./components/contexts/theme/ThemeContext";

const Popup = () => {
  const { theme, fontSize } = useTheme();
  return <div className={`bg-${theme}-500 font-[${fontSize}px]`}>팝업창</div>;
};

const CounterComponent = () => {
  const { count, add } = useCounter();

  return (
    <div>
      {count}카운터지요
      <button onClick={() => add(5)}>5 증가</button>
    </div>
  );
};

function App() {
  return (
    <CounterProvider>
      <CounterComponent />
    </CounterProvider>
  );
}

export default App;
