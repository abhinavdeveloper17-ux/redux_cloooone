import React, { useEffect, useState } from "react";
import "./App.css";
import { addToCart } from "./redux/actionCreator";
import { useDispatch, useSelector } from "react-redux";
const App = () => {
  const [products, setProducts] = useState([]);
  const prodList = useSelector((state) => state.addedProducts);
  console.log(prodList);

  useEffect(() => {
    async function getData() {
      let res = await fetch("https://dummyjson.com/products");
      let data = await res.json();
      console.log(data.products);
      setProducts(data.products);
    }
    getData();
  }, []);
  const dispatch = useDispatch();
  return (
    <div className="container">
      {products.length > 0 ? (
        products.map((prod) => {
          return (
            <div className="product">
              <img src={prod.images[0]} alt="" />
              <p>{prod.title}</p>
              <p>₹{prod.price}</p>
              <p style={{ color: prod.stock > 10 ? "green" : "red" }}>
                Stock left : {prod.stock}
              </p>
              <button
                onClick={() => {
                  let count = 0;
                  let ifFound = prodList.filter((prodn) => {
                    return prodn.prod_name == prod.title;
                  });
                  console.log(ifFound);

                  if (ifFound.length > 0) {
                    count = ifFound[ifFound.length - 1].prodCount;
                  }

                  if (prod.stock > 0) {
                    dispatch(
                      addToCart({
                        prod_name: prod.title,
                        prodCount: count + 1,
                      }),
                    );
                    prod.stock -= 1;
                  } else {
                    alert("out of stock");
                  }
                }}
              >
                add to cart
              </button>
            </div>
          );
        })
      ) : (
        <p>loading...</p>
      )}
    </div>
  );
};

export default App;
