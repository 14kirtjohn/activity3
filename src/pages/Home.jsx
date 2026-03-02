import { useEffect } from 'react'



function Home() {

  useEffect(()=>{
      document.title='Home'
    },[]);
  return (
    <div className="page">
      <h2>Price Checker - HomePage</h2>
      <h3>Conditional Rendering</h3>
      <p>Conditional Rendering means displaying components based on a condition</p>
      <h3>Use Effects</h3>
      <p>useEffect is used to handle side effects in React components</p>
      <h3>Routing Components</h3>
      <ul>
        <li>Routes - a container that holds Route components</li>
        <li>Route - a path to the components</li>
        <li>Link - used to navigate links without reload.</li>
      </ul>
    </div>
  )
}

export default Home
