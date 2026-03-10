import { useState, useRef } from "react";
import "./App.css";

function App() {

  const [showShop,setShowShop] = useState(false);
  const [cart,setCart] = useState([]);
  const [cartOpen,setCartOpen] = useState(false);
  const invoiceRef = useRef();

  const products = [
    { id:1,name:"Red Bridal Churiyan",price:500,color:"red",img:"https://i.pinimg.com/control1/1200x/df/99/03/df99038511f932d14a75661ca4af152b.jpg" },
    { id:2,name:"Dark Red Wedding Churiyan",price:650,color:"red",img:"https://i.pinimg.com/736x/59/9e/eb/599eeb80b8f4cc1af89367e3ba1d7c95.jpg" },
    { id:3,name:"Cherry Red Churiyan",price:480,color:"red",img:"https://i.pinimg.com/736x/79/31/48/7931481bee6ad1f37fab27c60d3a6fca.jpg" },
    { id:13,name:"Red Glass Churiyan Set",price:520,color:"red",img:"https://i.pinimg.com/1200x/95/a8/b9/95a8b9ed4055887219dca30bf13f80bf.jpg" },

    { id:4,name:"Emerald Kashmiri Churiyan",price:520,color:"green",img:"https://i.pinimg.com/736x/63/1c/20/631c207e5d7b9c2c87858ddc93c69271.jpg" },
    { id:5,name:"Mint Green Churiyan",price:460,color:"green",img:"https://i.pinimg.com/control1/1200x/d6/e9/a6/d6e9a683d8fb18bbcbf24ccaa560ce4c.jpg" },
    { id:6,name:"Forest Green Bridal Churiyan",price:580,color:"green",img:"https://i.pinimg.com/1200x/35/92/09/3592098e354190cd5c4bd789b06dfc55.jpg" },
    { id:14,name:"Pistachio Churiyan Set",price:500,color:"green",img:"https://i.pinimg.com/736x/74/a9/02/74a90215df5310ef7d497d0bffa5d5f0.jpg" },

    { id:7,name:"Golden Wedding Set",price:700,color:"gold",img:"https://i.pinimg.com/736x/94/29/1e/94291e01e0f0928120d9a6c989e19bfe.jpg" },
    { id:8,name:"Royal Golden Churiyan",price:800,color:"gold",img:"https://i.pinimg.com/1200x/da/67/58/da6758693db80337fcab2a87b26ed2a2.jpg" },
    { id:9,name:"Matte Gold Churiyan",price:750,color:"gold",img:"https://i.pinimg.com/1200x/be/12/6a/be126ad7c67d2605161a93359b6196a4.jpg" },
    { id:15,name:"Golden Glass Bridal Churiyan",price:780,color:"gold",img:"https://i.pinimg.com/736x/24/f2/ff/24f2ffcd08f1b15551df4e69c6964b53.jpg" },

    { id:10,name:"Sky Blue Churiyan",price:500,color:"blue",img:"https://i.pinimg.com/736x/df/fd/69/dffd69f88eb87de2d34f0cdeb9e77663.jpg" },
    { id:11,name:"Royal Blue Party Churiyan",price:550,color:"blue",img:"https://i.pinimg.com/736x/cb/31/1e/cb311e7071a3ce934a789b80a2cae909.jpg" },
    { id:12,name:"Turquoise Glass Churiyan",price:520,color:"blue",img:"https://i.pinimg.com/736x/d8/33/c1/d833c14afe57421f7ab610efeedc7d8b.jpg" },
    { id:16,name:"Navy Blue Bridal Set",price:600,color:"blue",img:"https://i.pinimg.com/736x/fe/f0/e7/fef0e7cf12223e0ca694b023b3e8572a.jpg" }
  ];

  const colors=["red","green","gold","blue"];

  const addToCart=(p)=>{
    const exist=cart.find(i=>i.id===p.id);
    if(exist){
      setCart(cart.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i));
    }else{
      setCart([...cart,{...p,qty:1}]);
    }
  }

  const inc=id=>setCart(cart.map(i=>i.id===id?{...i,qty:i.qty+1}:i));
  const dec=id=>setCart(cart.map(i=>i.id===id?{...i,qty:i.qty-1}:i).filter(i=>i.qty>0));
  const remove=id=>setCart(cart.filter(i=>i.id!==id));

  const total=cart.reduce((a,b)=>a+b.price*b.qty,0);

  const downloadInvoice=()=>{
    const printContent=invoiceRef.current;
    const WinPrint=window.open('','','width=900,height=650');
    WinPrint.document.write('<html><head><title>Invoice</title>');
    WinPrint.document.write('<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">');
    WinPrint.document.write('</head><body>');
    WinPrint.document.write(printContent.innerHTML);
    WinPrint.document.write('</body></html>');
    WinPrint.document.close();
    WinPrint.focus();
    WinPrint.print();
  }


  if(!showShop){
    return(

<div className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
style={{backgroundImage:"url('https://i.pinimg.com/736x/e5/61/e7/e561e7b730e4271e7c1bd62d92c63a1e.jpg')"}}>

<div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

<div className="relative z-10 text-center text-white p-6 sm:p-10 md:p-14 rounded-2xl
bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl
max-w-lg w-full">

<h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
Kashmiri Churiyon Wala
</h1>

<p className="text-base sm:text-lg md:text-xl text-gray-200 mb-3">
Elegant • Traditional • Handmade
</p>

<p className="text-sm sm:text-base text-gray-300 mb-8">
Discover beautiful Kashmiri bangles crafted with tradition
and love — perfect for weddings and celebrations.
</p>

<button
onClick={()=>setShowShop(true)}
className="px-6 sm:px-8 py-3 rounded-full font-semibold
bg-gradient-to-r from-pink-500 to-rose-500
hover:from-pink-600 hover:to-rose-600
transition-all duration-300 hover:scale-110 hover:shadow-xl">

✨ Enter Shop

</button>

</div>
</div>

    )
  }

  return(

<div className="min-h-screen bg-pink-50 p-4 sm:p-6">

<div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10">

<h1 className="text-2xl sm:text-3xl font-bold text-pink-700 text-center sm:text-left">
Kashmiri Churiyon Wala
</h1>

<button
onClick={()=>setCartOpen(true)}
className="bg-pink-600 text-white px-5 py-2 rounded">

Cart ({cart.length})

</button>

</div>

{colors.map(c=>(

<div key={c} className="mb-14">

<h2 className={`text-xl sm:text-2xl font-bold mb-5 capitalize
${c==="red"?"text-red-600":c==="green"?"text-green-600":c==="gold"?"text-yellow-600":"text-blue-600"}`}>

{c} Churiyan

</h2>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

{products.filter(p=>p.color===c).map(p=>(

<div key={p.id}
className="bg-white p-4 rounded-xl shadow hover:scale-105 transition flex flex-col">

<img src={p.img}
className="h-40 w-full object-cover rounded"/>

<h3 className="mt-3 font-semibold">{p.name}</h3>

<p className="text-gray-600">Rs {p.price}</p>

<button
onClick={()=>addToCart(p)}
className="mt-auto bg-pink-600 text-white py-2 rounded mt-3">

Add to Cart

</button>

</div>

))}

</div>
</div>

))}

{cartOpen && (

<div className="fixed right-0 top-0 w-full sm:w-80 h-full bg-white shadow-lg p-5 overflow-auto z-50">

<div className="flex justify-between mb-4">

<h2 className="text-xl font-bold">Your Cart</h2>

<button onClick={()=>setCartOpen(false)}>X</button>

</div>

{cart.map(i=>(

<div key={i.id} className="flex gap-3 mb-4">

<img src={i.img}
className="w-14 h-14 object-cover rounded"/>

<div className="flex-1">

<p className="text-sm">{i.name}</p>

<p>Rs {i.price}</p>

<div className="flex gap-2 mt-1">

<button onClick={()=>dec(i.id)} className="px-2 bg-gray-200">-</button>

<span>{i.qty}</span>

<button onClick={()=>inc(i.id)} className="px-2 bg-gray-200">+</button>

<button
onClick={()=>remove(i.id)}
className="text-red-500 text-xs ml-2">

Remove

</button>

</div>

</div>

</div>

))}

<hr/>

<h3 className="mt-3 font-bold">
Total Rs {total}
</h3>

<button
onClick={downloadInvoice}
className="mt-4 w-full bg-green-500 text-white py-2 rounded">

Download Invoice

</button>

</div>

)}

<div className="hidden" ref={invoiceRef}>

<div className="p-6">

<h2 className="text-2xl font-bold mb-4">
Kashmiri Churiyon Wala Invoice
</h2>

{cart.map(i=>(

<div key={i.id} className="flex gap-3 mb-3 items-center">

<img src={i.img} width="60"/>

<div>

<p className="font-semibold">{i.name}</p>

<p>Qty: {i.qty}</p>

<p>Price: Rs {i.price*i.qty}</p>

</div>

</div>

))}

<h3 className="font-bold mt-4">
Total: Rs {total}
</h3>

</div>
</div>

</div>

  )
}

export default App;