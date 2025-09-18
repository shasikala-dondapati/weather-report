
async function getData(){
    try {
        let res=await fetch("http://localhost:8000/data")
        if(!res.ok){
          throw new Error ("data not found")
        }
        let data=await res.json()
        printData(data)

    } catch (error) {
        console.log(error);
        
    }   
}
 function printData(data) {
    let table=document.createElement("table")
    let thead=document.createElement("thead")
    let trow=document.createElement("tr")
    let headings=["id","title","price","description","category","image"]
    headings.forEach(ele=>{
        let th=document.createElement("th")
        th.innerText=ele
        trow.appendChild(th)
    })
    let tbody=document.createElement("tbody")
    data.forEach(obj=>{
        let tr=document.createElement("tr")
        for(let key in obj){
            let td=document.createElement("td")
            if(key!=="rating"){
                if(key==="image"){
                    let img=document.createElement("img")
                    img.src=obj[key]
                    td.appendChild(img)
                    tr.appendChild(td)
                }
                else{
                    td.innerText=obj[key]
                    tr.appendChild(td)
                }
                }
            }

        tbody.appendChild(tr)
    })
  

    thead.appendChild(trow)
    table.append(thead,tbody)
    document.body.appendChild(table)

}
getData()