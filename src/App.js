import { useState, useRef } from "react";
import "./App.css";
import Wheel from "./components/Wheel/Wheel";
import useLocalStorage from "./hooks/useLocalStorage";
import History from "./components/History/History";

function App() {
  const [history, setHistory] = useLocalStorage("history", [])
  const [stats, setStats] = useLocalStorage("stats", {
    totalAttempts: 0,
    wins: 0,
    loses: 0,
    todayAttempts: 0,
    lastResetDate: new Date().toDateString()
  })

function updateStats(prize, index){
  setStats(prev => ({
    ...prev,
    totalAttempts: prev.totalAttempts+1,
    wins: index!=5 ? prev.wins+1 : prev.wins,
    loses: index!=5 ? prev.loses+1 : prev.loses,
    todayAttempts: prev.todayAttempts+1,

    
  }))}

function saveResultToHistory(prize, index){
    const newHistoryItem={
        prizeResult: prize,
        indexPrize: index
    }
    setHistory(prev=> [...prev, newHistoryItem])
}

  return (
    <div className="App">
      <div className="deal-wheel">
       <Wheel  saveResultToHistory={saveResultToHistory}/>
       
      </div>
      <History history={history} className="historyContainer"/>
    </div>
  );
}

export default App;
