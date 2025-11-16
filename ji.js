// var btn = document.querySelector("button")
// var box = document.querySelector("#box")

// btn.addEventListener("click", function () {
//     var c1 = Math.floor(Math.random() * 256)
//     var c2 = Math.floor(Math.random() * 256)
//     var c3 = Math.floor(Math.random() * 256)
//     console.log(c1, c2, c3);
//     box.style.background = `rgb(${c1},${c2},${c3})`


// })
// var body = document.querySelector("body")
// btn.addEventListener("click", function () {
//     var c1 = Math.floor(Math.random() * 256)
//     var c2 = Math.floor(Math.random() * 256)
//     var c3 = Math.floor(Math.random() * 256)
//     console.log(c1, c2, c3);
//     body.style.background = `rgb(${c1},${c2},${c3})`
// })
// var btn = document.querySelector("button")
// btn.addEventListener("click", function () {
//     var c1 = Math.floor(Math.random() * 256)
//     var c2 = Math.floor(Math.random() * 256)
//     var c3 = Math.floor(Math.random() * 256)
//     console.log(c1, c2, c3);
//     btn.style.background = `rgb(${c1},${c2},${c3})`
//     })


// var arr = [ "rahul", "karan", "raju", "sagar", "mohit", "sahil", "sumit"," narenderModi", "Gandhi"," PrashantKishor" ]
// var btn = document.querySelector('button')
// btn.addEventListener('click',function(){
//     var a = Math.floor(Math.random()*arr.length)
//     console.log(arr[a]);
// })


var arr = [
    {
        team: " CSK ",
        primary: "yellow",
        secondry: "blue "

    },
    {
        team: " RCB ",
        primary: "red",
        secondry: "black "
    },
    {
        team: " MI ",
        primary: "blue ",
        secondry: "gold  "
    },

    {
        team: " KKR ",
        primary: "purple",
        secondry: "gold "
    },
    {
        team: ' SRK',
        primary: " orange ",
        secondry:" black "

    }

]
var btn = document.querySelector("button")
var h1 = document.querySelector(' h1 ')
var body = document.querySelector(' body ')
btn.addEventListener("click", function () {
      var a = Math.floor(Math.random()*arr.length)
      h1.innerHTML = arr[a].team
      h1.style.backgroundColor = arr[a].primary
      body.style.backgroundColor = arr[a].secondry
})

