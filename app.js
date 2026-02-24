let typetext = document.getElementById('typetext')
let chexbox = document.getElementById('chexboxs')
let money = document.getElementById('daromat')
let description = document.getElementById('description')




chexbox.addEventListener('change', () => {

    if (chexbox.checked) {
        typetext.textContent = "Chiqim"
        typetext.classList.remove("text-green-600")
        typetext.classList.add("text-red-600")
    } else {
        typetext.textContent = "Kirim"
        typetext.classList.remove("text-red-600")
        typetext.classList.add("text-green-600")
    }

})

let counter = 1
let sum = ''




let save = JSON.parse(localStorage.getItem('save')) || []

let tableBody = document.getElementById('tableBody')
save.forEach(item => {
    tableBody.innerHTML += `
       <tr class="border-t hover:bg-gray-50 transition text-center">
            <td class="p-4 font-semibold">${item.counter}</td>
            <td class="p-4 text-green-600 font-semibold">${item.daromat} so'm</td>
            <td class="p-4 text-red-600 font-semibold">${item.xarajat} so'm</td>
            <td class="p-4 text-gray-600 italic">${item.description}</td>
            <td class="p-4 font-bold text-indigo-600">${item.sum} so'm</td>
      </tr>
    `
    counter = 1
    sum = ''
})





function chizish() {
    let tableBody = document.getElementById('tableBody')
    let money = +document.getElementById('daromat').value
    let description = document.getElementById('description').value


    let daromat = 0
    let xarajat = 0

    if (!money) return

    if (chexbox.checked) {

        xarajat = money
        daromat = 0
        sum -= money
    } else {

        daromat = money
        xarajat = 0
        sum += money
    }

    tableBody.innerHTML += `
       <tr class="border-t hover:bg-gray-50 transition text-center">
            <td class="p-4 font-semibold">${counter}</td>
            <td class="p-4 text-green-600 font-semibold">${daromat} so'm</td>
            <td class="p-4 text-red-600 font-semibold">${xarajat} so'm</td>
            <td class="p-4 text-gray-600 italic">${description}</td>
            <td class="p-4 font-bold text-indigo-600">${sum} so'm</td>
      </tr>
    
    `

    let obj = {
        counter,
        daromat: daromat,
        xarajat: xarajat,
        description: description,
        sum
    }
    save.push(obj)
    localStorage.setItem('save', JSON.stringify(save))
    counter++

    document.getElementById('daromat').value = ""
    document.getElementById('description').value = ""

}


// chizish()