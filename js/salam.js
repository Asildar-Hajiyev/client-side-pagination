let cardList = document.getElementById("cardList");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let pageNumber = document.getElementById("page");

let page = 1;
let limit = 3;
let data = [];

async function pagination() {
  let cardgo = await fetch("https://jsonplaceholder.typicode.com/posts");
  data = await cardgo.json();
  renderData()
}

function renderData() {
    let start = (page-1) * limit
    let end = start + limit
    console.log(start)
    console.log(end)

    const items = data.slice(start,end)
  
    cardList.innerHTML = items.map(item=>
        `   
             <div class="bg-white border border-slate-200 shadow-sm w-full max-w-sm rounded-lg mx-auto mt-6 p-4 sm:p-6"> 
            <div>
                <h3 class="text-slate-900 text-base font-semibold">${item.title.slice(0,25)}</h3>
                <p class="mt-2 text-sm text-slate-600 leading-relaxed">${item.body.slice(0,85)}</p>
            </div>
            <a href="#" class="inline-block mt-6 py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                    Read more
            </a> 
        </div>
        `
   ).join('')

   pageNumber.innerHTML = `Səhifə: ${page}`
   prev.disabled = page === 1
   next.disabled = end >= data.length 
   console.log(items)
}
next.onclick = ()=>{page++; renderData()}
prev.onclick = ()=>{page--; renderData()}
pagination()