import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { minus, plus } from './redux/slice';
function App() {
  const dispatch = useDispatch();

  const cnt = useSelector((state) => {
    return state.countReducer.cnt;
  });

  return (
    <>
      <h1>COUNT</h1>
      <h2>cnt : {cnt}</h2>
      <button
        onClick={() => {
          dispatch(plus());
        }}
      >
        PLUS
      </button>
      <button
        onClick={() => {
          dispatch(minus());
        }}
      >
        MINUS
      </button>
    </>
  );
}

export default App;
