import React from 'react'

function History({history}) {
    history.map((item)=>{
        console.log(item.indexPrize)
        console.log(item)
    })
  return (
    <div className='history'>
        <h1>TEST</h1>
        {
            history.map((item)=>{
                return(
                <div className="history__item" style={{display: 'flex', width: '30vw'}}>
                    
                    <h3 className="history__item-title">{item.prizeResult}</h3>
                    {item.indexPrize != 5 
                    ? <h3 style={{color: 'green'}}>Выигрыш</h3> 
                    : <h3 style={{color: 'red'}}>Проигрыш</h3>}
                </div>)
            })
        }
    </div>
  )
}

export default History