
function maPromesse(isValid) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(isValid) {
                resolve('Done');
            }
            else {
                reject('Erreur !');
            }
        },1000)
    })
}




async function run(isValid) {
    try {
        let result = await maPromesse(isValid);
        console.log(result);
    }
    catch {
        console.log('Erreur !');
    }
}


run(true);