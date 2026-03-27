/* Props + Destructing Props + State HOOK
 + State Manangement conditions + use Effect(to eliminate the error caused by else) */
import logo from './logo.svg';
import './App.css';
import Apple from './Apple.jsx';
import FirstComponent from './Props_container/FirstComponent.jsx';
import SecComponent from './Props_container/SecComponent.jsx';
import ThirdComponent from './Props_container/ThirdComponent.jsx';
import FourComponent from './Props_container/FourComponent.jsx';
import FiveComponent from './Props_container/FiveComponent.jsx';
import SixComponent from './Props_container/SixComponent.jsx';
import SevenComponent from './Props_container/SevenComponent.jsx';
import EightComponent from './Props_container/EightComponent.jsx';
import StateManagement from './StateManagement.jsx';
import ClickEvent from './ClickEvent.jsx';

const User ={
  name_one:"Vamsi",
  city:"ABCDEFG",
  country:"India"

} 

const MyCar={
  model: "ASE345",
  year:2018,
  dealer:"Audi XS",
  color: "Green"

}

function App() {
  return (
    <div id="container">    
  <Apple/ >
  <FirstComponent name="Varun"/ >
  <SecComponent name="Vikram"/ >
  <ThirdComponent name="Vrushbha"/ >
  <FourComponent name="Vrushik"/ >

  <FiveComponent name_one={User.name_one}/ >
  <SixComponent city={User.city}/ >
  <SevenComponent country={User.country}/ >

  <EightComponent My_car_data={MyCar} />

  <StateManagement/ >
  <h1>Welcome to React
    <ClickEvent />
  </h1>
  </div>
  );
}

export default App;
