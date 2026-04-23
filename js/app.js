let cardList = document.getElementById("cardList");
let prevBtn = document.getElementById("prevBtn");
let nextBtn = document.getElementById("nextBtn");
let pageNum = document.getElementById("pageNum");

let page = 1;
let limit = 3;
convertedData = [];

async function pagination(params) {
  let calledData = await fetch("https://jsonplaceholder.typicode.com/posts");
  convertedData = await calledData.json();
  getData();
}

function getData() {
  let start = (page - 1) * limit;
  let end = start + limit;

  console.log(start);
  console.log(end);

  cardList.innerHTML = "";
  convertedData.slice(start, end).map((item) => {
    cardList.innerHTML += `
    <div class="bg-white border border-slate-200 shadow-sm w-full max-w-sm rounded-lg mx-auto mt-6 p-4 sm:p-6"> 
            <div>
                <h3 class="text-slate-900 text-base font-semibold">${item.title.slice(0, 25)}</h3>
                <p class="mt-2 text-sm text-slate-600 leading-relaxed">${item.body.slice(0, 85)}</p>
            </div>
            <a href="#" class="inline-block mt-6 py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
                    Read more
            </a> 
        </div>`;
  });

  pageNum.innerHTML = `Səhifə: ${page}`;
  page == 1 ? (prevBtn.disabled = true) : (prevBtn.disabled = false);
  start + limit >= convertedData.length
    ? (nextBtn.disabled = true)
    : (nextBtn.disabled = false);
}
nextBtn.onclick = () => {
  page++;
  getData();
};
prevBtn.onclick = () => {
  page--;
  getData();
};
pagination();
