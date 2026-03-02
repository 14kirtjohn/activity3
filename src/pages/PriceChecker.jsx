import { useState, useEffect } from 'react'

function PriceChecker() {
  const [ProductName, setProductName] = useState('');
  const [ProductQuantity, setProductQuantity] = useState(0);
  const [UnitPrice, setUnitPrice] = useState(0);
  const [total, setTotal] = useState(0);
  const [isShown, setIsShown] = useState(false)

  const reset = () => {
        setProductName('');
        setProductQuantity(0);
        setUnitPrice(0);
        setTotal(0);
        setIsShown(true);
    }

  const calculate = () => {
        setProductName(ProductName);
        setUnitPrice(ProductQuantity);

        setTotal(ProductQuantity * UnitPrice);
        
        setIsShown(true);
    }

  const BillingDetails = () => {
        if (isShown == true){
        return (
            <div>
                <h1>Billing Summary</h1>
                <p>Order Details Below</p>
                <h3>Product Name</h3>
                <p>{ProductName}</p>
                <h3>Quantity</h3>
                <p>{ProductQuantity}</p>
                <h1>Total Amount: {total}</h1>

            </div>
        )
    }
    }

    useEffect(()=>{
      document.title='PriceChecker'
    },[]);

  return (
    <div className="page">
      <p>Fill this form to Check Product Price</p>
      <form>
        <input type="text" placeholder="Product Name" value={ProductName} onChange={(e) => setProductName(e.target.value)}/>
        <p>Product Quantity</p>
        <input type="number" placeholder="Quantity" value={ProductQuantity} onChange={(e) => setProductQuantity(e.target.value)}/>
        <p>Unit Price</p>
        <input type="number" placeholder="Unit Price" value={UnitPrice} onChange={(e) => setUnitPrice(e.target.value)}/>
        <button type="button" onClick={calculate}>Calculate</button>
        <button onClick={reset}>Reset</button>
      </form>
      <div>
      <form>
       <BillingDetails></BillingDetails>
      </form>
      </div>
    </div>
  )
}

export default PriceChecker
