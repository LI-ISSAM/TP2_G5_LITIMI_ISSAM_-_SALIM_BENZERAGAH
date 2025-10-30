const p = new Promise((resolve)=>{
    setTimeout(()=>resolve("Operation termine"),2000)
});
p.then(result=>console.log(result))
