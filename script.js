function calcular() {
    var tab = document.getElementById('tabuada')
    var txtnumber = document.getElementById('txtnumber')

    if (txtnumber.value.length === 0) {
        var t = Number(txtnumber.value)
        alert(`[ERRO] CAMPO VAZIO, FAVOR DIGITAR ALGO`)
    } else {
        var t = Number(txtnumber.value)
        var c = 1
        tab.innerHTML = ''
        while (c <= 10) {
         var item = document.createElement ('option')
         item.text = `${t} x ${c} = ${t*c}`
         tab.appendChild(item)
         c++
        }
    }
}
