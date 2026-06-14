const grid =
document.getElementById(
"videoGrid"
)

function render(list){

grid.innerHTML=""

list.forEach(v=>{

grid.innerHTML+=`

<a
class="card"
href="${v.link}"
target="_blank">

<img
src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg">

<div class="info">

<h3>
${v.title}
</h3>

<div class="grade">

${v.grade} клас

</div>

</div>

</a>

`

})

}

function filterGrade(g){

render(

videos.filter(

v=>

v.grade===g

)

)

}

function showAll(){

render(

[...videos]

.sort(

()=>Math.random()-0.5

)

)

}

function searchVideos(){

const q=

document
.getElementById(
"search"
)
.value
.toLowerCase()

render(

videos.filter(

v=>

v.title
.toLowerCase()
.includes(q)

)

)

}

showAll()