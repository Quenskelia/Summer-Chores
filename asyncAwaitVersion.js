function mowYard(person){
    return new Promise((resolve, reject) => {
        setTimeout(function(){
            console.log(person + " mowed the yard.");
            resolve();
        }, 2000);
    });
}

function weedEat(person){
    var choreCompleted = () => Math.random() < 0.60;

    return new Promise((resolve, reject) => {
        setTimeout(function(){
        if(choreCompleted()){
            console.log(person + " finished using the weed eater.");
            resolve();
        } else {
            console.log(person + " fell asleep after mowing the yard.");
            reject(person);
        }    
        }, 1500);
    });
}

function trimHedges(person){
    var choreCompleted = () => Math.random() < 0.50;

    return new Promise((resolve, reject) => {
        setTimeout(function(){
        if(choreCompleted()){
            console.log(person + " finished trimming the hedges.");
            resolve();
        } else {
            console.log(person + " fell asleep after weedeating the yard.");
            reject(person);
        }    
        }, 1000);
    });
}

function collectWood(person){
    var choreCompleted = () => Math.random() < 0.40;

    return new Promise((resolve, reject) => {
        setTimeout(function(){
        if(choreCompleted()){
            console.log(person + " finished collecting wood.");
            resolve();
        } else {
            console.log(person + " fell asleep trimming the hedges.");
            reject(person);
        }    
        }, 2500);
    });
}

function waterGarden(person){
    var choreCompleted = () => Math.random() < 0.30;

    return new Promise((resolve, reject) => {
        setTimeout(function(){
        if(choreCompleted()){
            console.log(person + " finished watering the garden.");
            resolve();
        } else {
            console.log(person + " fell asleep after collectiong wood.");
            reject(person);
        }    
        }, 500);
    });
}

async function doChores(person){
    try{

    
    await mowYard(person);
    await weedEat(person);
    await trimHedges(person);
    await collectWood(person);
    await waterGarden(person);
    console.log(person + " finished all their chores!");
    } catch(person){
        console.log(person + " did not finish all their chores.");
    }
}

doChores("Alex");