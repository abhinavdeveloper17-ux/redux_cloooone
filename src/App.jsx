import React from 'react'

export default function App() {
useEffect(()=>{
  async function getMovies(val){
    let data = await fetch(`https://api.themoviedb.org/3/movie/${val}?api_key=30a8b0231cf997e6db1de034a4c154b8`)
let res = await data.json()
console.log(res);

  }
  getMovies()
},[])
  return (
    <div>App

<Link><button>popular</button></Link>
<Link><button>upcoming</button></Link>
<Link><button>now playing</button></Link>
<Link><button>top rated</button></Link>



    </div>
  )
}