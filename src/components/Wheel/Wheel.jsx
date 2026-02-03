import React from "react";
import { useState, useRef } from "react";
import prizes from './../../assets/data.jsx'

function Wheel({saveResultToHistory}) {
    


  const tickerRef = useRef(0);
  const spinnerRef = useRef(null);
  const [selectedPrize, setSelectedPrize] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const prizeSlice = 360 / prizes.length;
  const prizeOffset = Math.floor(180 / prizes.length);

  

  // функция запуска вращения с плавной остановкой
  const spinertia = (min, max) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const StartAnim = () => {
    let rotationCount = Math.floor(Math.random() * 360 + spinertia(2000, 5000));

    // rotationCount %= 360
    spinnerRef.current.style.transform = `rotate(${rotationCount}deg)`;

    var selected = Math.floor((rotationCount % 360) / prizeSlice) - 1;
    if (selected == -1) {
      selected = 7;
    }
    setSelectedPrize(prizes[selected].text);
    setIsSpinning(true);
    // console.log(selected)
    saveResultToHistory(prizes[selected].text, selected)
  };

  // const runTickerAnimation = () => {
  //   const computedStyle = window.getComputedStyle(spinnerRef.current);

  //   // взяли код анимации отсюда: https://css-tricks.com/get-value-of-css-rotation-through-javascript/
  //   const values = computedStyle.transform.split("(")[1].split(")")[0].split(",");
  //   const a = values[0];
  //   const b = values[1];
  //   let rad = Math.atan2(b, a);

  //   if (rad < 0) rad += (2 * Math.PI);

  //   const angle = Math.round(rad * (180 / Math.PI));
  //   const slice = Math.floor(angle / prizeSlice);

  //   // анимация язычка, когда его задевает колесо при вращении
  //   // если появился новый сектор
  //   if (selectedPrize !== slice) {
  //     // убираем анимацию язычка
  //     tickerRef.current.style.animation = "none";
  //     // и через 10 миллисекунд отменяем это, чтобы он вернулся в первоначальное положение
  //     setTimeout(() =>  tickerRef.current.style.animation = null, 10);
  //     // после того, как язычок прошёл сектор - делаем его текущим
  //      tickerRef.current.style.animation = slice;
  //   }
  // };

  const gradient = () => {
    return prizes.map((prize, index) => {
        let percent = (100/ prizes.length) * (prizes.length - index);
        
            return `${prize.color} 0 ${percent}%`;
            

    }).reverse();
}

  return <div className="wheel">
    <div className="deal-wheel">
         <div className={`spinner ${isSpinning ? 'is-spinning' : ''}`}
            style={{
                background: `conic-gradient(
                from -90deg, 
                ${gradient()}
                )`,
               
                transition: isSpinning ? 'transform 4s ease-out' : 'none'
                
            }}
            ref={spinnerRef}
        >
            {prizes.map((prize, index)=> {
                const rotationPrize = ((prizeSlice * (index + 1)) * -1) - prizeOffset;
               
                return (
                    <li key={index} className="prize" style={{'--rotate': `${rotationPrize}deg`}}>
                        <span className="text">{prize.text}</span>
                    </li>
                )
            })}
        </div>

        <div className="ticker" ref={tickerRef}></div>

        <button className="btn-spin" onClick={()=> {
        StartAnim();
       }}>Испытай удачу</button>
      </div>
      <h3
        className="text_win"
        style={{
          textAlign: "center",

          display: selectedPrize ? "block" : "none",
        }}
      >
        Ваш выигрыш: {selectedPrize}
      </h3>
  </div>;
}

export default Wheel;
