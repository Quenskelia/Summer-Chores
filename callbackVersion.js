function mowYard(person, callback){
    var choreCompleted = true; //Change to test the Flase.

    setTimeout(function(){
    if(choreCompleted){
    console.log(person + " mowed the yard");
    callback();
    }else {
    console.log(person + " fell asleep after mowing the yard");
    }
    }, 2000);
}



function weedEat(person, callback){
    var choreCompleted = true; //Change to test the Flase.

    setTimeout(function(){
    if(choreCompleted){
        console.log(person + " finshed using the weed eater");
        callback();
    } else {
        console.log(person + " fell asleep after mowing the yard");
    }   
    }, 1500);
}

function trimHedges(person, callback){
    var choreCompleted = true; //Change to test the Flase.

    setTimeout(function(){
    if(choreCompleted){
        console.log(person + " finished trimming the hedges");
        callback();
    } else {
        console.log(person + "fell asleep after weed eating the yard");
    }
    }, 1000);
}

function collectWood(person, callback){
    var choreCompleted = true; //Change to test the Flase.

    setTimeout(function(){
    if(choreCompleted){
        console.log(person + " finsihed collecting wood");
        callback();
    } else {
        console.log(person + " fell asleep after trimming the hedges");
    }
    }, 2500);
}

function waterGarden(person, callback){
    var choreCompleted = true; //Change to test the Flase.

    setTimeout(function(){
    if(choreCompleted){
        console.log(person + " finsihed watering the garden");
        callback();
    } else {
        console.log(person + " fell asleep after collecting wood");
    }
}, 500);
}

function doChores(person){
    if(typeof person !== "string"){
        console.log("Please use a string!");
        return;
    }
    mowYard(person, function(){
        weedEat(person, function(){
            trimHedges(person, function(){
                collectWood(person, function(){
                    waterGarden(person, function(){
                        console.log(person + " finished all their chores!");
                    });
                });
            });
        });
    });
}
doChores("John")