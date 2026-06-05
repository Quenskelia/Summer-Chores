function mowYard(person){
    return new Promise (function(resolve){
        setTimeout(function(){
            console.log(person + " mowed the yard.");
            resolve();
        }, 2000);
    });
}
function weedEat(person){
    return new Promise (function(resolve, reject){
        var choreCompleted = Math.random() < 0.5;
        setTimeout(function(){
            if(choreCompleted){
                console.log(person + " finished using the weed eater.");
                resolve();
            } else {
                console.log(person + " fell asleep after mowing the yard.");
                reject();
            }
        }, 1500);
    });
}
function trimHedges(person){
    return new Promise (function(resolve, reject){
        var choreCompleted = Math.random() < 0.5;
        setTimeout(function(){
            if(choreCompleted){
                console.log(person + " finished trimming the hedges.");
                resolve();
            } else {
                console.log(person + " fell asleep after weed eating the yard.");
                reject();
            }
        }, 1000);
    });
}
function collectWood(person){
    return new Promise (function(resolve, reject){
        var choreCompleted = Math.random() < 0.5;
        setTimeout(function(){
            if(choreCompleted){
                console.log(person + " finished collecting wood.");
                resolve();
            } else {
                console.log(person + " fell asleep after trimming the hedges.");
                reject();
            }
        }, 2500);
    });
}
function waterGarden(person){
    return new Promise (function(resolve, reject){
        var choreCompleted = Math.random() < 0.5;
        setTimeout(function(){
            if(choreCompleted){
                console.log(person + " finished watering the garden.");
                resolve();
            } else {
                console.log(person + " fell asleep after collecting wood.");
                reject();
            }
        }, 500);
    });
}
function doChores(person){
    if(typeof person !== "string"){
        console.log("Please enter a valid name");
        return;
    }
    mowYard(person)
    .then(function(){return weedEat(person);})
    .then(function(){return trimHedges(person);})
    .then(function(){return collectWood(person);})
    .then(function(){return waterGarden(person);})
    .then(function(){console.log(person + " finished all their chores!");})
    .catch(function(){console.log(person + " fell asleep and couldn't finish all their chores!");});
}
doChores("John");