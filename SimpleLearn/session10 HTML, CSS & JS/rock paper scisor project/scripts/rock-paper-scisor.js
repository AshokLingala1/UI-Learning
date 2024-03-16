let score=JSON.parse(localStorage.getItem('score')) || {

  wins:0,
  losses:0,
  ties:0
  };

  updateScoreElement();

  let isAutoPlaying = false;
  let intervalId;

  function autoPlay(){
    if (!isAutoPlaying) {
      intervalId = setInterval(() =>{
        const playerMove = getComputerMove();
        playGame(playerMove);
      }, 1000)
      isAutoPlaying = true;
    } else {
      clearInterval(intervalId);
      isAutoPlaying = false;
    }
  }

document.querySelector('.js-rock-button').addEventListener('click',()=>{
  playGame('rock');
});
document.querySelector('.js-paper-button').addEventListener('click',()=>{
  playGame('paper');
});
document.querySelector('.js-scisor-button').addEventListener('click',()=>{
  playGame('scisor');
});
document.querySelector('.js-auto-play').addEventListener('click',()=>{
  autoPlay();
});

function playGame(playerMove){
  const ComputerMove = getComputerMove();
  let result='';
  if(playerMove === 'rock'){
      if(ComputerMove === 'rock'){
          result = 'Tie.';
      }else if(ComputerMove === 'paper'){
        result = 'You Lose.'
      }else if(ComputerMove === 'scisor'){
        result = 'You Won.'
      }
  }

  else if(playerMove === 'paper'){
    if(ComputerMove === 'paper'){
      result='Tie.';
    }else if(ComputerMove === 'rock'){
      result='You Won.';
    }else if(ComputerMove === 'scisor'){
      result='You Lose.';
    }
  }
  else if(playerMove === 'scisor'){
    if(ComputerMove === 'scisor'){
      result='Tie.';
    }else if(ComputerMove === 'paper'){
      result='You Won.';
    }else if(ComputerMove === 'rock'){
      result='You Lose.';
    }
  }

  if(result === 'You Won.'){
    score.wins +=1;
  }else if(result === 'You Lose.'){
    score.losses +=1;
  }else if(result === 'Tie.'){
    score.ties +=1;
  }

  localStorage.setItem('score',JSON.stringify(score));

  updateScoreElement();

  document.querySelector('.js-result').innerHTML=result;
  
  document.querySelector('.js-moves').innerHTML=`You selected <img src="images/${playerMove}-emoji.png" class="move-icon"> - Computer Selected <img src="images/${ComputerMove}-emoji.png" class="move-icon">`;
}
  function updateScoreElement(){
  document.querySelector('.js-score').innerHTML=`Wins  :${score.wins} , Losses  :${score.losses} , Ties  :${score.ties}`;
  }
  /*alert(`You Selected ${playerMove} and Computer Selected ${ComputerMove}
The Result is ${result}.
Wins   : ${score.wins}
Losses : ${score.losses}
Ties   : ${score.ties}`)*/



function getComputerMove(){
  const randomNumber=Math.random();
  let computerMove='';
  if(randomNumber>=0 && randomNumber<1/3){
    computerMove='rock';
  }else if(randomNumber>=1/3 && randomNumber<2/3){
    computerMove='paper';
  }else if(randomNumber>=2/3 && randomNumber<1){
    computerMove='scisor';
  }
  return computerMove;
}